import { describe, expect, it } from "vitest";
import { translit } from "../src/translit.js";
import { mapObjectToUpperCase, words } from "./fixtures.js";
import { processUpperCase } from "../src/upper_case.js";

describe("(unit) Uppercase tests:\n", () => {
  let testCase = {
    // correct identification of Upper Case
    "Single uppercase word BRAŇO": "Single uppercase word БРАНЁ",

    // Upper case false positives
    "lower case string": "lower case string",
    "Title Case String": "Title Case String",
    "Sentence case string": "Sentence case string",
    "A sentence case string": "A sentence case string",
    "C’ilŷj": "C’ilŷj",
    "Цїлый": "Цїлый",

    // Single letters without uppercase context
    "Ŷ": "Ŷ",
    "Ы": "Ы",

    // Upper case variations
    "ONE LETTER G JI UPPER CASE": "ОНЕ ЛЕТТЕР Ґ Ї УППЕР ЦАСЕ",
    "ONE LETTER G JI JA UPPER CASE": "ОНЕ ЛЕТТЕР Ґ Ї Я УППЕР ЦАСЕ",
    "ONE LETTER G V V UPPER CASE": "ОНЕ ЛЕТТЕР Ґ В В УППЕР ЦАСЕ",
    "ONE LETTER G UPPER CASE": "ОНЕ ЛЕТТЕР Ґ УППЕР ЦАСЕ",
    "G STARTING JU UPPERCASE": "Ґ СТАРТІНҐ Ю УППЕРЦАСЕ",
    "ENDING JA UPPER CASE G": "ЕНДІНҐ Я УППЕР ЦАСЕ Ґ",
    "UPPERCASE UPPERCASE": "УППЕРЦАСЕ УППЕРЦАСЕ",
    "G V UPPERCASE": "Ґ В УППЕРЦАСЕ",
    "G V V UPPERCASE": "Ґ В В УППЕРЦАСЕ",

    // Special boundaries
    "G-V-UPPERCASE": "Ґ-В-УППЕРЦАСЕ",
    "G–V–UPPERCASE": "Ґ–В–УППЕРЦАСЕ",
    "G—V—UPPERCASE": "Ґ—В—УППЕРЦАСЕ",
    "«G V V UPPERCASE»": "«Ґ В В УППЕРЦАСЕ»",
    "«UPPERCASE G V V»": "«УППЕРЦАСЕ Ґ В В»",
    "„G V V UPPERCASE“": "„Ґ В В УППЕРЦАСЕ“",
    "„UPPERCASE G V V“": "„УППЕРЦАСЕ Ґ В В“",
    "UPPERCASE G V V:": "УППЕРЦАСЕ Ґ В В:",
    "UPPERCASE G V V;": "УППЕРЦАСЕ Ґ В В;",
    "UPPERCASE-JO-JA": "УППЕРЦАСЕ-Ё-Я",
    "UPPERCASE–JO–JA": "УППЕРЦАСЕ–Ё–Я",
    "UPPERCASE—JO—JA": "УППЕРЦАСЕ—Ё—Я",

    // Uppercase context reaches over any number of single letters
    "JO JA JU UPPERCASE JO JA JU": "Ё Я Ю УППЕРЦАСЕ Ё Я Ю",

    ...mapObjectToUpperCase(words),
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(processUpperCase(key, "latCyr")).toBe(testCase[key]);
    });
    it(`Cyrillic → Cyrillic: ${testCase[key]}`, () => {
      expect(processUpperCase(testCase[key], "latCyr")).toBe(testCase[key]);
    });
    it(`Cyrillic → Latin: ${testCase[key]}`, () => {
      expect(processUpperCase(testCase[key], "cyrLat")).toBe(key);
    });
    it(`Latin → Latin (no change): ${key}`, () => {
      expect(processUpperCase(key, "cyrLat")).toBe(key);
    });
  });
});

describe("(unit) Single capital letters without uppercase context:\n", () => {
  for (const input of [
    "Ё",
    "Ё Ё",
    "Ё Ё Ё",
    "Ё-Ё",
    "Ё Ё дома",
    "дома Ё Ё",
    "Ё Я Бранё",
    "Ё, БРАНЁ", // punctuation ends the context
    "БРАНЁ дома Ё", // so does a lowercase word
    "‘Ё’", // an apostrophe is not a letter
  ]) {
    it(`leaves single letters for title case in ${input}`, () => {
      const expected = input.replace("БРАНЁ", "BRAŇO");
      expect(processUpperCase(input, "cyrLat")).toBe(expected);
    });
  }
});

describe("(unit) Uppercase segments in mixed-case words:\n", () => {
  // The second column is the halfway output of processUpperCase, see upperCaseSegmentRegex
  for (const [input, afterUpperCase, final] of [
    ["NAChŷža", "НАChŷža", "НАХыжа"], // “Ch” stays together, not НАЦгыжа
    ["miniJAČ", "miniЯЧ", "мініЯЧ"], // no lowercase letter follows, nothing is left out
  ]) {
    it(`keeps title case pairs together in ${input}`, () => {
      expect(processUpperCase(input, "latCyr")).toBe(afterUpperCase);
      expect(translit(input, "latCyr")).toBe(final);
    });
  }

  it("doesn’t count an apostrophe as a second capital letter", () => {
    expect(processUpperCase("C’Ilŷj", "latCyr")).toBe("C’Ilŷj");
  });
});
