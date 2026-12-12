---
name: disputed-lines
description: Run the worldview checks several times on a final article, separate the lines every judge flags from the lines judges disagree on, and put only the disputed lines to the user. Use as the last step of /worldview-check.
disable-model-invocation: true
---

Argument: an article (both versions) that has passed `/worldview-check` once. Single subagent verdicts change from run to run on the same kind of sentence (one judge asks for a line, the next flags it as a set-up). Fixing whatever one run says chases noise. This skill finds the lines where the judges agree and the lines where they don't; the user decides the second kind.

## Steps

1. **Three runs of each check**, on the final text, each run a fresh subagent that sees nothing of the others:
   - ITT (`/worldview-check` step 2): worldview note plus moves 1 and 2.
   - Persuasion (step 6): worldview note plus the whole article.
   - Structure (steps 3 and 4): format rules, worldview note, source notes, both versions.
   Ask each to quote every line it flags and say what it wants instead (keep, cut, rewrite).
2. **Sort the flagged lines.**
   - **Solid**: flagged by all three runs of a check, asking for the same kind of change. Fix them without asking, then go back to step 1 once.
   - **Disputed**: flagged by one or two runs, or asked for by one run and flagged by another (e.g. Rapoport wants an agreement line; the ITT reads it as a set-up).
   - Lines no run flags are done.
3. **Show the disputed lines** in one table: the line, what each run said (one line each), and two or three versions (keep as is, cut, a rewrite). Mark the one you'd pick and why. Don't fix them.
4. **Close.** The user's pick for each line is final: apply it and don't re-run the checks over those lines. Record in the PR the solid fixes, the table and the user's picks. That record is the verdict on the final text.

## Doing it well

- Same prompt for the three runs of a check; differences then come from the judges, not the prompt.
- Count a "nit" as a flag only if the run says it should change.
- If a check gives three different verdicts on the article as a whole (e.g. "one of us", "barely", "outsider"), say so in the record; the lines behind them go in the table.
- The user is the human in the loop here: their pick beats any later run.
