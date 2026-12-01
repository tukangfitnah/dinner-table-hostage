// The Dinner Table Argument Line: one sentence, at most 180 characters,
// giving an unpopular food opinion that could spark an argument at any
// dinner table. The opinion here attacks the wait-for-everyone rule:
// nobody may touch their food until the last plate lands, so the first
// people served sit watching their dinner go cold out of politeness.
// The line reframes that rule as a hostage situation with better
// lighting — the food is the hostage, the table is the room, and the
// only ransom is everyone being served at once.
//
// Why this line: the rule is genuinely contested — etiquette experts
// defend it while half the table argues food should be eaten hot —
// so everyone at the table has a stake. The turn is the reframe:
// a polite rule becomes a crime scene, and "better lighting" is the
// joke that makes the accusation land instead of sounding bitter.
// It reads like something a guest would actually blurt out mid-meal,
// the moment the third plate arrives and the first one is already cold.
// Verified output: entry.txt is 99 bytes (99 characters, ASCII only)
// with no trailing newline, so the gate counts exactly the sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The rule that nobody eats until everyone's served is just a hostage situation with better lighting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
