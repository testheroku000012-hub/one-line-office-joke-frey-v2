import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line office joke, v2: the out-of-office auto-reply as the only
// colleague in the building with a healthy work-life balance.
// Gate: /output/entry.txt must be UTF-8, 1-200 chars, a single line.
const punchline =
  "My out-of-office reply has a better work-life balance than I do.";

if (punchline.length < 1 || punchline.length > 200 || punchline.includes("\n")) {
  throw new Error(`Joke must be one line of 1-200 chars, got ${punchline.length}`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, punchline, "utf8");
console.log(`Wrote ${punchline.length} characters to ${target}`);
