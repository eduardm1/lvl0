import { EMAIL_ID, type Answers } from "@/content/questionnaire";
import { cleanAnswers, formSchema, payloadSchema } from "@/lib/questionnaire-schema";
import { upsertResponse } from "@/lib/responses";

const MAX_BYTES = 16 * 1024;
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 60;

/** TODO(producție): limită în memorie, per proces; pe serverless trebuie un store comun (ex. Upstash). */
const hits = new Map<string, number[]>();

function rateLimited(id: string): boolean {
  const now = Date.now();
  const recent = (hits.get(id) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/**
 * Saves a questionnaire session as it is filled in (also the target of navigator.sendBeacon).
 * Stores a timestamp and the answers only; the request's IP and user agent are never read.
 */
export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > MAX_BYTES) return new Response(null, { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }
  const parsed = payloadSchema.safeParse(json);
  if (!parsed.success) return new Response(null, { status: 400 });
  const { id, event, lastStep, varsta, referrer } = parsed.data;
  if (rateLimited(id)) return new Response(null, { status: 429 });

  // never keep an email without the consent tick, whatever the browser sent
  const answers = cleanAnswers(parsed.data.answers as Answers);
  if (event === "complete" && !formSchema.safeParse(answers).success) delete answers[EMAIL_ID];

  await upsertResponse(id, {
    status: event === "complete" ? "complete" : "partial",
    lastStep,
    answers,
    ...(event === "start" ? { startedAt: new Date().toISOString(), varsta, referrer } : {}),
  });
  return new Response(null, { status: 204 });
}
