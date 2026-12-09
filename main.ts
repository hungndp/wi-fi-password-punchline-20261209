// Wi-Fi Password Punchline Sprint — program/v1 entry.
// Writes one Wi-Fi-password one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Six years on the sticky note, and Dave still spells me out";
const SNAP = " — his date left before the Wi-Fi connected.";

function buildLine(): string {
  return SETUP + SNAP;
}

const LINE = buildLine();

const MAX_CHARS = 140;

function guardGate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry out of gate: ${text.length} chars`);
  }
}

function writeEntry(dir: string, text: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function verifyEntry(target: string, expected: string): void {
  // Read back and confirm the written file is exactly the line.
  if (readFileSync(target, "utf8") !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
guardGate(LINE);
const target = writeEntry(outDir, LINE);
verifyEntry(target, LINE);
