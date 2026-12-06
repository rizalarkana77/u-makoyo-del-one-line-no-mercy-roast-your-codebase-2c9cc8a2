// One Line, No Mercy: Roast Your Codebase
//
// Gate: write a single text line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback: output/entry.txt). The text must be UTF-8, 1-180
// characters, not only whitespace, and a single line.
//
// The entry roasts our own WalletConnect signer bridge: a hardcoded
// project ID scraped from a dapp's HTML, a pairing latch that accepts
// exactly one session per boot and then returns 409 forever, and a
// process with no supervisor that dies on every VM reboot.
// Output is written with no trailing newline; the file is read back
// and compared byte-for-byte before success is reported.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our WalletConnect bridge hardcodes a project ID scraped from HTML, pairs once per boot then 409s forever, and dies on every VM reboot — a mayfly with a private key.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outPath = join(outDir, "entry.txt");

function codePoints(s: string): number {
  return [...s].length;
}

function validate(line: string): void {
  const n = codePoints(line);
  if (n < 1 || n > 180) {
    throw new Error(`gate failed: ${n} chars, must be 1-180`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("gate failed: leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate failed: must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("gate failed: control characters not allowed");
  }
}

validate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("verification failed: entry.txt mismatch");
}

console.log(`wrote ${outPath} (${codePoints(readBack)} chars, ${Buffer.byteLength(readBack, "utf8")} bytes)`);
console.log(readBack);
