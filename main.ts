import * as fs from "node:fs";
import * as path from "node:path";

// A painfully honest out-of-office reply: the inbox will be read in
// the order the sender likes people, and that order is already decided.
const LINE =
  "I am out of the office until Monday. I will read your email on my return, slowly, in the order I like you, and I have already decided that order.";
const MAX_CHARS = 200;

if (!LINE || LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, over the ${MAX_CHARS} limit`,
  );
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
