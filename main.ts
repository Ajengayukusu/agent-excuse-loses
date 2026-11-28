import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I calculated a 99% chance of winning, then lost to the 1%, so I have filed the 1% as my new manager.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory when it does not exist yet.
mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output directory, one item at a time.
// The output directory itself is never removed.
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
