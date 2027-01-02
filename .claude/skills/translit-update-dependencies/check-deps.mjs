// List outdated packages: minor/patch bumps, majors, exact pins and bumps that drop the Node version CI runs.
// Read-only. Needs network and npm-check-updates (`ncu`).

import { execSync } from "child_process";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

// Packages that are never bumped by the skill. Keep in step with "Fixed exceptions" in SKILL.md.
const LOCKED = [];

const read = (file) => readFileSync(path.join(ROOT, file), "utf8");
const run = (command) => execSync(command, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const major = (range) => Number(String(range).match(/\d+/)?.[0]);

const ncu = (target) => {
  const reject = LOCKED.length ? ` --reject ${LOCKED.join(",")}` : "";
  return JSON.parse(run(`ncu --jsonUpgraded --target ${target}${reject}`) || "{}");
};

const { devDependencies = {}, dependencies = {} } = JSON.parse(read("package.json"));
const current = { ...devDependencies, ...dependencies };
const ciNode = read(".github/workflows/run-tests.yml").match(/node-version:\s*\[(\d+)/)?.[1];

const minor = ncu("minor");
const majors = Object.fromEntries(
  Object.entries(ncu("latest")).filter(([name, version]) => major(version) > major(current[name])),
);
const pins = Object.keys(current).filter((name) => /^\d/.test(current[name]));

// `npm view` prints nothing when a package states no engines
const nodeRange = (name, range) =>
  JSON.parse(run(`npm view ${name}@${range.replace(/^\D*/, "")} engines.node --json`) || "null");

// Compares major versions only, enough to spot a dropped Node line; the printed range settles the rest
const supportsCi = (range) =>
  !range ||
  range.split("||").some((part) => {
    const floor = major(part);
    return /^\s*(>=|\*)/.test(part) ? !(floor > Number(ciNode)) : floor === Number(ciNode);
  });

const print = (title, entries) => {
  console.log(`\n${title}`);
  if (!entries.length) console.log("  none");
  for (const [name, to] of entries) {
    const range = nodeRange(name, to);
    const warning = supportsCi(range) ? "" : `   ! not for Node ${ciNode}`;
    console.log(`  ${name.padEnd(24)} ${current[name].padEnd(10)} → ${to.padEnd(10)} node ${range ?? "any"}${warning}`);
  }
};

console.log(`CI runs Node ${ciNode ?? "?"}   rejected: ${LOCKED.join(", ") || "none"}`);
print("minor/patch", Object.entries(minor));
print("majors", Object.entries(majors));
console.log("\nexact pins to turn into ^ ranges");
console.log(pins.length ? pins.map((name) => `  ${name}@${current[name]}`).join("\n") : "  none");
