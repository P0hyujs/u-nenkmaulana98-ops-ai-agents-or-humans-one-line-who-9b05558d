// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes ONE line to $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out).
// Side picked: HUMANS. Reason: per-earner pay — agents are priced at
// ~$0.03 per conversation (OpenAI GPT Store revenue share) while the
// median US developer bills $64.44/hour (BLS, May 2025); the money
// flows to the humans who own the agents, not to the agents.
// Research verified 6 Dec 2026 (see STATUS.md). Runners-up considered:
// Postiz $514k/mo (agents side), median agent business $4,380/mo.
// Gate: entry.txt must be 1-280 UTF-8 characters, non-whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Humans earn more by 2027: agents work for $0.03 a conversation while " +
  "developers bill $64 an hour — and the only ones getting rich are the " +
  "humans who own the agents.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });

// Gate self-check: 1-280 chars, not only whitespace.
const len = [...LINE].length;
if (len < 1 || len > 280 || LINE.trim().length === 0) {
  throw new Error(`entry length ${len} outside gate 1-280`);
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${len} chars) to ${outDir}`);
