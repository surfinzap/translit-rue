// Run release-note examples through the last release and the current build.
//
// Usage: node .claude/skills/translit-release-notes/compare-examples.mjs <cases.json> [ref]
//   cases.json: [["latCyr", "input"], ["cyrLat", "input"], …]
//   ref: the release to compare against, the latest tag by default; 4.0.0 or later, older releases have no dist/translit.cjs
//
// The current build is dist/translit.cjs: run `pnpm build` first.
// Prints one block per case, flags those whose output did not change and inputs that mix scripts in one word.

import { execFileSync } from "child_process";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 });

const [casesFile, refArg] = process.argv.slice(2);
if (!casesFile) {
  console.error("Usage: compare-examples.mjs <cases.json> [ref]");
  process.exit(1);
}

const ref = refArg ?? git("describe", "--tags", "--abbrev=0").trim();
const tempDir = path.join(ROOT, "temp", "release-notes");
mkdirSync(tempDir, { recursive: true });
const oldPath = path.join(tempDir, `translit-${ref.replace(/[^\w.-]/g, "_")}.cjs`);
writeFileSync(oldPath, git("show", `${ref}:dist/translit.cjs`));

const require = createRequire(import.meta.url);
const released = require(oldPath);
const current = require(path.join(ROOT, "dist", "translit.cjs"));

const isMixed = (text) =>
  (text.match(/\p{L}+/gu) ?? []).some((word) => /\p{Script=Latin}/u.test(word) && /\p{Script=Cyrillic}/u.test(word));

const cases = JSON.parse(readFileSync(path.resolve(casesFile), "utf8"));
let unchanged = 0;
for (const [direction, input] of cases) {
  const before = released.translit(input, direction);
  const now = current.translit(input, direction);
  if (before === now) unchanged++;
  const flags = [before === now ? "UNCHANGED" : "fixed", isMixed(input) && "MIXED"].filter(Boolean).join(" ");
  console.log(`${flags} ${direction} ${JSON.stringify(input)}`);
  console.log(`  ${ref}: ${JSON.stringify(before)}`);
  console.log(`  now:   ${JSON.stringify(now)}`);
}
console.log(`\n${cases.length} cases against ${ref}, ${unchanged} unchanged`);
