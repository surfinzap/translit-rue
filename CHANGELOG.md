# Changelog for Rusyn transliterate

## 4.0.1 // TBD

### 🐛 Fixes
- Fixed repeated standalone `jo` words being inconsistently transliterated when separated by a single character.
- Fixed single-letter words being transliterated as uppercase without any uppercase word around (e.g. `Ё Ё дома` gave `JO JO doma` instead of `Jo Jo doma`), and not being transliterated as uppercase after a dash (e.g. `ДОМА-Ё` gave `DOMA-Jo` instead of `DOMA-JO`).
- Fixed `Jo` after an uppercase word (e.g. `BRAŇO Jo` gave `БРАНЁ Йо` instead of `БРАНЁ Ё`).
- Fixed uppercase words written with a non-typographic apostrophe (e.g. `C'ILŶJ` gave `Ц'ІЛЫЙ` or `ЦьІЛЫЙ` instead of `ЦЇЛЫЙ`).
- Fixed `Ňe`, `Ňo` and `Ňu` producing a Latin `H` instead of a Cyrillic `Н` (e.g. `Ňej` gave `Гєй` instead of `Нєй`)
- Fixed an accented letter being treated as the start of a new word (e.g. the made-up `šnajatraktivňišŷj` gave `шнайатрактівнїшый` instead of `шнаятрактівнїшый`)
- Fixed a non-typographic apostrophe before a consonant not being recognized (e.g. `štos'ka` gave `штос'ка` instead of `штоська`, `ser'jozno` gave `сер'йозно` instead of `серьёзно`)
- Fixed `’O` producing a Latin `Ë` instead of a Cyrillic `Ё`, and `Ё` after a consonant being left in Cyrillic, when the word is not all uppercase (e.g. `МижЁ` gave `MyžЁ` instead of `Myž’O`)
- Fixed a Latin `ë` typed instead of a Cyrillic `ё` not being recognized in a Cyrillic word or standing alone (e.g. `Бранë` with a Latin `ë` gave `Branë` instead of `Braňo`, `Ë дома` with a Latin `Ë` gave `’O doma` instead of `Jo doma`)
- Fixed `jo` ↔ `ё` after `b`, `p`, `v`, `m`, `f` (e.g. `bjo` gave `бйо` instead of `бё`, and `бё` gave `b’o` instead of `bjo`)
- Fixed `jo` ↔ `ё` after a soft consonant other than `r’` (e.g. `Iľjom` gave `Ільйом` instead of `Ільём`, and `Ільём` gave `Iľ’om` instead of `Iľjom`)
- Fixed `’e` ↔ `є` after `c`, `s`, `r`, `z`, `ž` (e.g. `pes’e` gave `песье` instead of `песє`, and `песє` gave `pesje` instead of `pes’e`)
- Fixed an extra `ъ` in `bji` → `бї` (e.g. `objidnaty` gave `объїднати` instead of `обїднати`, `objisty` gave `объїсти` instead of `обїсти`). The older spelling `объїсти` still gives `objisty`
- Fixed `ъ` before a soft vowel after `т`, `л`, `ц`, `с`, `р` in both directions (e.g. `interjekcija` gave `інтерєкція` instead of `інтеръєкція`, and `інтеръєкція` gave `interъjekcija` instead of `interjekcija`)
- Fixed `ъ` being left in the Latin text in the older spelling with `ъ` after `б` before `я`, `є`, `ё`, `ю` (e.g. `объєкт` gave `obъjekt` instead of `objekt`)
- Fixed `ё` after `я`, `є`, `ё`, `ю` inside a word (e.g. `коляёвый` gave `koľa’ovŷj` instead of `koľajovŷj`)
- Fixed superlatives with `’` in the stem (e.g. `najostr’išŷj` gave `наёстрїшый` instead of `найострїшый`)
- Fixed `x` in the Latin text, as the Rusyn Latin alphabet has no `x` (e.g. `текст` gave `text` instead of `tekst`, `сінтаксіс` gave `sintaxis` instead of `sintaksis`, `текстї` gave `textji` instead of `teksťi`)
- Fixed `x` typed in Latin words being left in the Cyrillic text (e.g. `luxus` gave `луxус` instead of `луксус`). A multiplication sign (`3 x 4`), an initial and Roman numerals (`XX`) keep their `x`
- Fixed `jo` typed instead of `’o` after `ž`, `š`, `č`, `šč` (e.g. `Myžjo` gave `Мижйо` instead of `Мижё`, and `posudžjovaňa` gave `посуджйованя` instead of `посуджёваня`). The Latin output stays `’o` (`Мижё` gives `Myž’o`)
- Fixed `jo` after `ne-`, `de-` and in `Ňujor-` in words where it stays `йо` (e.g. `nejotovanŷj` gave `неётованый` instead of `нейотованый`, `dejonizacija` gave `деёнізація` instead of `дейонізація`, and `Ňujorčan` gave `Нюёрчан` instead of `Нюйорчан`)

