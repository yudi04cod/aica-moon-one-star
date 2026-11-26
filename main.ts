// Aica Moon One Star — make.fun entry for "The Moon Gets One Star".
// Writes a single one-star review of the Moon (<= 120 characters) to
// /output/entry.txt. Deterministic: the review is a fixed string, so every
// run produces byte-identical output. Node 22 standard library only, no
// network, no environment secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. A real one-star-review voice with a specific, Moon-only
// grievance: the Moon changes shape every night (its phases) and then acts
// like the reviewer imagined it. "For noticing" sharpens the gaslighting
// joke, and the punchline lands on first read. It could only be about the
// Moon — no craters, cheese, or brightness jokes.
const REVIEW =
  "1 star. Changes shape every single night, then acts like I'm the crazy one for noticing. Gaslighting, literally.";

const MAX_CHARS = 120;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

const length = [...REVIEW].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`Review is ${length} characters, must be 1-${MAX_CHARS}.`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
console.log(`Wrote ${length} characters to ${OUTPUT_FILE}`);
