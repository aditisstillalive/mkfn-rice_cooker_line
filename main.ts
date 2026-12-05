// What your rice cooker has been waiting to say
// (make.fun u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).
// Writes one line (<= 140 chars) to /output/entry.txt.
// Judge order: 1) rice cooker's own voice after years of watching; 2) real
// laugh; 3) one small specific nightly detail; 4) turn saved for the last
// words; 5) reads cleanly aloud.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 140;

// Pass 2: "my water" keeps it in the cooker's voice (criterion 1); end the
// line on "knuckle" so the ambush is the final word (criterion 4).
const candidates: string[] = [
  "Twelve years of watching you measure my water by the knuckle, and you have never once used the same knuckle.",
  "Twelve years of watching you measure water by the knuckle method, and I have never seen the same knuckle twice.",
  "Nine years I've cooked your rice to the gram, and you still rinse it like it's lying to you.",
  "Every night you press quick cook, then eat standing at the counter; the chair and I have started talking.",
  "Six years on keep warm, and I finally get it: it was never the rice you were keeping warm.",
  "Eleven years of 'just one cup' at midnight, and I've stopped believing the cup.",
];

const pick = candidates[0];

function check(line: string): string {
  const t = line.trim();
  const n = [...t].length;
  if (n < 1 || n > LIMIT) throw new Error(`length ${n} outside 1..${LIMIT}`);
  if (/[\r\n]/.test(t)) throw new Error("must be one line");
  return t;
}

const line = check(pick);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
