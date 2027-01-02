/* Constants 

   hard vowels = нейотованы гласны
   soft vowels = йотованы гласны
*/

export const vowelsLowerCase = {
  latin: "aeiouyŷ",
  cyrillicHard: "аеіоуиыї",
  cyrillicSoft: "яєїёю",
};

const latinLowerCase = "a-záäčďéěëíĺľňóôöőŕřšťúüűůýŷž";
const cyrillicLowerCase = "абвгґдезіийклмнопрстуфъыьцчжшїщёєюях";
const lowerCaseChars = latinLowerCase + cyrillicLowerCase;
const upperCaseChars = lowerCaseChars.toUpperCase();
const allChars = lowerCaseChars + upperCaseChars;

export const chars = {
  latinLowerCase: latinLowerCase,
  cyrillicLowerCase: cyrillicLowerCase,
  lowerCase: lowerCaseChars,
  upperCase: upperCaseChars,
  all: allChars,
};

// words with irregular spelling, lower case only; none are known at the moment
const exceptions = {};

const exceptionsCapitalized = {};

for (const [key, value] of Object.entries(exceptions)) {
  const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
  const capitalizedValue = value.charAt(0).toUpperCase() + value.slice(1);
  exceptionsCapitalized[capitalizedKey] = capitalizedValue;
}

