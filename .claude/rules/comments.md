# Writing comments

A comment tells the reader what the code cannot: the spelling rule behind it, the context it runs in, why it behaves the way it does. It does not retell the code.

## What to comment

- **Comment what a reader would miss.** The Rusyn spelling rule (why `ďďa` is `ддя` and not `дьдя`), what ran before, an order that matters, a trade-off and the case it gives up.
- **Do not restate the logic.** A well-named helper needs no comment at all.
- **Explain a decision once**, where it is made, and point to it from elsewhere by function name.
- **Brief.** If the comment is longer than the code it describes, it is probably retelling it.
- **No history.** How the code used to be belongs in the commit message and the CHANGELOG.
- **Running text, not hard wraps.** One line per paragraph; break only for a new paragraph, a list item, a heading or an example.

## JSDoc

The block has no leading `*` on each line. It starts with one sentence on what the function does, then optional sections, then the tags. Some older blocks still have the `*`; convert one when you change it.

```js
/**
  Transliterate single word “jo”

  Transliteration rules:
  jo → ё
  Jo → Ё

  @param {string} string - latin text for mapping
  @returns {string} - cyrillic text with mapped jo
*/
```

All sections are optional. Use one when it helps the reader, not to fill a template.

| Section | For |
| --- | --- |
| `Transliteration rules` | the letters the function converts |
| `Examples` | whole words, input → output |
| `Counterexamples` | similar words the function leaves alone |
| `Exception` | cases handled elsewhere, and where |
| `Context` | where the function sits in the order, what its input already holds |
| `Algorithm` | the steps, when the code is not obvious |

- `→` marks one direction, `↔` a pair that holds both ways.
- Examples show the final result. Check them: run the word through `translit()` and write what it returns.
- Each word is in one script; see `implementation.md` (*Mixed scripts*).
- `@param` and `@returns` name the right script. The two direction files mirror each other, and a copied block easily keeps the wrong one.

## Comments in tests

A comment in a test explains the test, not the library. Why the library behaves a certain way belongs in the JSDoc of the function; if you learn it only from a test, move it there.

- **Keep:** a heading over a group of words, what a false positive guards against, what the eye cannot see (which letter is the lookalike), why the setup is unusual, a known gap in the examples.
- **Prefer the test title** when the comment says what the case checks: a title shows up in a failure, a comment does not.
- **Label a group once**, not every line in it.
