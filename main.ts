// Wi-Fi Password Punchline Sprint.
// Writes one joke about Wi-Fi passwords to /output/entry.txt.
// Node 22 stdlib only. No network, no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I reset the router password in 2019",
  "and nobody in this house has dared touch it since,",
  "including me.",
];
const line = parts.join(" ");

// Gate: one line, 1-140 characters, not only whitespace.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 140;
if (
  line.length < MIN_ENTRY_CHARS ||
  line.length > MAX_ENTRY_CHARS ||
  line.trim().length === 0 ||
  /[\r\n]/.test(line)
) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
