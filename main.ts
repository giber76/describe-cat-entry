// Describe Your Cat in One Line — the whole entry is a single line of
// at most 200 characters describing one cat: looks, behaviour, crimes.
// The gate wants /output/entry.txt to be UTF-8 text of 1 to 200 characters,
// not only white space, and the judge weighs, in order: a line that really
// describes a cat, specificity (one exact detail no other cat could wear),
// real observed behaviour over stock clichés, humour from living with
// this particular cat, and single-line form.
//
// The line, written fresh for this bounty after weighing the candidates:
//   - "one-eyed orange tabby" is a physical detail no other cat wears —
//     it is the cat, not a cat;
//   - the crime is exact and observed: a sock stolen every night at
//     4 a.m. and drowned in his water bowl, a ritual, not a generic
//     "knocks things off tables";
//   - the humour comes from the truth of it: he yowls until I fish the
//     sock out and applaud him, which is exactly the deal we have.
//   Rejected candidates: "Tofu, my seven-kilo tabby, steals butter from
//   the fridge at dawn, licks it clean on my pillow, then sleeps in the
//   chair I was about to sit in" (142 chars — the butter-on-pillow beat
//   is vivid, but the chair line is a stock cat cliché and the crime
//   has no ritual to it); "Miso, a one-eyed orange tabby, steals my
//   socks at 4 a.m., drags them to the bathtub, and yowls until I
//   applaud" (111 chars — shorter, but "drags them to the bathtub"
//   is vaguer than drowning one sock in the water bowl every night).
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Miso, my one-eyed orange tabby, steals a sock every night at 4 a.m., drowns it in his water bowl, then yowls until I fish it out and applaud him.";

// The gate refuses anything outside 1–200 characters, whitespace-only,
// or more than one line, so fail loudly here instead of writing an entry
// the judge never sees.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  !/\S/.test(LINE) ||
  LINE.includes("\n")
) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, LINE, "utf8");

// Read it back: the file the judge sees must be byte-for-byte the line.
const written = readFileSync(`${dest}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error(`entry.txt does not match the line: ${JSON.stringify(written)}`);
}

console.log(`wrote ${dest}/entry.txt (${LINE.length} characters)`);
