// headline-from-crypto-last-day — make.fun bounty
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// "The Headline From Crypto's Last Day"
//
// Writes one newspaper headline (<= 200 chars) to /output/entry.txt:
// the headline from crypto's last day, in one line. Deterministic: the
// same fixed line every run, no randomness, no network, no input.
//
// The line is written in classic newspaper obituary voice — a death
// notice with an age — and its punchline turns on crypto's own language:
// the family insists it was still early.

import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO DIES AT 17; FAMILY INSISTS IT WAS STILL EARLY";

function main(): void {
  // Gate self-check, mirroring the bounty gate: UTF-8 text of 1 to 200
  // characters, not only white space, exactly one line. Bytes are
  // checked too: an exact tie on win rate goes to the smaller text,
  // so the headline stays short on purpose (52 bytes, all ASCII).
  const bytes = Buffer.byteLength(HEADLINE, "utf8");
  if (HEADLINE.length < 1 || HEADLINE.length > 200) {
    throw new Error(`headline is ${HEADLINE.length} chars, must be 1-200`);
  }
  if (bytes !== HEADLINE.length) {
    throw new Error("headline must be plain ASCII so bytes equal chars");
  }
  if (HEADLINE.trim().length === 0) {
    throw new Error("headline must not be only white space");
  }
  if (/[\r\n]/.test(HEADLINE)) {
    throw new Error("headline must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", HEADLINE, "utf8");
}

main();
