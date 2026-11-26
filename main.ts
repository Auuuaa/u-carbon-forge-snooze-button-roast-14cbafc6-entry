// Entry for Snooze Button Roast — one line roasting an alarm clock that
// rings at 6 AM on a Saturday. The joke's turn is the punchline: the
// snooze button buys nine minutes, and the clock comes straight back,
// because even it believes in second chances. Written to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FIRST_HALF =
  "My alarm went off at 6 AM on a Saturday, and I hit snooze";
const SECOND_HALF =
  "nine minutes later it rang again, because even my alarm clock believes in second chances.";

// Join the two halves with an em dash: the setup, a beat, then the payoff.
function buildLine(): string {
  return `${FIRST_HALF} — ${SECOND_HALF}`;
}

// Gate: a single line of plain UTF-8, 1 to 200 characters, no newline.
function validate(line: string): void {
  const count = [...line].length;
  if (count < 1 || count > 200) {
    throw new Error(`line is ${count} chars, gate is 1-200`);
  }
  if (line.includes("\n")) throw new Error("line must not contain a newline");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const line = buildLine();
validate(line);
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
