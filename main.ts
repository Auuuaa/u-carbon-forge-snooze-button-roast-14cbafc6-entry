// Snooze Button Roast — one line about an alarm clock that refuses to
// let a Saturday morning go. Setup: the alarm fires at 6 AM on a
// Saturday. Punchline: nine minutes later it rings again, because even
// the clock believes in second chances. The entry is written to
// $MAKEFUN_OUTPUT_DIR/entry.txt as a single line of plain UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const fragments = [
  "My alarm went off at 6 AM on a Saturday, and I hit snooze",
  "nine minutes later it rang again, because even my alarm clock believes in second chances.",
];

const EM_DASH = " — ";
const GATE_MIN = 1;
const GATE_MAX = 200;

function assemble(parts: string[]): string {
  return parts.join(EM_DASH);
}

function checkLength(text: string): void {
  const length = Array.from(text).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `entry is ${length} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (text.indexOf("\n") !== -1) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

// Build the line from its two halves and make sure it fits the gate.
const joke = assemble(fragments);
checkLength(joke);

// The output directory comes from the environment when the grader sets
// it, and falls back to /output otherwise.
const targetDir = resolveOutputDir();
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), joke, "utf8");
