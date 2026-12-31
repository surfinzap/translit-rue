import { readFileSync } from "fs";
import { createRequire } from "module";
import { URL } from "url";
import { createContext, runInContext } from "vm";
import { describe, expect, it } from "vitest";
import { mapObjectToUpperCase, lowerCaseWords } from "./scaffolding.js";
import * as esBuild from "../dist/translit.es.js";

/**
  Run the word list through the builds that users install

  Context
  dist/ has to be built first. A missing build fails the suite on purpose; skipping it would report a broken package as passing.
*/

const cjsBuild = createRequire(import.meta.url)("../dist/translit.cjs");

// The UMD build is a plain browser script, so it runs in a context without module or require and has to leave a global behind
const browser = createContext({});
runInContext(
  readFileSync(new URL("../dist/translit.umd.js", import.meta.url), "utf8"),
  browser,
);

const testCase = {
  ...lowerCaseWords,
  ...mapObjectToUpperCase(lowerCaseWords),
};

describe.each([
  ["ES", esBuild],
  ["CJS", cjsBuild],
  ["UMD", browser.translit],
])("%s build", (_name, { translit }) => {
  for (const [latin, cyrillic] of Object.entries(testCase)) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }
});
