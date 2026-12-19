---
name: worldview-article
description: Write a pair of worldview articles on one disputed question, one per side, plus the synthesis that joins them. Use for articles aimed at one worldview's doxa.
disable-model-invocation: true
---

Argument: a disputed question, or a worldview from `notes/worldviews/` and a topic. The output is two short opinion articles, one per side of the question, and a synthesis piece. Written in the languages in `config.json` (`articles.languages`), each from `style/<lang>/guide.md`. Rules: `style/worldview-articles.md`; read them in full first.

Not `/article`: that one turns a maintainer's long draft into an article. This one starts from a question and worldview notes.

## Steps

1. **Question.** State the question and check the three conditions in "The question". Name the two worldviews and the `stasis`. Agree them with the user. A question that fails a condition gets no articles.
2. **Split.** For each side, if the worldview note's doxa entry has no `Soft:` and `Hard:` lines for the topic, run `/doxa-split`. Confirm with the user each concession and hard part.
3. **Plan**, per article, a few lines in English, agreed with the user before writing. Start from the question note's `## Evidence`; if it lists only one finding per side, or no counter-evidence search, complete it first ("Evidence first" in the style guide, `/source-expand`). Then the question's findings and mechanisms and those of its neighbouring questions ("Findings and mechanisms" in the style guide). The author is the other side of the pair, speaking to the reader as `tú` ("What it is"). Plan: the scene (identifiable, real points of agreement), the `move`, the facts with their source notes, the concession, and the closing question with the best case for two answers.
4. **Write.** One subagent per article and language, with the plan, the worldview note, the source notes, `style/worldview-articles.md` and the language guide in full. Each writes to `notes/articles/`, no headings, frontmatter: `lang`, `draft: true`, `worldview: "[[<worldview>]]"`, `topic`, `doxa`, `concession`, `stasis`, `move`.
5. **Fidelity.** One subagent per article, with only the plan and the article: list every sentence that adds a claim, a fact or a premise not in the plan, the worldview note or the sources. Fix what it reports.
6. **Check.** Run `/worldview-check` on both articles. Fix on the user's yes.
7. **Style**, last. One subagent per article with the article and the language guide's files (`guide.md`, `devices.md`, `tics.md`, `lexicon.md`, `conventions.md`): rewrite only the form. It may not change the move, the concession, the question, a premise or the reader's words. Then one subagent compares before and after and lists any change in content; revert those. Re-run `/worldview-check` on the styled text.
8. **Synthesis.** Write the synthesis piece from both final articles and the question note's `## Evidence` (rules in "Balance and synthesis"): frontmatter `lang`, `draft: true`, `topic`, `synthesis: ["[[<article 1>]]", "[[<article 2>]]"]`. Run `/worldview-check` on it.
9. **Hand-off.** Run `npm run validate`. Show the three pieces and what steps 5 to 8 changed. Commit on the user's approval; `draft: true` stays until the maintainers who sign them approve.

## Writing well

- The reader does the arguing: every step of the turn comes from their criterion.
- Short. If a sentence explains a premise from the worldview note, cut it.
- The closing question is the hard part as the reader would ask it next, not the author's answer in question form.
