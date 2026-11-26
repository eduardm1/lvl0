import { z } from "zod";
import { AGES, CONSENT_ID, EMAIL_ID, SECTIONS, type Answers, type Question } from "@/content/questionnaire";

const shortText = z.string().max(200);

function shapeOf(question: Question): Record<string, z.ZodType> {
  switch (question.type) {
    case "single":
      return {
        [question.id]: z.enum(question.options as [string, ...string[]]).optional(),
        ...(question.alt ? { [`${question.id}_alt`]: shortText.optional() } : {}),
      };
    case "multi":
      return {
        [question.id]: z.array(z.enum(question.options as [string, ...string[]])).max(question.max ?? question.options.length).optional(),
        ...(question.alt ? { [`${question.id}_alt`]: shortText.optional() } : {}),
      };
    case "pair":
      return Object.fromEntries(question.parts.map((part) => [part.id, z.enum(part.options as [string, ...string[]]).optional()]));
    case "lei":
      return { [question.id]: z.number().int().min(0).max(100000).optional() };
    case "text":
      return { [question.id]: z.string().max(question.long ? 1500 : 200).optional() };
    case "scale":
      return Object.fromEntries(question.rows.map((row) => [`${question.id}_${row.key}`, z.number().int().min(1).max(5).optional()]));
    case "ages":
      return { [question.id]: z.array(z.number().int().refine((age) => AGES.includes(age))).max(AGES.length).optional() };
    case "email":
      // loose here (a half-typed address must not break saving); checked properly in `withConsent`
      return { [question.id]: shortText.optional(), [question.consentId]: z.boolean().optional() };
  }
}

/** Every answer is optional; unknown keys are rejected. */
export const answersSchema = z.strictObject(Object.assign({}, ...SECTIONS.flatMap((section) => section.questions.map(shapeOf))) as Record<string, z.ZodType>);

/** The form's own rule: an email, if given, must look like one and needs the separate consent tick. */
export const formSchema = answersSchema.superRefine((answers, context) => {
  const email = typeof answers[EMAIL_ID] === "string" ? (answers[EMAIL_ID] as string).trim() : "";
  if (!email) return;
  if (!z.email().safeParse(email).success) {
    context.addIssue({ code: "custom", path: [EMAIL_ID], message: "Adresa de email nu pare completă." });
  } else if (answers[CONSENT_ID] !== true) {
    context.addIssue({ code: "custom", path: [CONSENT_ID], message: "Bifează acordul ca să păstrăm emailul, sau șterge adresa." });
  }
});

const SESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** What the browser may send to /api/raspuns. */
export const payloadSchema = z.strictObject({
  id: z.string().regex(SESSION_ID),
  event: z.enum(["start", "save", "complete"]),
  lastStep: z.number().int().min(0).max(SECTIONS.length),
  answers: answersSchema,
  varsta: z.number().int().min(7).max(17).optional(),
  referrer: z.string().max(200).optional(),
});
export type Payload = z.infer<typeof payloadSchema>;

/**
 * What may leave the browser, and what may be stored: no empty values, and no email without the consent tick.
 * Used on both sides.
 */
export function cleanAnswers(answers: Answers): Answers {
  const clean: Answers = {};
  for (const [key, value] of Object.entries(answers)) {
    if (value === undefined || value === null || value === "" || value === false) continue;
    if (typeof value === "number" && Number.isNaN(value)) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    clean[key] = typeof value === "string" ? value.trim() : value;
  }
  if (clean[CONSENT_ID] !== true || !clean[EMAIL_ID]) {
    delete clean[EMAIL_ID];
    delete clean[CONSENT_ID];
  }
  return clean;
}
