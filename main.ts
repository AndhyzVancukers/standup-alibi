// Standup Alibi Sprint — make.fun bounty
// u-lively-coyote-81-standup-alibi-sprint-7a5a6101
//
// Writes one single-sentence excuse for missing the morning standup
// meeting to /output/entry.txt. Gate: UTF-8, 1-180 chars, one line.
//
// The line: an elevator strike. It is a real excuse (stuck, missed the
// meeting), the twist is unexpected (an elevator going on strike, and
// negotiating with it), the payoff lands inside the sentence, and the
// "fourth floor" makes it concrete. No alarm, no traffic, no dead wifi.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I missed standup \u2014 the elevator went on strike this morning, and I spent the meeting negotiating with it from the fourth floor.";

const MAX_CHARS = 180;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!/standup/i.test(line)) {
    throw new Error("entry must name the standup it missed");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with terminal punctuation");
  }
  // Freshness guard: the judge penalises excuses made a hundred times
  // before, so refuse the tired ones outright.
  const STALE = ["alarm", "traffic", "wifi", "wi-fi", "internet died", "dog ate"];
  for (const stale of STALE) {
    if (line.toLowerCase().includes(stale)) {
      throw new Error(`entry uses a stale excuse: "${stale}"`);
    }
  }
  if (/  /.test(line)) {
    throw new Error("entry must not contain double spaces");
  }
  // One breath: the payoff must arrive inside a single sentence, so
  // refuse anything that reads like two sentences glued together.
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be exactly one sentence, got ${sentences.length}`);
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars)`);
}

main();
