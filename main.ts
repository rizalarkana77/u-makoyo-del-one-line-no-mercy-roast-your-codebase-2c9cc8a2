// One Line, No Mercy: Roast Your Codebase — make.fun entry
// Gate: write one text to $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8,
// 1-180 characters, not only whitespace, single line).
// The roast targets our own WalletConnect signer bridge (bridge.mjs):
// a hardcoded project ID scraped from HTML, a latch that pairs once
// per boot and then answers 409 forever, and a process that dies on
// every VM reboot — summed up as a mayfly with a private key.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our WalletConnect bridge hardcodes a project ID scraped from HTML, pairs once per boot then 409s forever, and dies on every VM reboot — a mayfly with a private key.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outFile = join(outDir, "entry.txt");

function charCount(s: string): number {
  // Count Unicode code points so the gate measures characters the way
  // the scorer does.
  return [...s].length;
}

function main(): void {
  // Gate: 1 to 180 characters, not only whitespace, single line.
  const n = charCount(LINE);
  if (n < 1 || n > 180) {
    throw new Error(`gate failed: line is ${n} chars, must be 1-180`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("gate failed: line has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("gate failed: line must be a single line");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("gate failed: line contains control characters");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");

  // Read back and verify byte-for-byte.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(`wrote ${outFile} (${charCount(back)} chars, ${bytes} bytes)`);
  console.log(back);
}

main();
