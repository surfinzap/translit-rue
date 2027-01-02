import { describe, expect, it } from "vitest";
import { translit } from "../src/translit.js";
import { mapObjectToUpperCase, words } from "./fixtures.js";

describe("Module tests:\n", () => {
  let testCase = {
    "ji": "ї",
    "ŷ": "ы",
    "Ji": "Ї",

    ...words,
    ...mapObjectToUpperCase(words),
  };

  Object.keys(testCase).forEach((key) => {
    it(`Lat → Cyr: ${key}`, () => {
      expect(translit(key, "latCyr")).toBe(testCase[key]);
    });
    it(`Lat → Lat (no change): ${key}`, () => {
      expect(translit(key, "cyrLat")).toBe(key);
    });
    it(`Lat → Cyr → Lat (no change): ${key}`, () => {
      expect(translit(translit(key, "latCyr"), "cyrLat")).toBe(key);
    });
    it(`Cyr → Lat: ${testCase[key]}`, () => {
      expect(translit(testCase[key], "cyrLat")).toBe(key);
    });
    it(`Cyr → Cyr (no change): ${testCase[key]}`, () => {
      expect(translit(testCase[key], "latCyr")).toBe(testCase[key]);
    });
    it(`Cyr → Lat → Cyr (no change): ${testCase[key]}`, () => {
      expect(translit(translit(testCase[key], "cyrLat"), "latCyr")).toBe(
        testCase[key],
      );
    });
  });
});

describe("Repeated standalone jo", () => {
  for (const [input, expected] of [
    ["jo jo", "ё ё"],
    ["JO JO", "Ё Ё"],
    ["(jo) (jo)", "(ё) (ё)"],
    ["jo joj jov jo", "ё ёй ёв ё"],
    ["Jo Jo", "Ё Ё"],
    ["jo,jo", "ё,ё"],
    ["jo-jo-jo", "ё-ё-ё"],
    ["jo\u00a0jo", "ё\u00a0ё"],
  ]) {
    it(`transliterates each standalone jo in ${input}`, () => {
      expect(translit(input, "latCyr")).toBe(expected);
    });
  }
});

