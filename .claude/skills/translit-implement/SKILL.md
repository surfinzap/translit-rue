---
name: translit-implement
description: >
  Use this skill to fix a transliteration bug or add a feature in translit-rue: change a rule or a mapping under src/, add its tests and CHANGELOG line, following the repository's rule files. Triggers include: "translit outputs X but should output Y", "this word is transliterated wrong", "implement task NN", "add an exception for X", "/translit-implement", or any request to change behaviour in src/. Explains options and waits for the owner's pick before implementing. Stops before committing.
argument-hint: [the word, the direction, today's output and the expected output, or a task file]
---

# Implement

The rule files are the authority: read `.claude/rules/implementation.md`, `.claude/rules/comments.md` and `.claude/rules/verification.md` now, and follow them rather than this summary.

## 1. Reproduce

Run the input through `translit()` in the affected direction and confirm today's output. Try the title case and uppercase forms and the opposite direction too. Find the function or mapping that produces the output.

If the case cannot be reproduced, stop and say so.

## 2. Explain and prototype

Follow steps 2–3 of `implementation.md`: a plain explanation, each option prototyped and reverted, results as one table, a recommendation with its reasons.

**Stop here and wait for the owner to pick an option**, even when one looks obvious.

## 3. Implement

The chosen option only, then the tests and the CHANGELOG line.

## 4. Verify

Run every check in `verification.md`, in order.

## 5. Report

- files changed
- the table of inputs, old output and new output
- which checks passed
- which agent instruction files you checked or updated
- the suggested commit message

**Never stage or commit.** Leave the working tree for the owner.
