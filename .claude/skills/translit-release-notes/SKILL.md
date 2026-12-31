---
name: translit-release-notes
description: >
  Use this skill to turn the current version's section in CHANGELOG.md into release notes before a release of translit-rue: drop the edge cases, merge related fixes, rewrite every item as a short title with a checked example per direction, keep only the maintenance users notice, then add a summary when the release is large. Triggers include: "prepare the release notes", "shape the changelog for X.Y.Z", "clean up the changelog before release", "/translit-release-notes". Stops for the owner's pick on the triage. Never stages or commits.
argument-hint: [version, the top section of CHANGELOG.md by default]
---

# Release notes

During development every fix gets its own CHANGELOG line (`implementation.md`, step 6): a full sentence with the input, the old output and the new output. That is the raw material. Before a release this skill reshapes the current version's section into notes a user can skim.

**Touch only the current version's section.** Released versions stay as they are, even though their style differs (older ones show ⛔ before / ✅ now).

## 1. Triage

Read the section and sort every item into keep or drop. Show it as one table (item, the CHANGELOG line it came from, keep/drop, what it merges with) and **stop for the owner's answer**.

Drop:

- **Edge cases**: input people rarely type, such as a single capital letter between dashes, or a stray letter from the other script in an unusual place.
- **Narrow variants** of a kept item: the same fix in a further context (after a dash, with another kind of apostrophe). The kept item covers them.

Keep what people type in ordinary text, and changes to the public API, the types or the distributed files. Mark a borderline item as such and let the owner decide.

## 2. Cut what users do not need

From every kept item, cut the limits of the fix, remarks on round trips, and internal names: functions, mappings, constants.

A behaviour that is gone (not only a limit) is worth naming to the owner in the triage, even when the notes then leave it out.

## 3. Group

Use the headings the CHANGELOG already has, in this order: 💥 Breaking changes, 💪 Improvements, 🐛 Fixes, 🔨 Maintenance. Merge items that are nuanced variations of one fix. Add `####` subheadings by what the user sees (e.g. *Uppercase text*, *Apostrophes*, *Soft vowels*) only when 🐛 Fixes is too long to skim.

A breaking change is the exception to the short form: say what changed and what to do in the code, as 4.0.0 does.

## 4. Write each item

A short title that says what works now, a backslash for a line break, then an example line per direction the fix changes:

```md
- Uppercase words typed with a straight apostrophe are converted whole\
  latCyr: `C'ILŶJ` → `ЦЇЛЫЙ`
```

- **`latCyr` first, then `cyrLat`.** Give both only when the fix changes both; many fixes concern one direction.
- **Input → output only.** The title says it was wrong before; the old output is noise.
- **One example per direction.** When an item merged two cases, pick the more common one.
- **Real Rusyn words**, from the raw line or from `lowerCaseWords` in `tests/scaffolding.js`. Do not invent a word or a spelling; ask the owner.
- **No example** where there is nothing to show (types, packaging).

## 5. Check every example

Every example must be fixed by this release, and its output must be what translit returns now, character for character.

```
pnpm build
node .claude/skills/translit-release-notes/compare-examples.mjs temp/release-cases.json
```

The cases file is a JSON array of `["direction", "input"]`. The script compares the last release tag (or a ref passed as the second argument, 4.0.0 or later) with the current `dist/`. Replace any example marked `UNCHANGED`: it does not show the fix in that direction. An input marked `MIXED` has Latin and Cyrillic letters in one word; that is right only when the fix is about lookalike letters. Copy the inputs and outputs from the script, never retype them.

## 6. Maintenance

- Merge package bumps into one line, `Update NPM packages to their latest versions`.
- Keep other maintenance only when a user notices it directly, such as a smaller package. Check such a claim before writing it (e.g. compare the size of `dist/` with the last release tag).
- Drop the rest: refactors, tests, CI, hooks, agent instructions.
- When nothing in the release changes the output, say so under the version heading, as 2.0.7 does: `There are no changes in functionality in this release.`

## 7. Summary

Last, once the owner has agreed to everything else, and only when the release has more than a handful of items: two or three short sentences under the version heading on what the user gets. One idea per sentence, no internal names, no examples, no list of every item. Open with the theme of the release and pick the changes users notice most.

## 8. Finish

- Write the section with the file's CRLF line endings.
- Report what was dropped, what was merged, and any example that changed from the raw lines.
- Name what is still open for the release, without changing it: a `TBD` date in the version heading, a `version` in `package.json` that differs from the heading (the banner in `dist/` takes it from there, so a bump needs a rebuild).
- **Never stage or commit.** Leave the working tree for the owner.
