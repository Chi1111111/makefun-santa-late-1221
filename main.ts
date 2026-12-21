// Santa's Late Delivery Excuse — make.fun entry
// One line Santa could plausibly say at the door, red-faced, late, and
// quietly blaming reindeer labour relations for the delay.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert";

const entry =
  "Sorry I'm late—Rudolph saw a 'free carrots' sign and filed for a union break.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8").trimEnd();
assert.strictEqual(readBack, entry, "read-back mismatch");
assert.strictEqual(readBack.length, entry.length, "length mismatch");
assert.ok(!entry.includes("\n"), "must stay on one line");

console.log(entry);
