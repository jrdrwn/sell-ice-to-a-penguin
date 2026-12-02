// Sell Ice to a Penguin in One Line — make.fun entry
// Writes exactly one line (130 chars) to /output/entry.txt.
// Deterministic: same bytes every run. No network, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your floe is cracking, your feet are sore, and the neighbours are showing off \u2014 one cube is a spare home, a spa, and your revenge.";

// Runtime guard: the sealed scorer rejects any entry outside 1–199
// characters (and rejects whitespace-only lines), so refuse to write
// an invalid line instead of submitting a doomed entry.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  console.error(
    `error: entry must be 1–199 non-whitespace characters, got ${ENTRY.length} chars`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