### 🔨 Maintenance
- Test the distributed ES, CJS and UMD builds, not only the source
- Run the linter, the formatting check and the build in CI, and show the output of failed tests
- Run the tests before each commit
- Add instructions for AI agents
- Update NPM packages to their latest versions



## 4.0.0 // 2026-08-07

### 💥 Breaking changes

Translit now ships separate builds for each way of using it, so the distributed file names have changed:

| Before | Now |
| --- | --- |
| `dist/translit_dist.min.js` (NPM package) | `dist/translit.cjs` (CommonJS), `dist/translit.es.js` (ES module) |
| `dist/translit.min.js` (browser) | `dist/translit.umd.js` (UMD) |

**If you install translit via NPM**, nothing changes in your code. `import { translit } from "translit-rue"` and `require("translit-rue")` both keep working and now resolve to the right build automatically.

**If you load translit with a `<script>` tag**, the global is now an object rather than a bare function. Update your calls from `translit(text, direction)` to `translit.translit(text, direction)`:
  ```html
  <script src="https://unpkg.com/translit-rue/dist/translit.umd.js"></script>
  <script>
    translit.translit("Korovkŷ", "latCyr");
  </script>
  ```

**If you linked directly to `dist/translit.min.js`**, point to `dist/translit.umd.js` instead.

### 💪 Improvements
- Translit now has separate builds to be used as an ES module, a CommonJS import, and for direct browser usage.
- Added TypeScript definitions, so `translit()` is typed out of the box.
- Distributions are ~37% smaller (12.9 kB → 8.1 kB for the browser build) thanks to a modern build target.

### 🔨 Maintenance
- Update the build pipeline to Vite and Vitest, replacing gulp, Browserify, Babel and Mocha
- Move `processUpperCase` into its own module to remove a circular dependency between the source files
- The copyright banner is now generated at build time instead of being written into the source
- Update NPM packages to their latest versions
- Remove unused packages



## 3.0.2 // 2025-12-22

### 🔨 Maintenance
- Update packages to their latest versions
- Update publishing pipeline



## 3.0.1 // 2025-03-05

### 🐛 Fixes
- Fixed homoglyphs normalization 

### 🔨 Maintenance
- Updated packages to their latest versions
- Reorganized test cases

## 3.0.0 // 2024-12-24

### 💥 Breaking changes
In previous versions, there were two functions for the transliteration:
- `translitCyrLat(string)` - Transliterate text from the Cyrillic script to the Latin alphabet.
- `translitLatCyr(string)` - Transliterate text from the Latin alphabet to the Cyrillic script.

As of version 3.0.0, these functions have been replaced with a single function that accepts a transliteration direction parameter:
- `translit(string, direction)`
- Example:
  - `translit("Коровкы", "cyrLat")` → `Korovkŷ`
  - `translit("Korovkŷ", "latCyr")` → `Коровкы`

### 💪 Improvements
Translit now supports homoglyph characters—characters that look identical across different alphabets but have different Unicode code points. For instance, the Latin `C` (`U+0043`) and the Cyrillic `С` (`U+0421`) appear the same but are distinct. Previously, if you used Cyrillic characters accidentally in a Latin word (e.g., `Сejlon`), the transliteration would fail, resulting in `Сейлон`. Now, mixed Latin and Cyrillic input like `Сejlon` is correctly transliterated to `Цейлон`.

### 🐛 Fixes
- Added exception for the name “Jožko”
  - ⛔ before: Jožko → Ёжко
  - ✅ now: Jožko → Йожко

### 🔨 Maintenance
- Updated packages to their latest versions
- Improved function documentation
- Reorganized code for better structure and readability
- Automated the release pipeline



## 2.1.1 // 2024-12-01

### 🔨 Maintenance
- Change packaging from NPM to PNPM 
- Update packages to their latest versions
- Tidy up the project structure
- Update publishing workflow
- Limit the NPM package to `dist/translit_dist.min.js` only


## 2.1.0 // 2022-09-07
This version is a bigger improvement since 2020. Translit now works well for UPPER CASE texts and works better for numerous combinations of soft (я, є, ї, ё, ю) and hard (а, е, і, о, у, и, ы, ї) vowels.


### 💪 Improvements
- **UPPER CASE SUPPORT**. Until now, translit worked well for “lower case” or “Title Case” texts. Since this release, translit also works properly and automatically for “UPPER CASE” texts.
  - ⛔ before: ХЛОПЦІ → ChLOPCІ
  - ✅ now: ХЛОПЦІ → CHLOPCІ
  - ⛔ before: КУРЯТКО → KURJaTKO
  - ✅ now: КУРЯТКО → KUR’ATKO


### 🐛 Fixes
- fix mapping of superlative adjectives where a prefix “naj” follows a hard vowel (а, е, і, о, у, и, ы, ї):
  - ⛔ before: najatraktivňišŷj → наятрактівнїшый
  - ✅ now: najatraktivňišŷj → найатрактівнїшый
- fix mapping of soft vowels (я, є, ї, ё, ю) at the beginning of the word:
  - ⛔ before: jojkaňa → йойканя
  - ✅ now: jojkaňa → ёйканя
