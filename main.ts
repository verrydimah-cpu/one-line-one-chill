// One Line, One Chill — make.fun entry.
// Writes a single sentence of horror to <output dir>/entry.txt, where the
// output dir comes from MAKEFUN_OUTPUT_DIR (the grader sets it to /output).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Every night at 3:07 my phone livestreams my bedroom from an angle above the bed, and last night the sleeping me sat up, looked straight into it, and mouthed: he's awake.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
