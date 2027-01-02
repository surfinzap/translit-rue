import { vowelsLowerCase, chars, mapping } from "./constants.js";
import { applyTranslitRule, normalizeApostrophes } from "./utils.js";

/**  
  Consolidate letter group (ďď | ťť | ňň | ľľ) followed by aeiou

  Naive transliteration would be to transliterate:
  first “ď” → дь
  and the rest “ďa” → дя 

  However, the correct transliteration is to omit the soft character:
  ďďa → ддя

  Examples
  oďďilena → оддїлена
  žyťťa → життя
  raňňij → раннїй
  ľľaty → лляти

  Counterexamples (unaccented dd, tt, nn, ll)
  naddunajskŷj → наддунайскый
  motto → мотто
  Humenne → Гуменне
  Tallin → Таллін

  Counterexamples (combination of letters, e.g d–t)
  odťikaty → одтїкати

  @param {string} string - input text for mapping
  @returns {string} - where the first (ď|ť|ň|ľ) of the group is transliterated to its cyrillic equivalent, omitting the soft character “ь”
*/
export function mapDtnlDoubled(string) {
  // prettier-ignore
  const re = new RegExp(
    `(?<dtnl>[ďťňľ])` +
    `(\\k<dtnl>)` +
    `([aeiou])`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2, $3) {
    return applyTranslitRule($1, mapping.dtnlDoubled, "latCyr") + $2 + $3;
  });
}

/**
  Transliterate words that begin with "naj|Naj|NAJ" followed by a vowel to "най|Най|НАЙ"

  Standard transliteration for "ja", "je", "ji", "jo", "ju" is:
  ja → я
  je → є
  ji → ї
  jo → ё
  ju → ю
  
  However, when "j" + "vowel" is in place where you could hyphenate a word, then you transliterate "j" + "vowel" to "й" + "vowel" and vice versa.

  Examples
  "najatraktivňišŷj" → "найатрактівнїшый"
  "najostr’išŷj" → "найострїшый"

  Counterexamples
  "najidž" → "наїдж" (no superlative suffix)

  Algorithm
  match all words that begin with naj, continue with a vowel and contain one of the superlative suffixes later in the word

  @param {string} string - input text for mapping
  @returns {string} - where all words that begin with "naj|Naj|NAJ" followed by a vowel will be transliterated to "най|Най|НАЙ"
*/
export function mapSuperlative(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `(naj)` +
    `([${vowelsLowerCase.latin}])` +
    `([${chars.lowerCase}’]+?)` +
    `(šŷj|šoho|šomu|šim|šŷm|šŷ|šŷch|šŷma|ša|šoj|šij|šu|šov|še)`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2, $3, $4, $5) {
    return (
      $1 + applyTranslitRule($2, mapping.singleChars, "latCyr") + $3 + $4 + $5
    );
  });
}

/**
  Transliterate consecutive soft vowels (ja, je, ji, jo, ju) from latin to cyrillic

  Transliteration rules:
  jajaj ↔ яяй
  jejej ↔ єєй
  jijij ↔ їїй
  jojoj ↔ ёёй
  jojojoj ↔ ёёёй
  jujuj ↔ ююй

  Counterexamples
  singles, e.g. joj

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped ja, je, ji, jo, ju
*/
export function mapSoftVowelsSequence(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `((jo|ja|je|ji|ju){2,})`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "latCyr");
  });
}

/**
  Transliterate ja, je, ji, ju at the beginning of the word

  Transliteration rules:
  ja → я
  je → є
  ji → ї
  ju → ю

  Exception
  The majority of words that begin with “jo” are spelled with “йо”, so “jo” is not mapped here. The words spelled with “ё” are handled in:
  - mapSoftVowelsSequence
  - mapJojJovBeginningWord
  - mapSingleJo
  - mapping.johoJomu

  Examples
  jabčanka → ябчанка
  jedenastka → єденастка
  jidnaňa → їднаня
  jubilant → юбілант

  Counterexamples
  jogurt → йоґурт (jo, see Exception)
  hajik → гаїк (inside of a word, see mapSoftVowelAfterHardVowel)

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped ja, je, ji, ju
*/
export function mapSoftVowelAtWordStart(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `(j)` +
    `([aeiuyŷ])`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2, $3) {
    return $1 + applyTranslitRule($2 + $3, mapping.softVowels, "latCyr");
  });
}

