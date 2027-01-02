# Implementing a fix or a feature

## The process

1. **One issue at a time.** Do not bundle a second fix into the first.
2. **Explain before choosing.** State the problem and the options in plain terms: input → what translit outputs today → what it should be, with real Rusyn words. Say what each option changes.
3. **Prototype, then revert.** Try each option on the real code, run the examples and the suite, then revert. Show the results as one table: each input as a row, a column for today's output and one per option. Include words that must not change.
4. **Implement only the option the owner picks.**
5. **Tests:** a unit case and a case through `translit()`. See *Writing tests* below.
6. **CHANGELOG:** a line in the current version under 🐛 Fixes, 💪 Improvements or 🔨 Maintenance, with the input, the old output and the new output. This is raw material: before a release, `translit-release-notes` reshapes the section into short items.
7. **README and types:** a change to the public API changes the JSDoc of `translit()`, `index.d.ts` and `README.md` together. A bug fix almost never touches them.
8. **Verify** per `verification.md`.
9. **Suggest a commit message:** one imperative line, e.g. `Fix repeated standalone jo transliteration`.

Whether a Rusyn word is spelled correctly is the owner's call. Do not invent words or spellings to justify a rule; ask.

## Where a change goes

| The change is | Where |
| --- | --- |
| A letter or a letter group that always maps the same way | `mapping` in `src/constants.js` |
| A word or a stem with irregular spelling | `exceptions` in `src/constants.js`; the capitalized form is generated |
| A rule that depends on the neighbouring letters, Latin → Cyrillic | a `map…()` function in `src/lat_to_cyr.js` |
| The same, Cyrillic → Latin | a `map…()` function in `src/cyr_to_lat.js` |
| Uppercase words | `src/upper_case.js` |
| Apostrophes and `x` in the input, how lookalike letters are repaired | `src/utils.js` |
| A pair of lookalike letters | `homoglyphs` in `src/constants.js`; `homoglyphsToCyrillic` when the Latin letter is not in the Rusyn alphabet |
| Letters that count as part of a word | `chars` in `src/constants.js` |

A new `map…()` function runs only once it is listed in `transformations` in `applyTransformations()` of its file, and a new group in `mapping` only once it is listed in `mappingRules` there. Nothing reports a missing one. Check both directions: most rules have a counterpart.

## The order of the rules

Read it in `translit()` and in `applyTransformations()` of each direction. The input is normalized, then uppercase words are converted, then the context rules run, then the mappings from the longest groups to single characters.

- A rule sees the output of the rules before it, so its input is already partly converted. A letter converted too early hides it from the rule that needed it.
- `applyTranslitRule()` applies the entries of a mapping in the order they are written, so within one mapping a longer group goes before its part.
- Entries in `exceptions` match anywhere in a word, not only whole words: an entry `text` would also convert `kontext`.

## Writing tests

- `words` in `tests/fixtures.js` is the main word list, Latin → Cyrillic. Each word, and its uppercase form, runs through `translit()` in both directions and through every build, so an entry must survive the round trip. A word that converts in one direction only gets its own test in `tests/translit.test.js`.
- `tests/transformations.test.js` tests one `map…()` function at a time. The expected output is halfway converted: only the letters that function changes.
- `tests/utils.test.js` covers normalization.
- `tests/constants.test.js` checks that `mapping` has only Latin keys and only Cyrillic values.
- `tests/upper_case.test.js` covers uppercase words.
- Add false positives: similar words the rule must leave alone.
- Put the word in the test title, so a failure names it.

### Mixed scripts

Unit cases in `tests/transformations.test.js` and the lookalike lists in `tests/utils.test.js` mix Latin and Cyrillic in one word on purpose. Do not "clean them up". Everywhere else, in the word list and in JSDoc examples, a word is in one script. Copy words from the word list rather than retyping them, and check a new one, for example with `/\p{Script=Latin}/u` on the Cyrillic side.

## Writing regexes

Build a regex with two or more groups as `new RegExp()` over template literals (backticks), not as a `/…/` literal or strings joined with quotes. Reference: `mapSingleJo()` in `src/lat_to_cyr.js`.

```js
// prettier-ignore
const re = new RegExp(
  `(^|[^${chars.all}])` +
  `(jo)` +
  `(?=[^${chars.all}]|$)`,
  "gi"
);
```

- One group per line, concatenated with `+`. A complex group may span several lines, with its alternatives (`|`) and inner parts indented.
- Flags go in the second argument, and `\\` is doubled in a template literal.
- Letter sets come from `chars` and `vowelsLowerCase` (`src/constants.js`), interpolated.
- Put `// prettier-ignore` on the line before the statement. Prettier would reflow the layout otherwise.
- A short single-group regex does not need this.
- No lookbehind (`(?<=…)`, `(?<!…)`): the build targets in `vite.config.mjs` include Safari 14, which does not support it, and Vite does not convert it. Capture the preceding character and put it back instead.

## Comments

How to write comments and JSDoc: `comments.md`.
