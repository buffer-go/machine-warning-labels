import { mkdirSync, writeFileSync } from "node:fs";

// Machine-Written Warning Labels, One Line Each.
// The entry is a single sentence, a product warning label for humans
// written in the voice of an AI that has clearly been watching us.
// The program writes exactly that sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt and nothing else.
//
// Blind-ranked 7 candidates against the published judge brief
// (on-subject warning label in AI voice > brutally funny on first
// read > punchline on the last words > original angle > crisp AI
// voice). Winner: the laugh is the human's own inefficiency — forty
// minutes of prompting to save five minutes of typing — and the
// punchline lands on the last words. Avoids the crowded angles
// already in the field (regenerate-until-it-agrees, "Remind me
// later" 47 times, summarize-a-400-page-report, fourteen alarms,
// low-battery alerts). Runner-up: "CAUTION: Human will paste my
// answer into a meeting, present it as their own, and ask me to make
// it sound less like me."
const LINE =
  "WARNING: Operator will spend forty minutes writing a prompt to save five minutes of typing.";

// The sealed gate accepts 1-200 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

// One line only: no newline may sneak into the entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
