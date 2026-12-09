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
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
