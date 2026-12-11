---
name: editorial
description: Read a draft or an article as an opinion editor would and propose what would make it better: what's new, the order of the arguments, the objections, cuts, the dek, and a cold read. Called by /article; can also run on its own.
disable-model-invocation: true
---

# /editorial

Plays the opinion editor. `/article` checks that the article is faithful to the draft and follows the guides; this skill asks whether it works: whether it says something new, holds the reader, and leaves them thinking harder.

The editor proposes; the author decides. Each finding opens a conversation with the author, and the piece changes only from what the author agrees to. Content is the author's (`/article`, Fidelity), so a change to content goes into the draft first, in the author's words, and both versions get it. The editor never writes content for the author.

Argument: the path of a draft (`workbench/`) or an article (`notes/articles/`). A draft gets the draft stage; an article gets the article stage. An article with a draft in its PR or in `workbench/` gets both, draft stage first. An article with no draft gets the article stage, and the editor tells the author the draft stage needs one.

Read the guide in the piece's language (`style/<lang>/guide.md`) before starting: the editor's proposals follow it.

Two terms from the guides recur here: a **label** is a short noun phrase used for something concrete without being coined as a name (*the gains*, *the shift*), and **reification** is an abstraction acting as if it were an actor (*power decided*). See guide 5.5 for labels; for reification, `guide.md` 6.1 in English, `lexicon.md` ("Verbos y sujetos concretos") in Spanish.

## How to propose

For each finding, give:

- what you saw, quoting the line;
- why it matters to the reader;
- the change you propose, or two if the choice is the author's.

Order findings by how much they change the piece, largest first. Bring them one at a time, and wait for the author's answer before the next. An answer is a yes, a no, or the author's own version. A "no" is final for this run: record it and move on.

## 1. Draft stage

Run on the draft, after the way in is chosen (`/article` step 2), before anything is written. Five checks, in this order:

- **What's new.** State in one sentence what this piece says that its reader hasn't already read, and check it against the draft's *What's new* part. If the draft has none, ask the author for it. If the answer is a thesis most readers already hold, say so: that is the first conversation, before any other.
- **Order.** Write the order the draft gives the arguments, then the order you would argue them in, with a reason for each move (the strongest argument where the reader is most convinced, the turn where the reader expects agreement, the case before its abstraction). If the draft's order is already the strongest, say that and move on.
- **Objections.** Write the two or three objections a reader who disagrees with the thesis would raise first. For each, say whether the draft answers it. An unanswered one goes to the author, who answers it, concedes it, or asks for `/source-expand`.
- **Cuts.** Against the draft's *Target length*, list the arguments, data and cases that don't carry the thesis, each with what the piece loses without it. If the draft has no target length, ask the author for one before proposing cuts.
- **Labels.** List every abstract noun phrase the draft uses three or more times, and for each use, what it refers to concretely (whose, from what, when). A label that refers to two things is a finding: the author says which each use means, and the draft says it in different words. Also list each abstraction the draft makes act (*power decided*, *the market chose*); the author names who acts through it and how, or says the draft doesn't know.

**Done when** each of the five checks has a finding or a "nothing to change", the author has answered each finding, and every agreed change is in the draft in the author's words.

## 2. Article stage

Run on both versions, after `/article` step 6 (style review), before hand-off. Three checks:

- **Cold read.** For each version, dispatch a subagent with only that article: no draft, no guide, no conversation. Its brief:

  > You are a general reader of a long-form magazine in this article's language. Read it once, as a reader, not as an editor. Then report: (1) the article's thesis, in one sentence of your own; (2) the paragraph where your attention dropped, if any, and why; (3) the strongest objection you would raise that the article doesn't answer; (4) what you think now that you didn't before reading it, or "nothing"; (5) for each term the article repeats three or more times, what it refers to each time, and any use where you couldn't tell.

  Compare (1) with the draft's thesis and (4) with its *What's new*. A gap in either, a drop in (2), an objection in (3), or a term in (5) that shifts or that the reader couldn't pin down is a finding.
- **Dek.** For each version, propose two or three deks (`guide.md`, section 3), built only from the article. The author picks one, or writes their own.
- **Cuts in the prose.** Paragraphs, sentences and examples that repeat what the reader already has, each quoted, with what the piece loses without it.

A finding that changes content goes into the draft first; then `/article` writes it into both versions and runs steps 4 and 5 again. A finding that changes only form is applied to the version it concerns, and step 6 runs again for it.

**Done when** both cold reads are back and compared, the author has answered every finding, each version has a dek in its frontmatter (`description:`), and the reviews that a change requires have passed again.
