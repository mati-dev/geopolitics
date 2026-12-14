---
name: doxa-split
description: Split a worldview's doxa into its soft part (grantable without betraying the reader's values) and its hard part (left as an honest open question). Use before writing a worldview article.
disable-model-invocation: true
---

The user brings a doxa: a worldview from `notes/worldviews/` and a belief it holds on a topic. The output is the soft part (the article's `concession`), the hard part, and the honest open question the article ends on. Format rules: `style/worldview-articles.md`. `PRINCIPLES.md` and the Sourcing rules in `CLAUDE.md` apply throughout.

Not `/council`: the council tests a claim against several lenses; this takes one doxa and splits it. Use `/council` from here only when step 4 needs another tradition's view.

## Definitions

- **Soft part**: what the reader can grant without ranking any of their worldview's values lower. Usually a measure, a proxy, a mechanism or an empirical belief.
- **Hard part**: what touches one of those values. It is not argued; the article raises it as a question.

## Steps

1. **Read the record.** The worldview note (values, premises) and its doxa on the topic. State the doxa in the holder's words, so a holder would accept it (Ideological Turing Test, `.claude/skills/spar/the-other-side.md`). Revise until the user agrees.
2. **Decompose.** Split the doxa into its components, one line each, and mark each:
   - **value**: what matters to the reader (commitment, autonomy, security);
   - **measure**: how the reader recognises it (hours, presence, output);
   - **causal belief**: X leads to Y (technology frees time by itself);
   - **policy**: what should be done (no rule on hours; work 8 hours).
   Values and policies are hard by default. Measures and causal beliefs are the candidates for soft.
3. **Value test.** For each candidate, go through the worldview's `values` one by one: does granting it require ranking that value lower, or acting against it? Use the value definitions in `notes/sources/Refining the theory of basic individual values.md`. If yes for any value, the candidate is hard.
4. **Criterion test.** Can the candidate be reached from the reader's own premises, by their own criterion, without the author's? If it needs a premise the reader doesn't hold, it is not soft for this reader: drop it or find the premise in the worldview note. If the reader's criterion is unclear, ask the user; propose `/council` with a lens close to the worldview only on the user's yes.
5. **Evidence.** A soft part that is an empirical claim needs a source, and a search for counter-evidence (Sourcing rules). If the evidence doesn't hold, it is not a concession anyone owes.
6. **Pick the largest soft part** that still passes 3 to 5. Start from the biggest candidate (the whole causal belief or measure, stated at full strength) and narrow it only until it passes. A soft part the reader can grant while keeping the doxa intact is too small: it is a near-tautology, and `/worldview-check` will flag it. One per article.
7. **Write the open question.** The hard part as a question the reader would ask next ("fine, but something has to be measured"). Honesty test: state the best case for at least two answers. If the author can make the case for only one, the answer is hidden in the question: rewrite it.
8. **Report and propose.** Give: the doxa, the components table with the tests, the soft part (→ `concession`), the hard part, the question, and the counterpart: the worldview that answers the same disputed question from the other side, at the same `stasis` (`style/worldview-articles.md`, "The question"). Propose adding the split to the doxa entry in the worldview note. Write only on the user's yes. Worldview notes are models: the maintainers who wrote them decide changes.

## Splitting well

- The soft part is the reader's own conclusion, not the author's thesis in smaller size.
- As large as possible, as small as necessary: the limit is the value test, not caution.
- If nothing passes the value test, say so: the doxa has no soft part for this reader, and no article is written for it.
- A soft part that makes the reader drop a value is a hard part in disguise.
- Run the same split on the counterpart's doxa, with the same force (balance).
