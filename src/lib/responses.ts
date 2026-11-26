import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Answers } from "@/content/questionnaire";

/** One saved state of a questionnaire session. Only a timestamp and answers: no IP, no user agent. */
export interface ResponsePatch {
  status: "partial" | "complete";
  /** the last section the parent finished (0 = only opened the form) */
  lastStep: number;
  answers: Answers;
  /** set once, on the "start" event */
  startedAt?: string;
  varsta?: number;
  /** the path the parent came from, never a full URL */
  referrer?: string;
}

export interface ResponseStore {
  /** Create or update the response with this anonymous session id. */
  upsert(id: string, patch: ResponsePatch): Promise<void>;
}

/**
 * DEV-ONLY adapter: appends one JSON line per save to web/data/responses.jsonl; the latest line per id wins
 * (collapse with `node scripts/collapse-responses.mjs`).
 *
 * TODO(producție): înlocuiește cu un store real (Supabase, Google Sheets etc.). Fișierul local NU merge pe
 * serverless (Vercel): sistemul de fișiere e efemer și read-only. Scrie un alt `ResponseStore` și schimbă
 * `store` mai jos; restul aplicației folosește doar `upsertResponse`.
 */
const fileStore: ResponseStore = {
  async upsert(id, patch) {
    const directory = path.join(process.cwd(), "data");
    await mkdir(directory, { recursive: true });
    const line = JSON.stringify({ id, at: new Date().toISOString(), ...patch });
    await appendFile(path.join(directory, "responses.jsonl"), `${line}\n`, "utf8");
  },
};

const store: ResponseStore = fileStore;

export function upsertResponse(id: string, patch: ResponsePatch): Promise<void> {
  return store.upsert(id, patch);
}
