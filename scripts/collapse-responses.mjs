// Collapses data/responses.jsonl (one line per save) into one row per session: the latest line wins,
// the start details (startedAt, varsta, referrer) are kept from the first line that has them.
// Usage: node scripts/collapse-responses.mjs [--complete]  →  writes data/responses-collapsed.json
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const directory = path.join(process.cwd(), "data");
const lines = readFileSync(path.join(directory, "responses.jsonl"), "utf8").split("\n").filter(Boolean);
const rows = new Map();
for (const line of lines) {
  const entry = JSON.parse(line);
  const previous = rows.get(entry.id) ?? {};
  rows.set(entry.id, {
    ...previous,
    ...entry,
    startedAt: previous.startedAt ?? entry.startedAt,
    varsta: previous.varsta ?? entry.varsta,
    referrer: previous.referrer ?? entry.referrer,
    // a completed response is never downgraded by a late partial save
    status: previous.status === "complete" ? "complete" : entry.status,
  });
}
let result = [...rows.values()];
if (process.argv.includes("--complete")) result = result.filter((row) => row.status === "complete");
writeFileSync(path.join(directory, "responses-collapsed.json"), JSON.stringify(result, null, 2));
console.log(`${result.length} răspunsuri (${result.filter((row) => row.status === "complete").length} complete) → data/responses-collapsed.json`);