/*
  Mapping between latin and cyrillic characters

  Coding
  key: latin
  value: cyrillic
*/
export const mapping = {
  "homoglyphs": {
    // Homoglyph, a letter with a similar shape, but belonging to a different alphabet and having a different Unicode code point
    "A": "А",
    "a": "а",
    "B": "В",
    "C": "С",
    "c": "с",
    "E": "Е",
    "e": "е",
    "H": "Н",
    "I": "І",
    "i": "і",
    "K": "К",
    "M": "М",
    "O": "О",
    "o": "о",
    "P": "Р",
    "p": "р",
    "T": "Т",
    "X": "Х",
    "x": "х",
    "Y": "У",
    "y": "у",
  },
  "homoglyphsToCyrillic": {
    // One way only: the Rusyn Latin alphabet has no “ë”, so a Cyrillic “ё” in a Latin word must not become one
    "Ë": "Ё",
    "ë": "ё",
  },
  "singleChars": {
    "a": "а",
    "b": "б",
    "v": "в",
    "h": "г",
    "g": "ґ",
    "d": "д",
    "e": "е",
    "z": "з",
    "i": "і",
    "y": "и",
    "j": "й",
    "k": "к",
    "l": "л",
    "m": "м",
    "n": "н",
    "o": "о",
    "p": "п",
    "r": "р",
    "s": "с",
    "t": "т",
    "u": "у",
    "f": "ф",
    "ŷ": "ы",
    "c": "ц",
    "č": "ч",
    "ž": "ж",
    "š": "ш",
    "A": "А",
    "B": "Б",
    "V": "В",
    "H": "Г",
    "G": "Ґ",
    "D": "Д",
    "E": "Е",
    "Z": "З",
    "I": "І",
    "Y": "И",
    "J": "Й",
    "K": "К",
    "L": "Л",
    "M": "М",
    "N": "Н",
    "O": "О",
    "P": "П",
    "R": "Р",
    "S": "С",
    "T": "Т",
    "U": "У",
    "F": "Ф",
    "Ŷ": "Ы",
    "C": "Ц",
    "Č": "Ч",
    "Ž": "Ж",
    "Š": "Ш",
  },
  "digraphs": {
    "ja": "я",
    "Ja": "Я",
    "ju": "ю",
    "Ju": "Ю",
    "je": "є",
    "Je": "Є",
    "’o": "ё",
    "’O": "Ё",
    "ji": "ї",
    "Ji": "Ї",
    "ch": "х",
    "Ch": "Х",
    "šč": "щ",
    "Šč": "Щ",
    "c’": "ць",
    "C’": "Ць",
    "s’": "сь",
    "S’": "Сь",
    "r’": "рь",
    "R’": "Рь",
    "z’": "зь",
    "Z’": "Зь",
    "ž’": "жь",
    "Ž’": "Жь",
  },
  "hardConsonants": {
    // c’, s’, r’, z’, ž’ + a, e, i, o, u
    // keep these characters together, do not optimize by removing first letters
    "c’a": "ця",
    "C’a": "Ця",
    "c’e": "цє",
    "C’e": "Цє",
    "c’i": "цї",
    "C’i": "Цї",
    "c’o": "цё",
    "C’o": "Цё",
    "c’u": "цю",
    "C’u": "Цю",
    "s’a": "ся",
    "S’a": "Ся",
    "s’e": "сє",
    "S’e": "Сє",
    "s’i": "сї",
    "S’i": "Сї",
    "s’o": "сё",
    "S’o": "Сё",
    "s’u": "сю",
    "S’u": "Сю",
    "r’a": "ря",
    "R’a": "Ря",
    "r’e": "рє",
    "R’e": "Рє",
    "r’i": "рї",
    "R’i": "Рї",
    "r’o": "рё",
    "R’o": "Рё",
    "r’u": "рю",
    "R’u": "Рю",
    "z’a": "зя",
    "Z’a": "Зя",
    "z’e": "зє",
    "Z’e": "Зє",
    "z’i": "зї",
    "Z’i": "Зї",
    "z’o": "зё",
    "Z’o": "Зё",
    "z’u": "зю",
    "Z’u": "Зю",
    "ž’a": "жя",
    "Ž’a": "Жя",
    "ž’e": "жє",
    "Ž’e": "Жє",
    "ž’i": "жї",
    "Ž’i": "Жї",
    "ž’o": "жё",
    "Ž’o": "Жё",
    "ž’u": "жю",
    "Ž’u": "Жю",

    "zja": "зъя",
    "Zja": "Зъя",
    "zje": "зъє",
    "Zje": "Зъє",
    "zji": "зъї",
    "Zji": "Зъї",
    "zjo": "зъё",
    "Zjo": "Зъё",
    "zju": "зъю",
    "Zju": "Зъю",

    // ď, ť, ň, ľ, c’, s’, r’, z’ + jo: “ь” separates the consonant from “ё”
    // “ьє”, “ья”, “ьї”, “ью” need no entry, their letters convert one by one; “jo” alone would become “йо”
    "ďjo": "дьё",
    "Ďjo": "Дьё",
    "ťjo": "тьё",
    "Ťjo": "Тьё",
    "ňjo": "ньё",
    "Ňjo": "Ньё",
    "ľjo": "льё",
    "Ľjo": "Льё",
    "c’jo": "цьё",
    "C’jo": "Цьё",
    "s’jo": "сьё",
    "S’jo": "Сьё",
    "r’jo": "рьё",
    "R’jo": "Рьё",
    "z’jo": "зьё",
    "Z’jo": "Зьё",

    // b, p, v, m, f + jo
    // they have no soft form in Latin, so “ё” after them is “jo” and not “’o”
    // other consonants are left out on purpose: “йо” stays in Pchjongjang → Пхйонґянґ; for ž, š, č see joAfterSibilants
    "bjo": "бё",
    "Bjo": "Бё",
    "pjo": "пё",
    "Pjo": "Пё",
    "vjo": "вё",
    "Vjo": "Вё",
    "mjo": "мё",
    "Mjo": "Мё",
    "fjo": "фё",
    "Fjo": "Фё",

    // d + ja, je, ji, jo, ju
    "dja": "дъя",
    "dje": "дъє",
    "dji": "дъї",
    "djo": "дъё",
    "dju": "дъю",
    "Dja": "Дъя",
    "Dje": "Дъє",
    "Dji": "Дъї",
    "Djo": "Дъё",
    "Dju": "Дъю",

    // n + ja, je, ji, jo, ju
    "nja": "нъя",
    "nje": "нъє",
    "nji": "нъї",
    "njo": "нъё",
    "nju": "нъю",
    "Nja": "Нъя",
    "Nje": "Нъє",
    "Nji": "Нъї",
    "Njo": "Нъё",
    "Nju": "Нъю",

    // t, l, c, s, r: softness after them is written with a caron or “’”, so a plain “j” before a vowel means “ъ”
    // only s and r have example words (disjunkcija, interjekcija)
    // t + ja, je, ji, jo, ju
    "tja": "тъя",
    "tje": "тъє",
    "tji": "тъї",
    "tjo": "тъё",
    "tju": "тъю",
    "Tja": "Тъя",
    "Tje": "Тъє",
    "Tji": "Тъї",
    "Tjo": "Тъё",
    "Tju": "Тъю",

    // l + ja, je, ji, jo, ju
    "lja": "лъя",
    "lje": "лъє",
    "lji": "лъї",
    "ljo": "лъё",
    "lju": "лъю",
    "Lja": "Лъя",
    "Lje": "Лъє",
    "Lji": "Лъї",
    "Ljo": "Лъё",
    "Lju": "Лъю",

    // c + ja, je, ji, jo, ju
    "cja": "цъя",
    "cje": "цъє",
    "cji": "цъї",
    "cjo": "цъё",
    "cju": "цъю",
    "Cja": "Цъя",
    "Cje": "Цъє",
    "Cji": "Цъї",
    "Cjo": "Цъё",
    "Cju": "Цъю",

    // s + ja, je, ji, jo, ju
    "sja": "съя",
    "sje": "съє",
    "sji": "съї",
    "sjo": "съё",
    "sju": "съю",
    "Sja": "Съя",
    "Sje": "Съє",
    "Sji": "Съї",
    "Sjo": "Съё",
    "Sju": "Съю",

    // r + ja, je, ji, jo, ju
    "rja": "ръя",
    "rje": "ръє",
    "rji": "ръї",
    "rjo": "ръё",
    "rju": "ръю",
    "Rja": "Ръя",
    "Rje": "Ръє",
    "Rji": "Ръї",
    "Rjo": "Ръё",
    "Rju": "Ръю",
  },
  "hardSignAfterB": {
    // Cyrillic → Latin only: “ъ” is not written after “б” (objisty → обїсти), but the older spelling “объїсти” is still read
    "bja": "бъя",
    "bje": "бъє",
    "bji": "бъї",
    "bjo": "бъё",
    "bju": "бъю",
  },
  "joAfterSibilants": {
    // Latin → Cyrillic only: “ё” after “ж”, “ш”, “ч”, “щ” is written “’o” (Myž’o → Мижё), but “jo” is still read
    // “ja”, “je”, “ji”, “ju” need no entry, their letters convert one by one; “jo” alone would become “йо”
    // “šč” goes before “č”, which is its part
    "ščjo": "щё",
    "Ščjo": "Щё",
    "žjo": "жё",
    "Žjo": "Жё",
    "šjo": "шё",
    "Šjo": "Шё",
    "čjo": "чё",
    "Čjo": "Чё",
  },
  "softVowels": {
    "ja": "я",
    "je": "є",
    "ji": "ї",
    "jo": "ё",
    "ju": "ю",
    "Ja": "Я",
    "Je": "Є",
    "Ji": "Ї",
    "Jo": "Ё",
    "Ju": "Ю",
  },
  "dtnlVowel": {
    // da ta na la
    "ďa": "дя",
    "Ďa": "Дя",
    "ťa": "тя",
    "Ťa": "Тя",
    "ňa": "ня",
    "Ňa": "Ня",
    "ľa": "ля",
    "Ľa": "Ля",

    // de te ne le
    "ďe": "дє",
    "Ďe": "Дє",
    "ťe": "тє",
    "Ťe": "Тє",
    "ňe": "нє",
    "Ňe": "Нє",
    "ľe": "лє",
    "Ľe": "Лє",

    // di ti ni li
    "ďi": "дї",
    "Ďi": "Дї",
    "ťi": "тї",
    "Ťi": "Тї",
    "ňi": "нї",
    "Ňi": "Нї",
    "ľi": "лї",
    "Ľi": "Лї",

    // do to no lo
    "ďo": "дё",
    "Ďo": "Дё",
    "ťo": "тё",
    "Ťo": "Тё",
    "ňo": "нё",
    "Ňo": "Нё",
    "ľo": "лё",
    "Ľo": "Лё",

    // du tu nu lu
    "ďu": "дю",
    "Ďu": "Дю",
    "ťu": "тю",
    "Ťu": "Тю",
    "ňu": "ню",
    "Ňu": "Ню",
    "ľu": "лю",
    "Ľu": "Лю",
  },
  "dtnlDoubled": {
    "ď": "д",
    "Ď": "Д",
    "ť": "т",
    "Ť": "Т",
    "ň": "н",
    "Ň": "Н",
    "ľ": "л",
    "Ľ": "Л",
  },
  "dtnlAtWordEnd": {
    "ď": "дь",
    "Ď": "Дь",
    "ť": "ть",
    "Ť": "Ть",
    "ň": "нь",
    "Ň": "Нь",
    "ľ": "ль",
    "Ľ": "Ль",
  },
  "johoJomu": {
    "joho": "ёго",
    "jomu": "ёму",
    "Joho": "Ёго",
    "Jomu": "Ёму",
  },
  "jojJov": {
    "joj": "ёй",
    "Joj": "Ёй",
    "jov": "ёв",
    "Jov": "Ёв",
  },
  "exceptions": exceptions,
  "exceptionsCapitalized": exceptionsCapitalized,
};
