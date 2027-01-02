import { describe, expect, it } from "vitest";
import * as latCyr from "../src/lat_to_cyr.js";
import * as cyrLat from "../src/cyr_to_lat.js";

describe("(l→c, unit) Superlative transliteration:\n", () => {
  let testCase = {
    // lower case
    "najatraktivňišŷj": "найatraktivňišŷj",
    "najelegantňišŷj": "найelegantňišŷj",
    "najinteligentňišŷj": "найinteligentňišŷj",
    "najužasňišŷj": "найužasňišŷj",
    "najostr’išŷj": "найostr’išŷj",
    "najostr’iše": "найostr’iše",

    // Title Case
    "Najatraktivňišŷj": "Найatraktivňišŷj",
    "Najelegantňišŷj": "Найelegantňišŷj",
    "Najinteligentňišŷj": "Найinteligentňišŷj",
    "Najužasňišŷj": "Найužasňišŷj",
    "Najostr’išŷj": "Найostr’išŷj",
    "Najostr’iše": "Найostr’iše",

    // upper case
    "NAJATRAKTIVŇIŠŶJ": "НАЙATRAKTIVŇIŠŶJ",
    "NAJELEGANTŇIŠŶJ": "НАЙELEGANTŇIŠŶJ",
    "NAJINTELIGENTŇIŠŶJ": "НАЙINTELIGENTŇIŠŶJ",
    "NAJUŽASŇIŠŶJ": "НАЙUŽASŇIŠŶJ",
    "NAJOSTR’IŠŶJ": "НАЙOSTR’IŠŶJ",
    "NAJOSTR’IŠE": "НАЙOSTR’IŠE",

    // inflection
    "najobľubleňišŷj": "найobľubleňišŷj",
    "najobľubleňišoho": "найobľubleňišoho",
    "najobľubleňišomu": "найobľubleňišomu",
    "najobľubleňišim": "найobľubleňišim",
    "najobľubleňišŷm": "найobľubleňišŷm",
    "najobľubleňišŷ": "найobľubleňišŷ",
    "najobľubleňišŷch": "найobľubleňišŷch",
    "najobľubleňišŷma": "найobľubleňišŷma",
    "najobľubleňiša": "найobľubleňiša",
    "najobľubleňišoj": "найobľubleňišoj",
    "najobľubleňišij": "найobľubleňišij",
    "najobľubleňišu": "найobľubleňišu",
    "najobľubleňišov": "найobľubleňišov",
    "najobľubleňiše": "найobľubleňiše",

    "Najobľubleňišŷj": "Найobľubleňišŷj",
    "Najobľubleňišoho": "Найobľubleňišoho",
    "Najobľubleňišomu": "Найobľubleňišomu",
    "Najobľubleňišim": "Найobľubleňišim",
    "Najobľubleňišŷm": "Найobľubleňišŷm",
    "Najobľubleňišŷ": "Найobľubleňišŷ",
    "Najobľubleňišŷch": "Найobľubleňišŷch",
    "Najobľubleňišŷma": "Найobľubleňišŷma",
    "Najobľubleňiša": "Найobľubleňiša",
    "Najobľubleňišoj": "Найobľubleňišoj",
    "Najobľubleňišij": "Найobľubleňišij",
    "Najobľubleňišu": "Найobľubleňišu",
    "Najobľubleňišov": "Найobľubleňišov",
    "Najobľubleňiše": "Найobľubleňiše",

    "NAJOBĽUBLEŇIŠŶJ": "НАЙOBĽUBLEŇIŠŶJ",
    "NAJOBĽUBLEŇIŠOHO": "НАЙOBĽUBLEŇIŠOHO",
    "NAJOBĽUBLEŇIŠOMU": "НАЙOBĽUBLEŇIŠOMU",
    "NAJOBĽUBLEŇIŠIM": "НАЙOBĽUBLEŇIŠIM",
    "NAJOBĽUBLEŇIŠŶM": "НАЙOBĽUBLEŇIŠŶM",
    "NAJOBĽUBLEŇIŠŶ": "НАЙOBĽUBLEŇIŠŶ",
    "NAJOBĽUBLEŇIŠŶCH": "НАЙOBĽUBLEŇIŠŶCH",
    "NAJOBĽUBLEŇIŠŶMA": "НАЙOBĽUBLEŇIŠŶMA",
    "NAJOBĽUBLEŇIŠA": "НАЙOBĽUBLEŇIŠA",
    "NAJOBĽUBLEŇIŠOJ": "НАЙOBĽUBLEŇIŠOJ",
    "NAJOBĽUBLEŇIŠIJ": "НАЙOBĽUBLEŇIŠIJ",
    "NAJOBĽUBLEŇIŠU": "НАЙOBĽUBLEŇIŠU",
    "NAJOBĽUBLEŇIŠOV": "НАЙOBĽUBLEŇIŠOV",
    "NAJOBĽUBLEŇIŠE": "НАЙOBĽUBLEŇIŠE",

    // false positive
    "najidž": "najidž",
    "najveksyj": "najveksyj", // naj followed by a consonant
    "šnajatraktivňišŷj": "šnajatraktivňišŷj", // inside of a word, after an accented letter
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapSuperlative(key)).toBe(testCase[key]);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapSuperlative(testCase[key])).toBe(testCase[key]);
    });
  });
});

