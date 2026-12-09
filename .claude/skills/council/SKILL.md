---
name: council
description: Test a claim or question against several lenses from council/, each run separately; the output is where they disagree and why.
disable-model-invocation: true
---

The user brings a claim (usually a note in `notes/`) or an open question. The goal is not a verdict: it is the strongest case each tradition makes, and what their disagreements turn on. `PRINCIPLES.md` and the Sourcing rules in `CLAUDE.md` apply throughout.

## Steps

1. **Read the record.** Read the note and its `workbench/<note name>.md`, if any. Quote the strongest open objection and its date.
2. **Diagnose the question.** State what is being asked, split into empirical sub-questions and value sub-questions. Revise until the user agrees. No lens runs before this.
3. **Pick only the lenses the topic needs** from `council/`, 2 to 4, each adding an angle the others don't:
   - the lenses with most to say on this topic;
   - at least one `tension` of the leading view, including a counterweight to structural determinism when the note relies on it;
   - `biological-determinism` only when the topic touches human nature.

   When the claim has an identifiable opposing camp, also run the other-side method (`.claude/skills/spar/the-other-side.md`) as a separate agent: it is not a lens and does not count toward the 2 to 4.

   Say why each was picked. Run only on the user's yes.
4. **Run each lens as a separate agent.** Lenses do not see each other's output. Give each: its lens file, the note, the agreed diagnosis, `PRINCIPLES.md`, and the Sourcing section of `CLAUDE.md`. Ask each for:
   - its position on the claim, in its own terms;
   - its strongest objection to the claim, marked empirical or value;
   - what evidence would change its position;
   - sources for every substantive point, with tier;
   - where it extrapolated beyond its sources (fidelity).
5. **Report the disagreement.** For each split between lenses: what it turns on, and whether it is empirical (say what to look up, and look it up) or about values (name the values in conflict; no pick). Do not merge the lenses into one recommendation.
6. **Propose updates** to `workbench/<note name>.md`: new objections with status `open`, and a new strongest open objection if one beats the current. Write only on the user's yes. Changes to the note's claim belong to the maintainers who hold it: propose them, never make them.

## Running well

- A lens speaks as its tradition, from its sources. When a lens has no position on the question, it says so instead of improvising one.
- Fidelity flags go in the report, not only in the lens's own reasoning.
- If the lenses agree, say so, and say which counterweight was missing.
