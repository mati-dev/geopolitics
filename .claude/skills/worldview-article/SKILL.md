---
name: worldview-article
description: Write a worldview article in Spanish and English: scene that gives the reader reason, their criterion, the turn, the soft part conceded, an honest open question on the hard part. Use for articles aimed at one worldview's doxa.
disable-model-invocation: true
---

Argument: a worldview from `notes/worldviews/` and a topic. The output is a short opinion article in two versions, written in parallel, aimed at that worldview's doxa on the topic. Format rules: `style/worldview-articles.md`; read them in full first. Each version also follows its language guide (`style/<lang>/guide.md`).

Not `/article`: that one turns a maintainer's long draft into an article. This one starts from a worldview note, and its content is the split and the three moves the user agrees in steps 1 and 2.

## Steps

1. **Split.** If the worldview note's doxa entry has no `Soft:` and `Hard:` lines for the topic, run `/doxa-split` first. Confirm with the user the doxa, the soft part (the `concession`) and the hard part.
2. **Plan the three moves**, in English, a few lines each, and agree them with the user before writing:
   1. **Scene**: something the reader has lived and that angers them, told so they are right. Points of agreement, real ones. Use only scenes the user supplies or that are presented as typical (a recognizable type, such as "the colleague who...", or "you" in a common situation), never claimed as the reader's own experience ("everyone has..."); no invented specifics passed off as fact.
   2. **Criterion**: the question that asks for the reader's own criterion, and the answer in their vocabulary, taken from the worldview's premises.
   3. **Turn**: how the criterion rejects the doxa's measure; the concession; the closing open question on the hard part, with the best case for two answers (honesty test).
   Plus: at most one fact, with its source note. No policy proposal.
3. **Write both versions.** Dispatch two subagents in parallel, one per language. Give each the plan, the worldview note, `style/worldview-articles.md`, and `style/<lang>/guide.md` in full. Neither sees the other's version. Each writes to `notes/articles/`:
   - frontmatter: `lang`, `draft: true`, `worldview: "[[<worldview>]]"`, `doxa`, `concession` (in the article's language);
   - first line: `> English version: [[<English title>]]` or `> Versión en español: [[<Spanish title>]]`;
   - short: the three moves and the question; no headings.
4. **Fidelity and parity.** One subagent per version, with only the plan and that version: list every sentence that adds a claim, a fact or a premise not in the plan or the worldview note. Then one subagent with both versions: same moves, same concession, same question, same order. Fix what they report.
5. **Check.** Run `/worldview-check` on both versions. Fix on the user's yes.
6. **Balance.** Name the counterpart (`npm run worldviews`, the worldview in most tension on this topic) and propose writing its article with the same force. Without it, the PR says the counterpart is pending.
7. **Hand-off.** Run `npm run validate`. Show both versions and what steps 4 and 5 changed. Commit on the user's approval; `draft: true` stays until the maintainers who sign it approve.

## Writing well

- The reader does the arguing: every step of the turn is something they would say.
- Short. If a sentence explains a premise from the worldview note, cut it: the reader already holds it.
- The question at the end is the hard part, asked as the reader would ask it next, not the author's answer in question form.
