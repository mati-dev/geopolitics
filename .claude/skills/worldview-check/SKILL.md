---
name: worldview-check
description: Check a worldview article or a synthesis piece against its move's critical questions, the question conditions and Rapoport's rules. Use on any article with a `worldview` or `synthesis` field, on the final text.
disable-model-invocation: true
---

The user brings a worldview article (`notes/articles/`, frontmatter `worldview`, `doxa`, `concession`, `stasis`, `move`) or a synthesis piece (frontmatter `synthesis`). The article is judged as one argument, not line by line. Rules: `style/worldview-articles.md`.

## Steps

1. **Read the record.** The article, its worldview note (values, premises, the doxa entry with its soft and hard part), the source notes it cites, and the rules.
2. **The question.** Check the three conditions in "The question": really argued in public, a literature that makes each side concede (the question note's `## Evidence`, not one study per side), both sides at the same `stasis`. Name the counterpart article; if it is missing or at another `stasis`, say so.
3. **Critical questions.** Dispatch one subagent with the rules, the worldview note, the source notes and the article, not this conversation. It answers each critical question of the article's `move` with yes, no or partly, quoting the sentence that decides it, and then:
   - Rapoport's rules: is the reader's position stated so they would accept it, and are the points of agreement real, before any criticism?
   - Concession: does the text state `concession` plainly, no wider than its sources (place, period, group)?
   - Hard part: is the closing question open? State the best case for two answers; if only one can be made, the answer is hidden.
   - Voice: is the author the opposing worldview, speaking to the reader directly, granting first and then challenging with the fact? Any neutral narration of both camps fails.
   - Reader's words: any sentence that answers for the reader, writes their reaction, or says what they think or feel.
4. **Synthesis.** For a synthesis piece, the subagent reads both articles of the pair and the synthesis, and answers the synthesis critical questions. It also reads the question note's `## Evidence` and checks that the synthesis states that balance (including when it leans to one side), adds no fact absent from it, does not tally one finding per side or narrate the method, and does not merge findings of different scopes.
5. **Report.** Each critical question with its answer and quote, and for each "no" or "partly" a proposed fix to the argument (not the wording). Fix only on the user's yes; the content belongs to the maintainers who sign it.

**Done when** every critical question is "yes", or the user accepts a "partly" with its reason recorded in the PR, **on the final text**. After any fix, re-run step 3 (and 4) on the new text.

## Checking well

- A real holder of the worldview beats any subagent. When the user knows one, suggest asking them; record what they said in the PR.
- Run the same check on the counterpart, with the same strictness (balance).
