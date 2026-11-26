import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the entry text from the file shipped next to this script,
// using an absolute path derived from import.meta.url so the program
// never depends on the working directory it is started from.
const repoDir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(repoDir, "entry.txt"), "utf8");

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
