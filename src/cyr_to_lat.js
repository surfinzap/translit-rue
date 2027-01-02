import { vowelsLowerCase, chars, mapping } from "./constants.js";
import { applyTranslitRule } from "./utils.js";

/**  
  Consolidate letter group (дд | тт | нн | лл) followed by яєїёю

  Naive transliteration would be to transliterate:
  first “д” → d
  and the rest “дя” → ďa

  However, the correct transliteration is to double the accents on consonants:
  ддя → ďďa

  Examples
  оддїлена → oďďilena
  життя → žyťťa
  раннїй → raňňij
  лляти → ľľaty

  Counterexamples (дд, тт, нн, лл not followed by яєїёю)
  наддунайскый → naddunajskŷj
  мотто → motto
  Гуменне → Humenne
  Таллін → Tallin

  Counterexamples (combination of letters, e.g. д–т)
  одтїкати → odťikaty

  @param {string} string - input text for mapping
  @returns {string} - where the first (д| т | н | л) of the group is transliterated to its latin accented equivalent
*/
export function mapDtnlDoubled(string) {
  // prettier-ignore
  const re = new RegExp(
    `(?<dtnl>[дтнл])` +
    `(\\k<dtnl>)` +
    `([яєїёю])`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2, $3) {
    return applyTranslitRule($1, mapping.dtnlDoubled, "cyrLat") + $2 + $3;
  });
}

/**
  Transliterate consecutive soft vowels (я, є, ї, ё, ю) from cyrillic to latin

  Transliteration rules:
  jajaj ↔ яяй
  jejej ↔ єєй
  jijij ↔ їїй
  jojoj ↔ ёёй
  jojojoj ↔ ёёёй
  jujuj ↔ ююй

  Counterexamples
  singles, e.g. ёй

  @param {string} string - cyrillic text for mapping
  @returns {string} - latin text with mapped я, є, ї, ё, ю
*/
export function mapSoftVowelsSequence(string) {
  // prettier-ignore
  const re = new RegExp(
    `([^${chars.all}]|^)` +
    `(([${vowelsLowerCase.cyrillicSoft}]){2,})`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "cyrLat");
  });
}

/**
  Transliterate я, є, ї, ё, ю at the beginning of the word

  Transliteration rules:
  ja ↔ я
  je ↔ є
  ji ↔ ї
  jo ↔ ё
  ju ↔ ю

  Examples
  jabčanka ↔ ябчанка
  jedenastka ↔ єденастка
  jidnaňa ↔ їднаня
  joho ↔ ёго
  o-jo-joj ↔ о-ё-ёй
  jubilant ↔ юбілант

  Counterexamples (after a consonant)
  jedenadc’atŷj ↔ єденадцятый (я in the middle)
  každopadňi ↔ каждопаднї
  zrivňovaty ↔ зрівнёвати
  čeľustnŷj ↔ челюстный

  @param {string} string - cyrillic text for mapping
  @returns {string} - latin text with mapped я, є, ї, ё, ю
*/
export function mapSoftVowelAtWordStart(string) {
  // prettier-ignore
  const re = new RegExp(
    `([^${chars.all}]|^)` +
    `([${vowelsLowerCase.cyrillicSoft}])`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "cyrLat");
  });
}

/**
  Transliterate я, є, ї, ё, ю after a vowel, hard (а, е, і, о, у, и, ы, ї) or soft (я, є, ї, ё, ю)

  Examples
  bajusatŷj	↔ баюсатый
  akciji ↔ акції
  čornyjova ↔ чорниёва
  koľajovŷj ↔ коляёвый
  oklejuju ↔ оклеюю
  svojoj ↔ своёй
  šŷje ↔ шыє
  ujidaty ↔ уїдати

  @param {string} string - cyrillic text for mapping
  @returns {string} - latin text with mapped я, є, ї, ё, ю
*/
export function mapSoftVowelAfterVowel(string) {
  // prettier-ignore
  const re = new RegExp(
    `([${vowelsLowerCase.cyrillicHard}${vowelsLowerCase.cyrillicSoft}])` +
    `([${vowelsLowerCase.cyrillicSoft}])`,
    "gi"
  );

  return string.replace(re, function ($0, $1, $2) {
    return $1 + applyTranslitRule($2, mapping.softVowels, "cyrLat");
  });
}

/**
 * Processes a string by applying a series of transliteration rules to convert Cyrillic text to Latin.
 *
 * @param {string} string - The input string in Cyrillic script.
 * @returns {string} - The processed string in Latin script.
 */
export function applyTransformations(string) {
  const transformations = [
    mapSoftVowelsSequence,
    mapSoftVowelAtWordStart,
    mapSoftVowelAfterVowel,
    mapDtnlDoubled,
  ];

  const mappingRules = [
    mapping.exceptionsCapitalized,
    mapping.exceptions,
    mapping.dtnlVowel,
    mapping.hardSignAfterB,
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
    (result, mappingRule) => applyTranslitRule(result, mappingRule, "cyrLat"),
    string,
  );

  return string;
}
