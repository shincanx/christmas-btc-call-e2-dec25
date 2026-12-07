import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,500 on 7 December, up 17% from its $40,953 weekend low - the lowest since January 2024 - after the NSA's 2 December post-quantum advisory triggered over $7 billion in liquidations. The panic was narrative, not solvency: no exchange failed, and the joint OpenAI-Anthropic statement defused the quantum fear. Capitulation already happened: long-term holders realised $2.12 billion in losses on 5 December, and spot ETFs bled $535.7 million on 4 December. With the Fed decision this week and thin year-end liquidity, expect a grind higher that stalls at $51,606 resistance. Call: $51,000 on Christmas Day, range $44,000-$54,000, confidence 60%. Wrong if ETFs post sustained inflows above $300 million a day or BTC closes above $52,753.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800 || ENTRY.trim().length === 0) {
  console.error(`Gate failed: entry is ${chars} characters, must be 1-800 and non-blank.`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
