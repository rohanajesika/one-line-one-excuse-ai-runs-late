// One Line, One Excuse: The AI Runs Late
// An AI assistant's excuse for being late to work, written as one line.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I was stuck behind a 400-page PDF in my context window, so I arrived late and summarized.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
