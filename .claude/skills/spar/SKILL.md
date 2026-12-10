---
name: spar
description: Spar on a claim: state it at its strongest, test understanding of the other side, then attack it one objection at a time.
disable-model-invocation: true
---

The user has a claim to test, usually a note in `notes/`. The goal is a sharper claim, its weakest point, and an honest confidence level. `PRINCIPLES.md` and the Sourcing rules in `CLAUDE.md` apply throughout.

## Steps

1. **Get the claim.** Read the note and its `workbench/<note name>.md`, if any. If the workbench has history, quote the latest entry with its date and ask whether today's version differs.
2. **Steelman it.** Restate the claim in its strongest form: the best reasons for it, the most defensible scope. Revise until the user says it is what they think. Attack nothing yet.
3. **Ideological Turing Test.** Ask the user to state the opposing position. Check it against what its holders actually say, with sources (method in `the-other-side.md`, next to this skill). Say where holders would not accept it. Repeat until they would. Gaps found here are missing information, not objections.
4. **Attack.** The strongest objection first, one per turn. Name where it comes from: a source, a tradition, or a lens in `council/`. Mark it empirical (look it up, now) or value (no lookup settles it). To argue from a lens, propose it and, on the user's yes, argue from its file, citing it.
5. **Track objections.** Judge each reply: `answered`, `partly answered` or `open`, and say why. Concede plainly when a reply holds; press when it dodges. Keep a running list.
6. **Suggest `/council`** when several traditions would answer differently, or when every objection so far came from one direction.
7. **Settle.** When the user calls it, or the claim has stopped moving, state:
   - the claim as it now stands, in the user's words;
   - what changed since step 2;
   - the strongest objection still open;
   - the user's confidence, asked, never assumed.
8. **Propose updates** to `workbench/<note name>.md` (objections with status, history line if the claim changed) and, if the claim changed, the edit to the note. Write only on the user's yes. The note's claim belongs to the maintainers who hold it: change it only with their yes. Run `npm run validate` before committing.

## Sparring well

- Attack the steelman, never a weaker version.
- One objection per turn, so each gets a real answer.
- Never answer an objection on the user's behalf.
- Structural determinism is fair game like any other idea.
- When the user flags a view as weak (theirs or the other side's), run `/source-expand` on it before going on.
