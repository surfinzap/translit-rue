# Verifying a change

## The checks, in this order

```
pnpm build            # tests/dist.test.js tests the builds
pnpm test
pnpm lint
pnpm format:check
```

Then check the agent instructions, see below.

## Other commands

| Command | For |
| --- | --- |
| `pnpm test:dev` | watch mode without the builds; fast while iterating, not a final check |
| `pnpm lint:fix`, `pnpm format` | fix lint findings; Prettier over `src/` and `tests/` |

`format:check` ignores line endings on purpose: the working tree is CRLF on Windows and LF in CI.

## What runs without you

- **The pre-commit hook** (`.husky/pre-commit`) runs ESLint and Prettier on staged files, builds, runs the tests and stages `dist/`. A fix and its rebuilt `dist/` go in the same commit.
- **CI** (`.github/workflows/run-tests.yml`) runs lint, the format check, the build and the tests on pull requests and on `main`, and updates the count in `tests-status.json`. Never edit that file.
- **Publishing** (`.github/workflows/npm-publish.yml`) starts when a GitHub release is created. It builds and tests, then rebuilds `dist/` for the package.

The banner in `dist/` holds the version and the current year, so the first build of a year changes `dist/` with no change in `src/`.

## Agent instructions

`AGENTS.md`, the rules and the skills restate source files and rot silently, because they sit apart from the code. When you change a file on the left, check the file on the right in the same change:

| Changing | Check |
| --- | --- |
| `src/translit.js`, `applyTransformations()` in either direction | `implementation.md`: *The order of the rules* |
| `src/constants.js`, a file added to `src/` | `implementation.md`: *Where a change goes* |
| `mapSingleJo()` | `implementation.md`: *Writing regexes*; `comments.md`: the JSDoc example; `AGENTS.md`: the `\b` gotcha |
| the files in `tests/` | `implementation.md`: *Writing tests* |
| `vite.config.mjs` | this file: the banner; `implementation.md`: the lookbehind rule |
| `package.json` scripts and lint-staged, `.husky/`, `.github/workflows/` | this file; `AGENTS.md`: the hook gotcha |
| the Node version in `.github/workflows/`, a `pnpm-workspace.yaml` added | `translit-update-dependencies` |
| the file names in `dist/`, the exports of `src/translit.js` | `translit-release-notes`: `compare-examples.mjs` |
| `.prettierrc`, `.editorconfig` | `AGENTS.md`: CRLF; this file: `format:check` |
| a rule or a skill added or renamed | the tables in `AGENTS.md`; the skills that read that file |

One rule, one file; anywhere else gets a pointer. Verify each claim against the source, not against another document.