describe("Case of single-letter words survives Lat → Cyr → Lat", () => {
  for (const [latin, cyrillic] of [
    ["Jo Jo", "Ё Ё"],
    ["Jo Jo Jo", "Ё Ё Ё"],
    ["Jo Jo doma", "Ё Ё дома"],
    ["Jo, Jo", "Ё, Ё"],
    ["Jo-Jo", "Ё-Ё"],
    ["Ja Ju Je Ji", "Я Ю Є Ї"],
    ["O Jo Braňo", "О Ё Бранё"],
    ["JO JO DOMA", "Ё Ё ДОМА"],
    ["DOMA JO JO", "ДОМА Ё Ё"],
    ["DOMA-JO-JO", "ДОМА-Ё-Ё"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }

  it("keeps uppercase words with any apostrophe together", () => {
    for (const apostrophe of "'’ʼ‘‛´`′") {
      expect(translit(`JO C${apostrophe}ILŶJ`, "latCyr")).toBe("Ё ЦЇЛЫЙ");
    }
  });

  it("falls back to title case when Cyrillic has only single letters", () => {
    expect(translit("JO JO", "latCyr")).toBe("Ё Ё");
    expect(translit("Ё Ё", "cyrLat")).toBe("Jo Jo");
  });
});

describe("Any apostrophe before a consonant", () => {
  for (const [latin, cyrillic] of [
    ["štos’ka", "штоська"],
    ["Myž’ko", "Мижько"],
    ["ser’jozno", "серьёзно"],
    ["džmur’klo", "джмурькло"],
  ]) {
    for (const apostrophe of "'’ʼ‘‛´`′") {
      const input = latin.replace("’", apostrophe);

      it(`${input} → ${cyrillic}`, () => {
        expect(translit(input, "latCyr")).toBe(cyrillic);
        expect(translit(input.toUpperCase(), "latCyr")).toBe(
          cyrillic.toUpperCase(),
        );
      });
    }
  }
});

// made-up strings: an accented letter before “j” does not start a new word
describe("No word boundary after an accented letter", () => {
  for (const [latin, cyrillic] of [["šnajatraktivňišŷj", "шнаятрактівнїшый"]]) {
    it(`${latin} → ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
    });
  }
});

describe("jo after a soft consonant", () => {
  // single syllables, because only r’ and ľ have an example word
  for (const [latin, cyrillic] of [
    ["ďjo", "дьё"],
    ["Ďjo", "Дьё"],
    ["ťjo", "тьё"],
    ["Ťjo", "Тьё"],
    ["ňjo", "ньё"],
    ["Ňjo", "Ньё"],
    ["ľjo", "льё"],
    ["Ľjo", "Льё"],
    ["c’jo", "цьё"],
    ["C’jo", "Цьё"],
    ["s’jo", "сьё"],
    ["S’jo", "Сьё"],
    ["r’jo", "рьё"],
    ["R’jo", "Рьё"],
    ["z’jo", "зьё"],
    ["Z’jo", "Зьё"],
    // false positives: no “ь” without “j”, and “ъ” after a hard consonant
    ["ňo", "нё"],
    ["s’o", "сё"],
    ["njo", "нъё"],
    ["sjo", "съё"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }
});

describe("jo after b, p, v, m, f", () => {
  // single syllables, because not every pair has an example word
  for (const [latin, cyrillic] of [
    ["bjo", "бё"],
    ["pjo", "пё"],
    ["vjo", "вё"],
    ["mjo", "мё"],
    ["fjo", "фё"],
    ["Bjo", "Бё"],
    ["Pjo", "Пё"],
    ["Vjo", "Вё"],
    ["Mjo", "Мё"],
    ["Fjo", "Фё"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }

  it("b’o → бё, one way only", () => {
    expect(translit("b’o", "latCyr")).toBe("бё");
  });
});

describe("j typed instead of ’ after ž, š, č, šč", () => {
  for (const [input, cyrillic, latin] of [
    ["Myžjo", "Мижё", "Myž’o"],
    ["Myžja", "Мижя", "Myž’a"],
    ["Myžju", "Мижю", "Myž’u"],
    ["poberežja", "побережя", "poberež’a"],
    ["posudžjovaňa", "посуджёваня", "posudž’ovaňa"],
    ["Ošjo", "Ошё", "Oš’o"],
    // single syllables, because there are no example words
    ["žjo", "жё", "ž’o"],
    ["Žjo", "Жё", "Ž’o"],
    ["šjo", "шё", "š’o"],
    ["Šjo", "Шё", "Š’o"],
    ["čjo", "чё", "č’o"],
    ["Čjo", "Чё", "Č’o"],
    ["ščjo", "щё", "šč’o"],
    ["Ščjo", "Щё", "Šč’o"],
  ]) {
    it(`${input} → ${cyrillic} → ${latin}`, () => {
      expect(translit(input, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
      expect(translit(latin, "latCyr")).toBe(cyrillic);
    });
    it(`${input.toUpperCase()} → ${cyrillic.toUpperCase()}`, () => {
      expect(translit(input.toUpperCase(), "latCyr")).toBe(
        cyrillic.toUpperCase(),
      );
    });
  }

  it("keeps йо after ch: Pchjongjang → Пхйонґянґ", () => {
    expect(translit("Pchjongjang", "latCyr")).toBe("Пхйонґянґ");
  });
});

describe("Older spelling with ъ after б", () => {
  for (const [cyrillic, latin] of [
    ["объїсти", "objisty"],
    ["Объїсти", "Objisty"],
    ["ОБЪЇСТИ", "OBJISTY"],
    ["объєкт", "objekt"],
    ["Объєкт", "Objekt"],
    ["ОБЪЄКТ", "OBJEKT"],
    // single syllables, because there are no example words
    ["бъя", "bja"],
    ["бъё", "bjo"],
    ["бъю", "bju"],
  ]) {
    it(`${cyrillic} → ${latin}, one way only`, () => {
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }
});

describe("ъ after t, l, c, s, r", () => {
  // single syllables, because not every pair has an example word
  for (const [latin, cyrillic] of [
    ["tja", "тъя"],
    ["tje", "тъє"],
    ["tji", "тъї"],
    ["tjo", "тъё"],
    ["tju", "тъю"],
    ["lja", "лъя"],
    ["lje", "лъє"],
    ["lji", "лъї"],
    ["ljo", "лъё"],
    ["lju", "лъю"],
    ["cja", "цъя"],
    ["cje", "цъє"],
    ["cji", "цъї"],
    ["cjo", "цъё"],
    ["cju", "цъю"],
    ["sja", "съя"],
    ["sje", "съє"],
    ["sji", "съї"],
    ["sjo", "съё"],
    ["sju", "съю"],
    ["rja", "ръя"],
    ["rje", "ръє"],
    ["rji", "ръї"],
    ["rjo", "ръё"],
    ["rju", "ръю"],
    ["Tja", "Тъя"],
    ["Lja", "Лъя"],
    ["Cja", "Цъя"],
    ["Sja", "Съя"],
    ["Rja", "Ръя"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }
});

describe("’e after c, s, r, z, ž", () => {
  // single syllables, because not every pair has an example word
  for (const [latin, cyrillic] of [
    ["c’e", "цє"],
    ["s’e", "сє"],
    ["r’e", "рє"],
    ["z’e", "зє"],
    ["ž’e", "жє"],
    ["dz’e", "дзє"],
    ["C’e", "Цє"],
    ["S’e", "Сє"],
    ["R’e", "Рє"],
    ["Z’e", "Зє"],
    ["Ž’e", "Жє"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }

  it("pes'e → песє with a non-typographic apostrophe", () => {
    expect(translit("pes'e", "latCyr")).toBe("песє");
  });
});

// made-up strings; the escapes show that the letter is Cyrillic, a Latin “Ë” looks the same
describe("Capital ’O outside of an uppercase word", () => {
  for (const [latin, cyrillic] of [
    ["Myž’O", "Миж\u0401"],
    ["k’Ok", "к\u0401к"],
  ]) {
    it(`${latin} ↔ ${cyrillic}`, () => {
      expect(translit(latin, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
  }

  it("’O → Ё at the beginning of a word", () => {
    expect(translit("’O", "latCyr")).toBe("\u0401");
    expect(translit("’Obo", "latCyr")).toBe("\u0401бо");
  });
});

describe("x in Latin words", () => {
  for (const [input, cyrillic, latin] of [
    ["text", "текст", "tekst"],
    ["Text text", "Текст текст", "Tekst tekst"],
    ["textovŷj", "текстовый", "tekstovŷj"],
    ["kontext", "контекст", "kontekst"],
    ["texťi", "текстї", "teksťi"],
    ["kontexťi", "контекстї", "konteksťi"],
    ["taxi", "таксі", "taksi"],
    ["Taxi", "Таксі", "Taksi"],
    ["taxacija", "таксація", "taksacija"],
    ["sintaxis", "сінтаксіс", "sintaksis"],
    ["luxus", "луксус", "luksus"],
    ["mixer", "міксер", "mikser"],
    ["Xantypa", "Ксантипа", "Ksantypa"],
  ]) {
    it(`${input} → ${cyrillic} → ${latin}`, () => {
      expect(translit(input, "latCyr")).toBe(cyrillic);
      expect(translit(cyrillic, "cyrLat")).toBe(latin);
    });
    it(`${input.toUpperCase()} → ${cyrillic.toUpperCase()}`, () => {
      expect(translit(input.toUpperCase(), "latCyr")).toBe(
        cyrillic.toUpperCase(),
      );
    });
  }

  // the other letters of a numeral are still converted, only “x” is left alone
  for (const [input, expected] of [
    ["3 x 4", "3 x 4"],
    ["4X", "4X"],
    ["12x3", "12x3"],
    ["XX. ", "XX. "],
    ["X", "X"],
    ["XIX", "XІX"],
  ]) {
    it(`keeps x in ${input}`, () => {
      expect(translit(input, "latCyr")).toBe(expected);
    });
  }

  it("keeps a Latin x typed in a Cyrillic word as х", () => {
    expect(translit("xижа", "latCyr")).toBe("хижа");
  });
});

describe("Unsupported direction", () => {
  it("throws instead of returning the text unchanged", () => {
    expect(() => translit("Korovkŷ", "latcyr")).toThrow(
      "Unsupported direction: latcyr",
    );
    expect(() => translit("Korovkŷ")).toThrow("Unsupported direction");
  });
});
