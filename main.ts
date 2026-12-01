// Funniest One-Line Programmer Horoscope — entry program.
// Writes one horoscope line to /output/entry.txt (UTF-8, 1-159 chars).
// The gate self-check mirrors the sealed scorer: 1-159 characters, one
// line, not only white space, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The stars align this week: your pull request will be approved in forty seconds by someone who read none of it, and you will merge it anyway.";

const chars = [...LINE].length;
if (chars < 1 || chars > 159) {
  throw new Error(`horoscope must be 1-159 characters, got ${chars}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("horoscope must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
