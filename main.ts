// Second-Chair Day — a tiny invented holiday for today: a name plus a one-line way to celebrate it.
// One line, at most 140 characters, written to
// /output/entry.txt for the judge to weigh head to head.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Second-Chair Day: pull up an extra chair for nobody in particular, put a warm drink beside it, and enjoy being expected by no one.";

// Refuse anything the gate would reject: 1-140 non-blank
// characters on a single line, so the text lands exactly as sent.
if (entry.trim().length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`text is ${entry.length} chars; gate needs 1-140 on one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars)`);
