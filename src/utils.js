import { chars, mapping } from "./constants.js";

/** 
  Normalize apostrophes to the (8217) where they are part of a word: after c, s, r, z, ž (before any letter or at the end of the word) and before “o” at the beginning of the word

  Inputs
  '  (39)     dumb single quote
  ‘  (8216)   left single quotation mark
  ’  (8217)   right single quotation mark
  ʼ  (700)    modifier letter apostrophe; https://en.wikipedia.org/wiki/Modifier_letter_apostrophe [1]
  ‛  (8219)   single high-reversed-9 quotation mark
  ´  (180)    acute accent
  `  (96)     grave accent
  ′  (8242)   prime

  Output
  ’  (8217)		right single quotation mark
  (In theory, the output should be (700), however (700) is often not included in fonts, so the 8217 is a viable alternative)

  Examples
  kur'atko → kur’atko
  štos'ka → štos’ka
  jes' → jes’

  Counterexamples
  d'a (d, t, n, l are softened with a caron: ďa)

  Trade-off
  A closing quote after c, s, r, z, ž looks the same as an apostrophe, so it is changed as well: 'text s' → 'text s’

  @param {string} string - The input string containing text with various apostrophe forms.
  @returns {string} - The string with normalized apostrophes.
*/
export function normalizeApostrophes(string) {
  const accentChars = "'’ʼ‘‛´`′";

  // match accents after hard consonants
  string = string.replace(
    // prettier-ignore
    new RegExp(
      `([csrzž])` +
      `([${accentChars}])` +
      `(?![\\d_])`,
      "gi"
    ),
    "$1’",
  );

  // match starting accents
  string = string.replace(
    // prettier-ignore
    new RegExp(
      `(\\B)` +
      `([${accentChars}])` +
      `([o])`,
      "gi"
    ),
    "$1’$3",
  );

  return string;
}

/**
  Normalize stray homoglyphs on a per-word basis

  Each word is unified to the script that most of its letters belong to, in both directions. The direction only decides a tie: the word is then taken as written in the source script (Latin for "latCyr", Cyrillic for "cyrLat").

  Exception
  A Latin “ë” becomes a Cyrillic “ё” in a Cyrillic word, but not the other way round, see mapping.homoglyphsToCyrillic. Standing alone it is always the Cyrillic word “ё”, because it cannot be a Latin one.

  Counterexamples
  Citroën (a foreign word in Latin keeps its “ë”)

  @param {string} text - latin, cyrillic or mixed text
  @param {string} direction - latCyr | cyrLat
  @returns {string} - text with per-word homoglyph fixes
*/
export function normalizeHomoglyphs(text, direction) {
  const LETTER_REGEX = new RegExp(`[${chars.lowerCase}]+`, "giu");
  const LATIN_REGEX = new RegExp(`[${chars.latinLowerCase}]`, "giu");
  const CYRILLIC_REGEX = new RegExp(`[${chars.cyrillicLowerCase}]`, "giu");

  return text.replace(LETTER_REGEX, (word) => {
    if (word in mapping.homoglyphsToCyrillic) {
      return mapping.homoglyphsToCyrillic[word];
    }

    const latCount = (word.match(LATIN_REGEX) || []).length;
    const cyrCount = (word.match(CYRILLIC_REGEX) || []).length;
    let transformDirection;

    if (direction === "latCyr") {
      transformDirection = cyrCount <= latCount ? "cyrLat" : "latCyr";
    } else if (direction === "cyrLat") {
      transformDirection = cyrCount >= latCount ? "latCyr" : "cyrLat";
    }

    if (transformDirection === "latCyr") {
      word = applyTranslitRule(word, mapping.homoglyphsToCyrillic, "latCyr");
    }

    return applyTranslitRule(word, mapping.homoglyphs, transformDirection);
  });
}

/**
 * Applies a transliteration mapping rule to a string, replacing patterns
 * based on the specified direction (Cyrillic to Latin or Latin to Cyrillic).
 *
 * @param {string} string - The input string to be transliterated.
 * @param {Object} mappingRule - An object containing the transliteration rules.
 * @param {string} direction - The direction of transliteration.
 * Use "cyrLat" for Cyrillic to Latin, and "latCyr" for Latin to Cyrillic.
 *
 * @returns {string} - The transliterated string with applied rules.
 */
export function applyTranslitRule(string, mappingRule, direction) {
  if (direction === "cyrLat") {
    for (const rule in mappingRule) {
      let re = new RegExp(mappingRule[rule], "g");
      string = string.replace(re, rule);
    }
  } else if (direction === "latCyr") {
    for (const rule in mappingRule) {
      let re = new RegExp(rule, "g");
      string = string.replace(re, mappingRule[rule]);
    }
  }
  return string;
}
