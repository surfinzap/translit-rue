import { describe, expect, it } from "vitest";
import { translit } from "../src/translit.js";
import {
  mapObjectToUpperCase,
  mapArrayToUpperCase,
  lowerCaseWords,
} from "./scaffolding.js";
import { normalizeApostrophes, normalizeHomoglyphs } from "../src/utils.js";
import { processUpperCase } from "../src/upper_case.js";

describe("(unit) Normalize apostrophes:\n", () => {
  const accentChars = ["'", "’", "ʼ", "‘", "‛", "´", "`", "′"];

  function generateAccents(testCase, accentChars) {
    let result = {};

    for (let [key, value] of Object.entries(testCase)) {
      let parts = key.split("'");

      if (parts.length === 2) {
        for (let accent of accentChars) {
          let variantKey = parts[0] + accent + parts[1];
          result[variantKey] = value;
        }
      } else {
        result[key] = value;
      }
    }

    return result;
  }

  let hardConsonants = {
    "kinc'a": "kinc’a",
    "c'inyla": "c’inyla",
    "tanc'ovaty": "tanc’ovaty",
    "misc'u": "misc’u",
    "s'a": "s’a",
    "Bis'iduj": "Bis’iduj",
    "volos'om": "volos’om",
    "pros'u": "pros’u",
    "Pr'ašiv": "Pr’ašiv",
    "mir'i": "mir’i",
    "tr'och": "tr’och",
    "chmur'u": "chmur’u",
    "vz'aty": "vz’aty",
    "berez'i": "berez’i",
    "z'ojkla": "z’ojkla",
    "rez'ume": "rez’ume",
    "Myž'a": "Myž’a",
    "Myž'o": "Myž’o",
    "Myž'u": "Myž’u",

    "str´is´i": "str’is’i",
  };

  let accentsEnd = {
    "Otec'": "Otec’",
    "jes'": "jes’",
    "teper'": "teper’",
    "piňaz'": "piňaz’",
    "ž'": "ž’",
  };

  let accentsStart = {
    "'o": "’o",
  };

  let expectedUseCases = {
    ...generateAccents(hardConsonants, accentChars),
    ...mapObjectToUpperCase(generateAccents(hardConsonants, accentChars)),
    ...generateAccents(accentsEnd, accentChars),
    ...mapObjectToUpperCase(generateAccents(accentsEnd, accentChars)),
    ...generateAccents(accentsStart, accentChars),
    ...mapObjectToUpperCase(generateAccents(accentsStart, accentChars)),
  };

  Object.keys(expectedUseCases).forEach((key) => {
    it(`should change the apostrophe: ${key}`, () => {
      expect(normalizeApostrophes(key)).toBe(expectedUseCases[key]);
    });
  });

  let falsePositives = {
    // combinations of letters where apostrophe shouldn’t appear
    "d'a": "d'a",
    "t'a": "t'a",
    "n'a": "n'a",
    "l'a": "l'a",
    "d'e": "d'e",
    "t'e": "t'e",
    "n'e": "n'e",
    "l'e": "l'e",
    "d'i": "d'i",
    "t'i": "t'i",
    "n'i": "n'i",
    "l'i": "l'i",
    "d'o": "d'o",
    "t'o": "t'o",
    "n'o": "n'o",
    "l'o": "l'o",
    "d'u": "d'u",
    "t'u": "t'u",
    "n'u": "n'u",
    "l'u": "l'u",
  };

  Object.keys(falsePositives).forEach((key) => {
    it(`shouldn’t change the apostrophe: ${key}`, () => {
      expect(normalizeApostrophes(key)).toBe(falsePositives[key]);
    });
  });
});

