import { chars } from "./constants.js";
import * as latCyr from "./lat_to_cyr.js";
import * as cyrLat from "./cyr_to_lat.js";

const UPPER = `[${chars.upperCase}]`;
const LOWER = `[${chars.lowerCase}]`;

const wordRegex = new RegExp(`[${chars.all}’]+`, "g");
const upperCaseLetterRegex = new RegExp(UPPER, "g");
const lowerCaseLetterRegex = new RegExp(LOWER);

// words separated by exactly one of these characters share their uppercase context
const connectorRegex = /^[-–—\s]$/;

// two or more uppercase letters inside of a mixed-case word, e.g. “JAČ” in “JAČko”; the last uppercase letter before a lowercase one belongs to the lowercase part, because it may start a title case pair (Ch → Х, Ja → Я) that the regular transliteration converts afterwards
// prettier-ignore
const upperCaseSegmentRegex = new RegExp(
  `${UPPER}’?${UPPER}` +
  `[${chars.upperCase}’]*` +
  `(?!${LOWER})`,
  "g"
);

/**
  Split a string into words and describe their case

  @param {string} string - text to split
  @returns {{text: string, start: number, end: number, upperCaseCount: number, isUpperCase: boolean}[]}
*/
function findWords(string) {
  return Array.from(string.matchAll(wordRegex), ({ 0: text, index }) => {
    const upperCaseCount = (text.match(upperCaseLetterRegex) || []).length;

    return {
      text,
      start: index,
      end: index + text.length,
      upperCaseCount,
      isUpperCase: upperCaseCount > 0 && !lowerCaseLetterRegex.test(text),
    };
  });
}

/**
  Group neighbouring uppercase words into runs; any other word is a group of its own

  @param {string} string - text the words come from
  @param {ReturnType<typeof findWords>} words
  @returns {ReturnType<typeof findWords>[]}
*/
function groupUpperCaseRuns(string, words) {
  const groups = [];
  let previous;

  for (const word of words) {
    const continuesRun =
      previous?.isUpperCase &&
      word.isUpperCase &&
      connectorRegex.test(string.slice(previous.end, word.start));

    if (continuesRun) {
      groups.at(-1).push(word);
    } else {
      groups.push([word]);
    }
    previous = word;
  }

  return groups;
}

/**
  Identify UPPERCASE words and transliterate them in the given direction

  A single capital letter is ambiguous: “Ё” is both “Jo” and “JO”. It is considered uppercase only if its run of neighbouring uppercase words contains a word with 2 or more letters. Otherwise it is left for the regular (title case) transliteration.

  Examples
  Ё БРАНЁ → JO BRAŇO
  БРАНЁ Ё Ё → BRAŇO JO JO

  Counterexamples (no uppercase context)
  Ё → Jo
  Ё Ё дома → Jo Jo doma

  @param {string} string - text for mapping
  @param {string} direction - latCyr | cyrLat
  @returns {string} - transliterated upper case text
*/
export function processUpperCase(string, direction) {
  const { applyTransformations } = direction === "latCyr" ? latCyr : cyrLat;
  const transliterate = (text) =>
    applyTransformations(text.toLowerCase()).toUpperCase();

  let result = "";
  let position = 0;

  for (const group of groupUpperCaseRuns(string, findWords(string))) {
    const hasUpperCaseContext = group.some(
      (word) => word.isUpperCase && word.upperCaseCount > 1,
    );

    for (const { text, start, end } of group) {
      result += string.slice(position, start);
      result += hasUpperCaseContext
        ? transliterate(text)
        : text.replace(upperCaseSegmentRegex, transliterate);
      position = end;
    }
  }

  return result + string.slice(position);
}
