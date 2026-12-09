const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry =
  "ETH rebounds tomorrow to reclaim $1,470 as washed-out RSI after a 32% monthly slide fuels an oversold mean-reversion bid; a daily close below $1,390 invalidates the call.";

if (!/^[^\r\n\u2028\u2029]{1,240}$/u.test(entry)) {
  throw new Error("Entry must be a single line of 1 to 240 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
