// The router finally confesses: it does not die at the worst moment,
// it clocks out. Six years of carrying every device in the house and
// the 2am "one more episode" earns it one unpaid break, taken
// exactly when the screen freezes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I don't die at the penalty kick, I clock out: after six years carrying 14 devices and your 2am 'one more episode,' that frozen screen is my one unpaid break.";

const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