describe("(c→l) Normalize homoglyphs:\n", () => {
  // Cyrillic+Stray Latin | Cyrillic | Latin
  let homoglyphsCyrLat = [
    ["Aкорд", "Акорд", "Akord"], // A
    ["Вера", "Вера", "Vera"], // a
    ["Bеранда", "Веранда", "Veranda"], // B
    ["Cтраа", "Страа", "Straa"], // C
    ["cтраа", "страа", "straa"], // c
    ["Eбола", "Ебола", "Ebola"], // E
    ["ебола", "ебола", "ebola"], // e
    ["Hаїдж", "Наїдж", "Najidž"], // H
    ["Iля", "Іля", "Iľa"], // I
    ["iз", "із", "iz", "skipStray"], // i
    ["Kажда", "Кажда", "Každa"], // K
    ["Mосква", "Москва", "Moskva"], // M
    ["Oрличaн", "Орличан", "Orlyčan"], // O
    ["oчі", "очі", "oči"], // o
    ["Pозточaн", "Розточан", "Roztočan"], // P
    ["pомaнтік", "романтік", "romantik"], // p
    ["Tакый", "Такый", "Takŷj"], // T
    ["Xрістoс", "Хрістос", "Christos"], // X
    ["xрін", "хрін", "chrin"], // x
    ["xpін", "хрін", "chrin", "skipStray"], // xp
    ["Yж", "Уж", "Už", "skipStray"], // Y
    ["yжытём", "ужытём", "užŷťom"], // y
  ];

  homoglyphsCyrLat = [
    ...homoglyphsCyrLat,
    ...mapArrayToUpperCase(homoglyphsCyrLat),
  ];

  homoglyphsCyrLat.forEach(
    ([input, expectedCyrillic, expectedLatin, exception]) => {
      if (exception == undefined) {
        it(`(cyr → cyr) should consolidate stray Latin characters: ${input}`, () => {
          expect(normalizeHomoglyphs(input, "latCyr")).toBe(expectedCyrillic);
        });

        it(`(cyr → cyr → cyr) should consolidate stray Latin characters: ${input}`, () => {
          expect(
            normalizeHomoglyphs(normalizeHomoglyphs(input, "latCyr"), "latCyr"),
          ).toBe(expectedCyrillic);
        });

        it(`(cyr → cyr) (module) should consolidate stray Latin characters: ${input}`, () => {
          expect(translit(input, "latCyr")).toBe(expectedCyrillic);
        });
      }

      it(`(lat → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(normalizeHomoglyphs(expectedLatin, "cyrLat")).toBe(
          expectedLatin,
        );
      });

      it(`(lat → lat → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedLatin, "cyrLat"),
            "cyrLat",
          ),
        ).toBe(expectedLatin);
      });

      it(`(cyr → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(normalizeHomoglyphs(expectedCyrillic, "latCyr")).toBe(
          expectedCyrillic,
        );
      });

      it(`(cyr → cyr → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedCyrillic, "latCyr"),
            "latCyr",
          ),
        ).toBe(expectedCyrillic);
      });

      it(`(cyr → lat → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedCyrillic, "cyrLat"),
            "latCyr",
          ),
        ).toBe(expectedCyrillic);
      });

      it(`(lat → cyr → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedLatin, "latCyr"),
            "cyrLat",
          ),
        ).toBe(expectedLatin);
      });

      it(`(cyr → lat) (module) should convert to Latin correctly: ${input}`, () => {
        expect(translit(input, "cyrLat")).toBe(expectedLatin);
      });
    },
  );
});

