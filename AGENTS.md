# translit-rue

A JavaScript library that transliterates Rusyn between the Latin alphabet and the Cyrillic script. `translit(string, direction)` in `src/translit.js` is the entry point; the direction is `latCyr` or `cyrLat`. It ships as `dist/` (ES, CJS, UMD), which is committed.

## Rules

Rules live in `.claude/rules/`, one file per task. Read the ones that match what you are about to do, not all of them.

| File | Read it when |
| --- | --- |
| `implementation.md` | changing anything in `src/` or `tests/`: the process, where a change goes, the order of the rules, writing tests, formatting regexes |
| `comments.md` | writing or changing a comment in `src/` or `tests/`, or JSDoc |
| `verification.md` | finishing a change, or changing a file the agent instructions describe: the checks in order, what runs without you, which instructions to update |

## Skills

| Skill | Use it when |
| --- | --- |
| `translit-implement` | fixing a transliteration bug or adding a feature. Stops for the owner's pick before implementing, and stops before committing |
| `translit-update-dependencies` | bumping npm packages: a green baseline, minor and patch bumps, the full verification, then majors one at a time. Stops before committing |
| `translit-release-notes` | shaping the current version's CHANGELOG section before a release. Stops for the owner's pick on the triage and before committing |

## Gotchas

These fail silently: nothing errors, the result is just wrong.

- **Latin and Cyrillic lookalikes.** `а е і о с р х у ё` and `a e i o c p x y ë` look the same on screen. A word typed or copied with one wrong letter is a different word, and `normalizeHomoglyphs()` can hide the mistake in a full `translit()` run. Some tests mix the scripts on purpose; see `implementation.md` (*Mixed scripts*).
- **`\b`, `\B` and `\w` know only ASCII letters.** To them `č`, `ž`, `ŷ` and every Cyrillic letter is a non-letter, so `\b` matches in the middle of a word. Do not use them in new regexes; `mapSingleJo()` in `src/lat_to_cyr.js` shows a boundary built from `chars.all`.
- **`tests/dist.test.js` tests `dist/`, not `src/`.** Run `pnpm build` before `pnpm test`, or a stale build fails (or passes) for the wrong reason.
- **The pre-commit hook builds from the working tree.** An unstaged edit in `src/` ends up in the committed `dist/`. When committing only a part of the changes in `src/`, check `git diff --cached dist/`.
- **Line endings are CRLF** in the working tree (`.editorconfig`, which Prettier reads). A script or heredoc that writes LF into `src/` or `tests/` needs `pnpm format` afterwards.

## Working agreements

- **A change includes its agent instructions.** When a change makes `AGENTS.md`, a rule or a skill untrue, updating it is part of that change. `verification.md` (*Agent instructions*) maps source files to the instructions that describe them.
- **Running text, not hard wraps**, in `AGENTS.md`, the markdown in `.claude/` and comments: one line per paragraph or list item.
- **Never stage, commit or push** unless asked. Leave the working tree for the owner.
- Task files go in `temp/tasks/`, other notes and one-off scripts in `temp/` (gitignored).
