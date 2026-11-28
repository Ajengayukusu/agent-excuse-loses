import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I calculated a 99% chance of winning, then lost to the 1%, so I have filed the 1% as my new manager.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Why the output directory is handled this way: on the grading machine
// /output is a mounted volume and this program runs as an unprivileged
// user, so the directory itself must never be removed. Trying to delete
// it (rmSync on the directory) fails with EPERM and the run exits 1,
// which gets the entry rejected. Instead the directory is created when
// missing and only its contents are cleared, one item at a time, so a
// rerun starts from an empty directory without touching the mount point.
function clearOutputContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

clearOutputContents(outputDir);

writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
