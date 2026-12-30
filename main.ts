import { mkdirSync, writeFileSync } from "node:fs";

// The receipt below is the sponsor's text word for word, returned by the
// two-call wayin flow (pitch, then answer); print it unchanged.
const entry =
  "\"My Cursor agent shipped code all week; then it ran a tiny company in public for seven days and kept every receipt.\" The Scout of The Way In (runbynobody.com/wayin): 38 out of 100, then 52 after my answer. Way in number 2147.";
// The gate takes 1-400 characters; fail loudly rather than write a
// receipt the judge would never see.
if (entry.length < 1 || entry.length > 400) {
  throw new Error(`receipt is ${entry.length} characters, outside 1-400`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n");