describe("(l→c, c→l, unit) consecutive soft vowels (ja, je, ji, jo, ju):\n", () => {
  let testCase = {
    "jajaj": "яяj",
    "jajajaj": "яяяj",
    "jajejaj": "яєяj",
    "jejej": "єєj",
    "jejejej": "єєєj",
    "jijij": "їїj",
    "jijijij": "їїїj",
    "jojoj": "ёёj",
    "jojojoj": "ёёёj",
    "jujuj": "ююj",
    "jujujuj": "юююj",

    "Jajaj": "Яяj",
    "Jajajaj": "Яяяj",
    "Jajejaj": "Яєяj",
    "Jejej": "Єєj",
    "Jejejej": "Єєєj",
    "Jijij": "Їїj",
    "Jijijij": "Їїїj",
    "Jojoj": "Ёёj",
    "Jojojoj": "Ёёёj",
    "Jujuj": "Ююj",
    "Jujujuj": "Юююj",

    // false positives for unit test
    "jaj": "jaj",
    "jej": "jej",
    "jij": "jij",
    "joj": "joj",
    "juj": "juj",
    "яй": "яй",
    "єй": "єй",
    "їй": "їй",
    "ёй": "ёй",
    "юй": "юй",

    // inside of a word, after an accented letter
    "čjaja": "čjaja",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapSoftVowelsSequence(key)).toBe(testCase[key]);
    });
    it(`Latin → Latin (no change): ${key}`, () => {
      expect(cyrLat.mapSoftVowelsSequence(key)).toBe(key);
    });
    it(`Cyrillic → Latin: ${testCase[key]}`, () => {
      expect(cyrLat.mapSoftVowelsSequence(testCase[key])).toBe(key);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapSoftVowelsSequence(testCase[key])).toBe(testCase[key]);
    });
  });
});

describe("(l→c, c→l, unit) Ja, je, ji, jo, ju at the beginning of the word:\n", () => {
  let testCase = {
    "jabčanka": "яbčanka",
    "jedenastka": "єdenastka",
    "jidnaňa": "їdnaňa",
    "jubilant": "юbilant",
    "ji": "ї",

    "Jabčanka": "Яbčanka",
    "Jedenastka": "Єdenastka",
    "Jidnaňa": "Їdnaňa",
    "Jubilant": "Юbilant",
    "Ji": "Ї",

    // false positives
    "jedenadc’atŷj": "єdenadc’atŷj",
    "každopadňi": "každopadňi",
    "zrivňovaty": "zrivňovaty",
    "čeľustnŷj": "čeľustnŷj",

    // inside of a word, after an accented letter
    "čja": "čja",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapSoftVowelAtWordStart(key)).toBe(testCase[key]);
    });
    it(`Latin → Latin (no change): ${key}`, () => {
      expect(cyrLat.mapSoftVowelAtWordStart(key)).toBe(key);
    });
    it(`Cyrillic → Latin: ${testCase[key]}`, () => {
      expect(cyrLat.mapSoftVowelAtWordStart(testCase[key])).toBe(key);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapSoftVowelAtWordStart(testCase[key])).toBe(testCase[key]);
    });
  });
});

