const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const entry =
  "ETH rebounds tomorrow toward $1,470 as dip-buyers respond to washed-out RSI after a 32% monthly slide; a daily close below $1,390 invalidates the call.";

if (!/^[^\r\n]{1,240}$/.test(entry)) {
  throw new Error("Entry must be a single line of 1 to 240 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
