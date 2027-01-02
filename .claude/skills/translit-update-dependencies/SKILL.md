---
name: translit-update-dependencies
description: >
  Use this skill to update the npm dependencies of translit-rue on the current branch: a green baseline, minor and patch bumps, the full verification, a review of the rebuilt dist/, then majors researched from their changelogs with a proposed migration. Triggers include: "update the dependencies", "bump the packages", "run ncu", "are there outdated packages", "/translit-update-dependencies". Never switches branches, stages, commits or pushes.
---

# Update dependencies

Bump packages on the branch you are on and prove nothing broke. translit has only dev dependencies, so a bump must not change what `translit()` outputs: the tests, which also run the builds, and the diff of `dist/` are the proof.

**Never switch branches, stage, commit or push.** The result stays in the working tree for the owner. Uncommitted work already there is fine, but name it in the report so the bump's changes can be told apart.

## Fixed exceptions

None today. `check-deps.mjs` has a `LOCKED` list; when the owner fixes a package, add it there and here with the reason and the condition for lifting it.

Exact pins (`8.5.31` rather than `^8.5.31`) are not an exception: write every bumped version as a `^` range.

## 1. Baseline and report

```sh
pnpm install --frozen-lockfile
```

Then run the checks of `verification.md`, in its order, and the report:

```sh
node .claude/skills/translit-update-dependencies/check-deps.mjs
```

The baseline must pass **before** any bump; a red one is not the update's fault, so stop and report it. Note the test count, and whether the build alone already changed `dist/` (the banner holds the year). The helper is read-only and needs network and `ncu` (`npm install -g npm-check-updates`); show the owner its output once, unedited. It lists minor/patch bumps, majors and exact pins, and warns about a bump that does not support the Node version CI runs.

## 2. Apply minor + patch

```sh
ncu -u --target minor        # add --reject <names> for LOCKED packages
pnpm install
```

Turn every exact pin from the report into a `^` range by hand.

This repo has no `pnpm-workspace.yaml`, yet a recent pnpm applies a release-age cooldown by default: when a bumped package is too new, `pnpm install` may succeed but create the file with a `minimumReleaseAgeExclude` entry. After every install, `git status --short pnpm-workspace.yaml` must print nothing. Otherwise delete the created file, revert that package to its previous range, reinstall, and list it as deferred until it is older. If `pnpm install` rejects a version as too new, do not add an exclude either; defer it.

## 3. Verify

The checks of `verification.md`, in its order. Any failure stops the run until it is understood. A bump must not change the test count. A new lint rule from a minor bump is a finding to fix or report, never to disable.

- **`dist/`** is committed and Vite is a dev dependency, so a bump can change it with no source change. Skim `git diff --stat dist/` and the diff of `dist/translit.es.js`, the readable one: bundler boilerplate and whitespace are fine; any change in the regexes or the letter mappings is not. Say in the report that `dist/` changed.
- **Prettier / ESLint bumps** can reformat files. After a formatting run, the diff of `src/` and `tests/` may hold layout only. The regex layout behind `// prettier-ignore` must stay.
- **Node floor.** CI tests and publishes on Node 22, and `engines` in `package.json` promises it. A bump whose `engines` excludes Node 22 can pass locally and break CI: treat it as a decision for the owner.

When a failure traces to one package, revert it to its previous range, reinstall, re-run the failed check, and list it as deferred with the error.

## 4. Majors

Only after step 3 passes. Spawn **one `general-purpose` subagent per major, in parallel**, so release notes stay out of this context, with this brief:

> Package `<name>`, currently `<from>`, target `<to>`, in the translit-rue repository (a JavaScript transliteration library built with Vite, tested with Vitest, linted with ESLint, formatted with Prettier). Read its changelog or GitHub release notes for every version between the two. Grep this repository for how the package is used (`vite.config.mjs`, `vitest.config.js`, `eslint.config.mjs`, `.prettierrc`, `package.json` scripts, `.husky/`, `.github/workflows/`). Return at most 15 lines: the breaking changes that touch this repository's usage, the exact migration steps, the minimum Node version, anything that needs a human decision, and a risk rating (low / medium / high). Do not edit files.

Then, one major at a time:

1. Low risk, no decision: bump, migrate, `pnpm install`, re-run step 3.
2. A decision is needed (two reasonable replacements, a dropped feature this repo uses, a Node floor above 22): ask with AskUserQuestion, naming the package and versions.
3. Cannot be migrated cleanly: revert it and list it as deferred.

A major that changes what a tool covers or how it runs (Vite, Vitest, ESLint, Prettier, husky, lint-staged) changes the way of working: update `verification.md` in the same change.

## 5. Report

- bumped: minor/patch, each major with its migration in one line
- deferred: each package with the reason
- test count before and after
- whether `dist/` changed, and what the diff was
- uncommitted work that was already in the tree
- agent instruction files updated, if any
- the CHANGELOG line, added under 🔨 Maintenance of the current version unless it is there: `Update NPM packages to their latest versions`
- suggested commit message: `Update dependencies`