describe("(l→c, unit) Consolidate letter group (ďď | ťť | ňň | ľľ) followed by aeiou:\n", () => {
  let testCase = {
    // matches
    "oďďilena": "oдďilena",
    "žyťťa": "žyтťa",
    "raňňij": "raнňij",
    "Os’iňňe": "Os’iнňe",
    "ľľuť": "лľuť",
    "ľľaty": "лľaty",

    "Ďďilena": "Дďilena",
    "Ťťa": "Тťa",
    "Ňňij": "Нňij",
    "Ňňe": "Нňe",
    "Ľľuť": "Лľuť",
    "Ľľaty": "Лľaty",

    // false positives, no accents on dtnl
    "oddŷchly": "oddŷchly",
    "piddaty": "piddaty",
    "nadderaty": "nadderaty",
    "naddobaty": "naddobaty",
    "naddunajskŷj": "naddunajskŷj",
    "Latta": "Latta",
    "alegretto": "alegretto",
    "motto": "motto",
    "Rotterdam": "Rotterdam",
    "neperestanno": "neperestanno",
    "každodennŷj": "každodennŷj",
    "Humenne": "Humenne",
    "bulla": "bulla",
    "Tallin": "Tallin",

    // false positive, mix of d-t-n-l
    "odťikaty": "odťikaty",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapDtnlDoubled(key)).toBe(testCase[key]);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapDtnlDoubled(testCase[key])).toBe(testCase[key]);
    });
  });
});