/**
  Transliterate the “j” of “jo” to “й” after ne-, de- and in Ňujor-

  A word that begins with “йо” keeps it when something is put in front of it: йотованый → нейотованый, йонізація → дейонізація, Йорк → Нюйорчан.

  Examples
  nejotovanŷj → нейотованый
  dejonizacija → дейонізація
  Ňujorčan → Нюйорчан

  Counterexamples
  nejojkaty → неёйкати (joj, jov, jom, joho begin with “ё” also without the prefix)
  Bardejov → Бардеёв (“de” is not at the beginning of the word)
  najomnyk → наёмник (other prefixes are left out, native words have “ё” after them)
  prejidženŷj → преїдженый (only “jo” is affected)

  Context
  Runs before mapSoftVowelAfterHardVowel, which converts every remaining “jo” after a vowel to “ё”.

  @param {string} string - latin text for mapping
  @returns {string} - text where the “j” of these words is “й”
*/
export function mapJoAfterPrefix(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `(ne|de|ňu(?=jor))` +
    `(j)` +
    `(?=o)` +
    `(?!oj|ov|om|oho)`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2, $3) {
    return $1 + $2 + applyTranslitRule($3, mapping.singleChars, "latCyr");
  });
}

/** 
  Transliterate ja, je, ji, jo, ju after a vowel (a, e, i, o, u, y, ŷ)

  Examples
  bajusatŷj	↔ баюсатый
  akciji ↔ акції
  čornyjova ↔ чорниёва
  oklejuju ↔ оклеюю
  svojoj ↔ своёй
  šŷje ↔ шыє
  ujidaty ↔ уїдати

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped ja, je, ji, jo, ju
*/
export function mapSoftVowelAfterHardVowel(string) {
  // prettier-ignore
  const re = new RegExp(
    `([${vowelsLowerCase.latin}])` +
    `(ja|je|ji|jo|ju)`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "latCyr");
  });
}

/**
  Transliterate words that begin with joj-, jov- from latin to cyrillic

  Transliteration rules:
  joj → ёй
  jov → ёв

  Examples
  jojkaňa → ёйканя
  Jovha → Ёвга

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped joj-, jov-
*/
export function mapJojJovBeginningWord(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `(joj|jov)`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.jojJov, "latCyr");
  });
}

/**
  Transliterate single word “jo”

  Transliteration rules:
  jo → ё
  Jo → Ё 

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped jo 
*/
export function mapSingleJo(string) {
  // prettier-ignore
  const re = new RegExp(
    `(^|[^${chars.all}])` +
    `(jo)` +
    `(?=[^${chars.all}]|$)`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "latCyr");
  });
}

/**
 * Processes a string by applying a series of transliteration rules to convert Latin text to Cyrillic.
 *
 * @param {string} string - The input string in Latin script.
 * @returns {string} - The processed string in Cyrillic script.
 */
export function applyTransformations(string) {
  const transformations = [
    normalizeApostrophes,
    mapSuperlative,
    mapSoftVowelsSequence,
    mapJojJovBeginningWord,
    mapSingleJo,
    mapSoftVowelAtWordStart,
    mapJoAfterPrefix,
    mapSoftVowelAfterHardVowel,
    mapDtnlDoubled,
  ];

  const mappingRules = [
    mapping.exceptionsCapitalized,
    mapping.exceptions,
    mapping.dtnlVowel,
    mapping.johoJomu,
    mapping.joAfterSibilants,
    mapping.hardConsonants,
    mapping.dtnlAtWordEnd,
    mapping.digraphs,
    mapping.singleChars,
  ];

  string = transformations.reduce(
    (result, transform) => transform(result),
    string,
  );

  string = mappingRules.reduce(
    (result, mappingRule) => applyTranslitRule(result, mappingRule, "latCyr"),
    string,
  );

  return string;
}
