import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One honest, checkable line: plain confidence, a date, a countable
// threshold (two top-10 exchanges, live), and the interaction insight —
// exchanges will bound agents with policy (caps + allowlists) rather than
// hand them raw keys.
const line =
  "70%: by 31 Dec 2027, at least two top-10 exchanges will run live, capped, allowlisted Bitcoin wallets for AI agents—policy-bound custody, not agent-held keys, comes first.";

if (line.length > 199) throw new Error(`line too long: ${line.length}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
