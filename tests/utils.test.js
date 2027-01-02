import { describe, expect, it } from "vitest";
import { translit } from "../src/translit.js";
import { mapObjectToUpperCase, mapArrayToUpperCase } from "./fixtures.js";
import {
  normalizeApostrophes,
  normalizeHomoglyphs,
  normalizeX,
} from "../src/utils.js";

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

  let beforeConsonant = {
    "štos'ka": "štos’ka",
    "Myž'ko": "Myž’ko",
    "ser'jozno": "ser’jozno",
    "džmur'klo": "džmur’klo",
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
    ...generateAccents(beforeConsonant, accentChars),
    ...mapObjectToUpperCase(generateAccents(beforeConsonant, accentChars)),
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

    // a digit after the apostrophe
    "s'1": "s'1",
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
    ["Верa", "Вера", "Vera"], // a
    ["Bеранда", "Веранда", "Veranda"], // B
    ["Cтраа", "Страа", "Straa"], // C
    ["cтраа", "страа", "straa"], // c
    ["Eбола", "Ебола", "Ebola"], // E
    ["eбола", "ебола", "ebola"], // e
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
    ["Ëйканя", "Ёйканя", "Jojkaňa"], // Ë
    ["Бранë", "Бранё", "Braňo"], // ë
    ["Трëм", "Трём", "Tr’om"], // ë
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
    ["рtašata", "ptašata", "пташата"], // p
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

// the escapes are a Latin “Ë” and “ë”
describe("Standalone Latin ë is the Cyrillic word ё:\n", () => {
  for (const [input, cyrillic, latin] of [
    ["\u00cb", "Ё", "Jo"],
    ["\u00eb", "ё", "jo"],
    ["\u00cb дома", "Ё дома", "Jo doma"],
    ["\u00eb дома", "ё дома", "jo doma"],
    ["ДОМА \u00cb", "ДОМА Ё", "DOMA JO"],
    ["\u00eb-\u00eb", "ё-ё", "jo-jo"],
  ]) {
    it(`${input} → ${cyrillic}, ${latin}`, () => {
      expect(normalizeHomoglyphs(input, "latCyr")).toBe(cyrillic);
      expect(normalizeHomoglyphs(input, "cyrLat")).toBe(cyrillic);
      expect(translit(input, "latCyr")).toBe(cyrillic);
      expect(translit(input, "cyrLat")).toBe(latin);
    });
  }

  it("shouldn’t change a longer Latin word: Citro\u00ebn", () => {
    expect(normalizeHomoglyphs("Citro\u00ebn", "latCyr")).toBe("Citro\u00ebn");
    expect(normalizeHomoglyphs("Citro\u00ebn", "cyrLat")).toBe("Citro\u00ebn");
    expect(translit("Citro\u00ebn", "cyrLat")).toBe("Citro\u00ebn");
  });
});

// the stray letter is a Cyrillic “ё”; a Latin “ë” in its place would stay unconverted
describe("(l→c) Cyrillic ё in a Latin word doesn’t become a Latin ë:\n", () => {
  for (const [input, expected] of [
    ["svo\u0451j", "своёй"],
    ["SVO\u0401J", "СВОЁЙ"],
  ]) {
    it(`${input} → ${expected}`, () => {
      expect(normalizeHomoglyphs(input, "latCyr")).toBe(input);
      expect(normalizeHomoglyphs(input, "cyrLat")).toBe(input);
      expect(translit(input, "latCyr")).toBe(expected);
    });
  }
});

describe("(unit) Spell x in words as ks:\n", () => {
  for (const [input, expected] of [
    ["taxi", "taksi"],
    ["luxus", "luksus"],
    ["Xantypa", "Ksantypa"],
    ["XANTYPA", "KSANTYPA"],
    ["LUXUS", "LUKSUS"],
    ["Alex", "Aleks"],
    ["taxi, taxi", "taksi, taksi"],

    // numeral letters only, but not a numeral
    ["mix", "miks"],
    ["MIX", "MIKS"],
    ["mixiv", "miksiv"],
  ]) {
    it(`${input} → ${expected}`, () => {
      expect(normalizeX(input)).toBe(expected);
    });
  }

  for (const input of [
    // multiplication sign
    "5 x 4 x 3",
    "5 X 4",
    "5″ x 4″",
    "5 mm x 5 mm",
    "5cm x 5cm",
    "š x v x h",
    "žena x žena",
    "4 x object",
    "4x object",
    "4X žena",
    "12x3",
    "12″x3″",

    // after a digit
    "4xenographs",
    "0xd",

    // initial, single letter, ISBN
    "František X Šalda",
    "F. X. Šalda",
    "X-rated",
    "0-9752298-0-X",

    // Roman numerals
    "X. ročník",
    "XX. storočie",
    "IX",
    "XIX",
    "XIV",
    "XL",
    "XC",
    "LXXX",
    "MCMXCIX",
    "MMXXVII",
    "xii",

    // sizes
    "XS",
    "XXL",
  ]) {
    it(`shouldn’t change ${input}`, () => {
      expect(normalizeX(input)).toBe(input);
    });
  }
});