describe("(c→l, unit) Consolidate letter group (дд | тт | нн | лл) followed by яєїёю:\n", () => {
  let testCase = {
    // matches
    "оďдїлена": "оддїлена",
    "жиťтя": "життя",
    "раňнїй": "раннїй",
    "Осїňнє": "Осїннє",
    "Ľлють": "Ллють",
    "Ľляти": "Лляти",

    "Ďдїлена": "Ддїлена",
    "Ťтя": "Ття",
    "Ňнїй": "Ннїй",
    "Ňнє": "Ннє",

    // false positives, no accents on dtnl
    "оддыхли": "оддыхли",
    "піддати": "піддати",
    "наддерати": "наддерати",
    "наддобати": "наддобати",
    "наддунайскый": "наддунайскый",
    "Латта": "Латта",
    "алеґретто": "алеґретто",
    "мотто": "мотто",
    "Роттердам": "Роттердам",
    "неперестанно": "неперестанно",
    "каждоденный": "каждоденный",
    "Гуменне": "Гуменне",
    "булла": "булла",
    "Таллін": "Таллін",

    // false positive, mix of d-t-n-l
    "одтїкати": "одтїкати",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Cyrillic → Latin: ${testCase[key]}`, () => {
      expect(cyrLat.mapDtnlDoubled(testCase[key])).toBe(key);
    });
    it(`Latin → Latin (no change): ${key}`, () => {
      expect(cyrLat.mapDtnlDoubled(key)).toBe(key);
    });
  });
});

describe("(l→c, unit) Ja, je, ji, jo, ju after a vowel:\n", () => {
  let testCase = {
    "bajusatŷj": "baюsatŷj",
    "Bajerivc’i": "Baєrivc’i",
    "hajik": "haїk",
    "zajačaty": "zaяčaty",
    "lyšajovŷj": "lyšaёvŷj",

    "akceleracija": "akceleraciя",
    "akciji": "akciї",
    "funkcijov": "funkciёv",
    "archijerej": "archiєrej",
    "policiju": "policiю",

    "pryjata": "pryяta",
    "pryjimaňa": "pryїmaňa",
    "spryjemnenŷj": "spryєmnenŷj",
    "čornyjova": "čornyёva",
    "vyjuť": "vyюť",

    "glejovŷj": "gleёvŷj",
    "naklejity": "nakleїty",
    "nejeden": "neєden",
    "nejadrovŷj": "neяdrovŷj",
    "oklejuju": "okleюju",

    "ojalovity": "oяlovity",
    "pereprojektovaty": "pereproєktovaty",
    "pidhojity": "pidhoїty",
    "svoju": "svoю",
    "svojoj": "svoёj",

    "šŷje": "šŷє",
    "vŷjasnyť": "vŷяsnyť",
    "šŷju": "šŷю",
    "šŷji": "šŷї",
    "Kŷjovčan": "Kŷёvčan",

    "kuju": "kuю",
    "kulminuje": "kulminuє",
    "tuja": "tuя",
    "ujidaty": "uїdaty",

    "tvojoj": "tvoёj",
    "Bardejov": "Bardeёv",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapSoftVowelAfterHardVowel(key)).toBe(testCase[key]);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapSoftVowelAfterHardVowel(testCase[key])).toBe(
        testCase[key],
      );
    });
  });
});

describe("(l→c, unit) jo after ne-, de- and in Ňujor-:\n", () => {
  let testCase = {
    "nejotovanŷj": "neйotovanŷj",
    "Nejodovanŷj": "Neйodovanŷj",
    "NEJODOVANŶJ": "NEЙODOVANŶJ",
    "dejonizacija": "deйonizacija",
    "Ňujorčan": "Ňuйorčan",
    "ňujor’skŷj": "ňuйor’skŷj",
    "ne nejotovanŷj": "ne neйotovanŷj",

    // false positives
    "nejojkaty": "nejojkaty",
    "Bardejov": "Bardejov",
    "klejovŷj": "klejovŷj",
    "rajonizacija": "rajonizacija",
    "najomnyk": "najomnyk",
    "nejadrovŷj": "nejadrovŷj",
    "prejidženŷj": "prejidženŷj",
  };

  Object.keys(testCase).forEach((key) => {
    it(`${key} → ${testCase[key]}`, () => {
      expect(latCyr.mapJoAfterPrefix(key)).toBe(testCase[key]);
    });
  });
});

describe("(c→l, unit) Ja, je, ji, jo, ju after a vowel:\n", () => {
  let testCase = {
    // the vowels before ja, je, ji, jo, ju are Cyrillic

    "bаjusatŷj": "bаюsatŷj",
    "Bаjerivc’i": "Bаєrivc’i",
    "hаjik": "hаїk",
    "zаjačaty": "zаяčaty",
    "lyšаjovŷj": "lyšаёvŷj",

    "akceleracіja": "akceleracія",
    "akcіji": "akcії",
    "funkcіjov": "funkcіёv",
    "archіjerej": "archієrej",
    "policіju": "policію",

    "prиjata": "prияta",
    "prиjimaňa": "prиїmaňa",
    "sprиjemnenŷj": "sprиєmnenŷj",
    "čornиjova": "čornиёva",
    "vиjuť": "vиюť",

    "glеjovŷj": "glеёvŷj",
    "naklеjity": "naklеїty",
    "nеjedеn": "nеєdеn",
    "nеjadrovŷj": "nеяdrovŷj",
    "oklеjuju": "oklеюju",

    "оjalоvity": "ояlоvity",
    "pereprоjektоvaty": "pereprоєktоvaty",
    "pidhоjity": "pidhоїty",
    "svоju": "svою",
    "svоjoj": "svоёj",

    "šыje": "šыє",
    "vыjasnyť": "vыяsnyť",
    "šыju": "šыю",
    "šыji": "šыї",
    "Kыjovčan": "Kыёvčan",

    "kуju": "kую",
    "kulminуje": "kulminує",
    "tуja": "tуя",
    "уjidaty": "уїdaty",

    "tvоjoj": "tvоёj",
    "Bardеjov": "Bardеёv",

    "naďїjov": "naďїёv",

    // after a soft vowel
    "kolяjovŷj": "kolяёvŷj",
    "budєjovic’kŷj": "budєёvic’kŷj",
  };

  Object.keys(testCase).forEach((key) => {
    it(`Cyrillic → Latin: ${testCase[key]}`, () => {
      expect(cyrLat.mapSoftVowelAfterVowel(testCase[key])).toBe(key);
    });
    it(`Latin → Latin (no change): ${key}`, () => {
      expect(cyrLat.mapSoftVowelAfterVowel(key)).toBe(key);
    });
  });
});

describe("(l→c, unit) Standalone jo boundaries:\n", () => {
  for (const [input, expected] of [
    ["jo jo jo", "ё ё ё"],
    ["jo,Jo", "ё,Ё"],
    ["jo.", "ё."],
    ["jo", "ё"],
    ["jojo", "jojo"],
    ["joj", "joj"],
    ["jožk", "jožk"],
    ["čjo joč", "čjo joč"],
    ["a jo a", "a ё a"],
  ]) {
    it(`maps only complete standalone words in ${input}`, () => {
      expect(latCyr.mapSingleJo(input)).toBe(expected);
    });
  }
});

describe("(l→c, unit) Words that begin with joj, jov:\n", () => {
  const testCase = {
    "joj": "ёй",
    "jojkaňa": "ёйkaňa",
    "jov": "ёв",
    "jovha": "ёвha",
    "Jojk": "Ёйk",
    "Jovsag": "Ёвsag",
    "o-jo-joj": "o-jo-ёй",

    // false positives
    "jo": "jo",
    "jogurt": "jogurt",
    "svojoj": "svojoj", // joj inside of a word
    "Bardejov": "Bardejov",
    "čjovha": "čjovha", // inside of a word, after an accented letter
  };

  Object.keys(testCase).forEach((key) => {
    it(`Latin → Cyrillic: ${key}`, () => {
      expect(latCyr.mapJojJovBeginningWord(key)).toBe(testCase[key]);
    });
    it(`Cyrillic → Cyrillic (no change): ${testCase[key]}`, () => {
      expect(latCyr.mapJojJovBeginningWord(testCase[key])).toBe(testCase[key]);
    });
  });
});