describe("(l→c) Normalize homoglyphs:\n", () => {
  let homoglyphsLatCyr = [
    // Latin+Stray Cyrillic | Latin | Cyrillic
    ["Аkord", "Akord", "Акорд"], // A
    ["аkord", "akord", "акорд"], // a
    ["Вraňo", "Braňo", "Бранё"], // B
    ["Сejlon", "Cejlon", "Цейлон"], // C
    ["сela", "cela", "цела"], // c
    ["Еvakuacija", "Evakuacija", "Евакуація"], // E
    ["еvakuacija", "evakuacija", "евакуація"], // e
    ["Нirkŷ", "Hirkŷ", "Гіркы"], // H
    ["Іľa", "Iľa", "Іля"], // I
    ["іz", "iz", "із", "skipStray"], // i
    ["Кoňi", "Koňi", "Конї"], // K
    ["Мyž’o", "Myž’o", "Мижё"], // M
    ["Оtec’", "Otec’", "Отець"], // O
    ["оtec’", "otec’", "отець"], // o
    ["Рtašata", "Ptašata", "Пташата"], // P
    ["рtašata", "ptašata", "пташата"], // P
    ["Тeper’", "Teper’", "Теперь"], // T
    ["Teхt", "Text", "Текст"], // x
    ["vŷstupуtу", "vŷstupyty", "выступити"], // y
  ];

  homoglyphsLatCyr = [
    ...homoglyphsLatCyr,
    ...mapArrayToUpperCase(homoglyphsLatCyr),
  ];

  homoglyphsLatCyr.forEach(
    ([input, expectedLatin, expectedCyrillic, exception]) => {
      if (exception == undefined) {
        it(`(lat → lat) should consolidate stray Cyrillic characters: ${input}`, () => {
          expect(normalizeHomoglyphs(input, "cyrLat")).toBe(expectedLatin);
        });

        it(`(lat → lat → lat) should consolidate stray Cyrillic characters: ${input}`, () => {
          expect(
            normalizeHomoglyphs(normalizeHomoglyphs(input, "cyrLat"), "cyrLat"),
          ).toBe(expectedLatin);
        });
      }

      it(`(cyr → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(normalizeHomoglyphs(expectedCyrillic, "latCyr")).toBe(
          expectedCyrillic,
        );
      });

      it(`(cyr → cyr → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedCyrillic, "latCyr"),
            "latCyr",
          ),
        ).toBe(expectedCyrillic);
      });

      it(`(lat → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(normalizeHomoglyphs(expectedLatin, "cyrLat")).toBe(
          expectedLatin,
        );
      });

      it(`(lat → lat → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedLatin, "cyrLat"),
            "cyrLat",
          ),
        ).toBe(expectedLatin);
      });

      it(`(lat → cyr → lat) shouldn’t change Latin words: ${expectedLatin}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedLatin, "latCyr"),
            "cyrLat",
          ),
        ).toBe(expectedLatin);
      });

      it(`(cyr → lat → cyr) shouldn’t change Cyrillic words: ${expectedCyrillic}`, () => {
        expect(
          normalizeHomoglyphs(
            normalizeHomoglyphs(expectedCyrillic, "cyrLat"),
            "latCyr",
          ),
        ).toBe(expectedCyrillic);
      });

      it(`(lat → cyr) (module) should convert to Cyrillic correctly: ${input}`, () => {
        expect(translit(input, "latCyr")).toBe(expectedCyrillic);
      });

      it(`(lat → lat) (module) should consolidate stray Cyrillic characters: ${input}`, () => {
        expect(translit(input, "cyrLat")).toBe(expectedLatin);
      });
    },
  );
});

describe("(unit) Uppercase tests:\n", () => {
  let testCase = {
    // correct identification of Upper Case
    "Single uppercase word BRAŇO": "Single uppercase word БРАНЁ",

    // Upper case false positives
    "lower case string": "lower case string",
    "Title Case String": "Title Case String",
    "Sentence case string": "Sentence case string",
    "A sentence case string": "A sentence case string",
    "Ŷ": "Ŷ", // SINGLE LETTER WITHOUT UPPERCASE CONTEXT
    "Ы": "Ы", // SINGLE LETTER WITHOUT UPPERCASE CONTEXT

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

    "C’ilŷj": "C’ilŷj", //false positive
    "Цїлый": "Цїлый", //false positive

    ...mapObjectToUpperCase(lowerCaseWords),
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
  // processUpperCase leaves out a capital followed by a lowercase letter, because
  // it may start a title case pair (Ch → Х, Ja → Я). The regular transliteration
  // converts it afterwards, so the output of processUpperCase is only halfway done.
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
