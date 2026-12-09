---
name: source-report
description: Write the sources-and-bias section of a PR, so a reviewer can see from the PR itself how its sources lean and which counterpoints the change addresses.
---

Argument: a PR number, or nothing for the current branch against `main`.

The goal: anyone reading the PR can tell where the change's bias could come from, without opening the article.

## Steps

1. **List the sources** cited by the notes and articles the PR changes.
2. **Sources table.** For each: source, `kind`, tier, leaning and stake (from `PUBLISHERS.md`; mark a source's own `leaning` override).
3. **Spread.** Count sources by leaning. Name any side with no source, and any claim that rests only on tier 3.
4. **Counterpoints.** The most important counterpoints the sources raise, plus those found by searching for the other side. For each: who makes it (source), and either `addressed` (quote where the article answers it) or `not addressed` with the author's reason, in their words. Never write the reason for them: ask.
5. **Show the section** to the user, then add it to the PR body under `## Sources and bias`, replacing any earlier version.

## Reporting well

- Visible, not a gate: the report shows the bias; reviewers judge it.
- Leaning and stake come from `PUBLISHERS.md`. Don't re-judge them here; propose a registry change instead.
