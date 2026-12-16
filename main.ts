// Second-Chair Day — a tiny holiday for today.
// A name plus a one-line way to celebrate it, inside 140
// characters, written to /output/entry.txt for the judge
// to weigh head to head against the other little holidays.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Second-Chair Day: pull up an extra chair for nobody in particular, put a warm drink beside it, and enjoy being expected by no one.";

// Refuse anything the gate would reject: 1-140 non-blank
// characters on a single line, so the holiday arrives
// exactly as proclaimed, chair and all.
if (entry.trim().length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error(`line is ${entry.length} chars; gate needs 1-140 on one line`);
}

// Proclaim it quietly; the second chair needs no fanfare.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/140 chars)`);