- fix mapping of soft vowels (ja, je, ji, jo, ju) before a hard vowel:
  - ⛔ before: функціёв → funkci’ov
  - ✅ now: функціёв → funkcijov
- fix mapping of consecutive soft vowels (ja, je, ji, jo, ju):
  - ⛔ before: Ёёёй → Jo’o’oj
  - ✅ now: Ёёёй → Jojojoj
- fix mapping of “Дъ” + “я, є, ї, ё, ю”:
  - ⛔ before: передъюновый → peredъjunovŷj
  - ✅ now: передъюновый → peredjunovŷj
- fix mapping of doubled “ďď, ťť, ňň, ľľ”, followed by vowels “a, e, i, o, u”:
  - ⛔ before: oďďilena → одьдїлена
  - ✅ now: oďďilena → оддїлена
  - ⛔ before: життя → žytťa
  - ✅ now: життя → žyťťa
- fix mapping when “d” or “n” acts as a hard consonant before soft vowels:
  - ⛔ before: injekcia → інєкція
  - ✅ now: injekcia → інъєкція
  - ⛔ before: інъєкція → inъjekcija
  - ✅ now: інъєкція → injekcia
  - ⛔ before: nadjazd → надязд
  - ✅ now: nadjazd → надъязд
  - ⛔ before: надъязд → nadъjazd
  - ✅ now: надъязд → nadjazd
- improve signalization of hard sign after “b”:
  - ⛔ before: объїсти → obъjisty
  - ✅ now: объїсти → objisty


### 🔨 Maintenance
- Bug fixes and improvements required more unit and module tests, so the number of *translit* tests increased 10-fold with this release. (132 → 1591 tests).
- Update NPM packages to their latest versions


## 2.0.7 // 2022-06-25
There are no changes in functionality in this release.

### Maintenance
- Update NPM packages to their latest versions



## 2.0.6 // 2022-06-25
There are no changes in functionality in this release.

### Maintenance
- Update NPM packages to their latest versions



## 2.0.1 // 2020-07-27
There are no changes in functionality in this release

### Maintenance
- Update NPM packages to their latest versions



## 2.0.0 // 2019-12-28
* Refactor translit so it can be used as NPM package ([translit-rue](https://www.npmjs.com/package/translit-rue)) or minified JavaScript library
* Labeled as major version because it introduces breaking changes (different function names). ([View README.md](https://github.com/surfinzap/translit-rue/blob/master/README.md)) for details of use.



## 1.0.2 // 2019-12-23
* Release translit as an NPM package ([translit-rue](https://www.npmjs.com/package/translit-rue))



## 1.0.1 // 2017-01-15
* hotfix: dji > дъї (e.g. predjidlo > предъїдло)
* hotfix: ž'a > жя, ž'i > жї, ž'o > жё, ž'u > жю (e.g. Myž'a > Мижя)
* update: change punctuation from apostrophe to right single quotation mark



## 2016-08-24
 * 1.0.0 released. This is a major version as it was tested on and used for transliteration of a book Червеный берег (by Людміла Шандалова).
 * include exceptions for "Joho, joho, Jomu, jomu, ser'jozno, ...ňo..., ťoj, zjavyla, zjemnyty, ...ľľa..., plaksyvo ..."
 * improve transliteration of soft and hard signs
 * improve transliteration of "vowel + ё"
 * set exceptions for taxi and text

## 2016-01-21
 * 0.29 released
 * fix streamlineApostrophes

## 2015-10-13
 * 0.28 released
 * fix for ch —> х
 * another apostrophe streamlining (’)
 * added exception for joj, Joj

## 2015-09-27
 * 0.27 released
 * apostrophes streamlining (if you were to use ‘ in source latin text, it gets recognized the same way as preferred apostrophe — ')

## 2015-09-21
 * 0.26 released
 * closure to set the scope of javascript functions
 * tests rewritten for javascript
 * added support in javascript for:
    *	"c'u" —> "цю",
    *	"s'u" —> "сю",
    * "r'u" —> "рю",
    * "z'u" —> "зю",

## 2015-09-17
 * 0.25 released
 * script rewritten to javascript
 * text —> текст error fixed

## 2015-09-13
 * 0.24 released
 * added support for
    *	"c'u" —> "цю",
    *	"s'u" —> "сю",
    * "r'u" —> "рю",
    * "z'u" —> "зю",

## 2015-08-04
 * 0.23 released
 * c'a fixed for lower and upper case
 * re-added support for ďo, ťo, ňo, ľo transliterating to дё, тё, нё, лё


## 2015-06-26
 * 0.22 released
 * hotfix for Ňanu
 * added special transliteration case — "ojo"

## 2015-01-11
 * 0.21 released
 * added support for ďu, ťu, ňu, ľu
 * added support for ďe, ťe, ňe, ľe
 * do, to, no, lo is supported as льо, not лё


## 2015-01-11
 * 0.2 released
 * character mapping and syllable mapping was merged into a single dictionary

## Summer 2014
 * 0.1 released
