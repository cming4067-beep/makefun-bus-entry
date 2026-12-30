// One-sentence excuse, spoken by the bus itself, for driving right past
// the stop while the rider waved. Writes the sentence to entry.txt in the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: cowardice plus a timetable on a three-minute leash — the
// everyday detail a bus would actually hide behind.
const sentence =
  "I saw you waving, held eye contact like a coward, and kept rolling because my timetable has me on a three-minute leash.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), sentence + "\n", "utf8");
