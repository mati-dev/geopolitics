---
name: article
description: Turn a maintainer's draft into a published article pair (Spanish first, English adaptation), following ESTILO.md.
disable-model-invocation: true
---

# /article

Turns a **draft** into an article: Spanish version first, English adaptation second. The draft holds the content and belongs to its **author**: the maintainer or maintainers who sign it. This skill only writes the form.

The one rule every step serves is **fidelity**: the article says nothing the draft does not say, at the certainty the draft says it (`ESTILO.md`, 1.2).

Argument: the draft's path, or a topic to find it by.

## The style guide, in short

`ESTILO.md` and `estilo/` are in Spanish because they are about writing Spanish prose: their examples and rules can only be judged in Spanish. This summary is for maintainers reviewing the process; the steps below load the Spanish files themselves.

- **Content and form** (1). The author owns the content; the writer, person or agent, owns the form. The article is a rewrite of a dense draft and adds nothing to it: no claims, data, scenes or quotes, and no change in certainty.
- **Ways in** (2). How the topic is entered shapes the piece. Eight ways in, each with what it shapes and its risk.
- **Headlines and first sentence** (3, 4).
- **Voice** (5). First person when the author gives an opinion; take a position; irony against systems, never people; state the other side's view in terms it would accept.
- **Rhythm** (6). Alternate short and long sentences; weight at the end of the sentence.
- **Devices** (7, `estilo/recursos.md`). A figure stays only if removing it loses more than ornament.
- **Data and quotes** (8). Every figure with its comparison and base; no adverbs commenting on a figure; correlation is not cause; separate fact from value.
- **Transitions and endings** (9, 10). No summarizing conclusions or closing aphorisms.
- **Checklist** (11) before publishing.
- **Review files**: `estilo/tics.md` (automated-writing tics), `estilo/lexico.md` (partisan words, euphemisms, anglicisms), `estilo/convenciones.md` (numbers, dates, quotation marks). `estilo/english.md`, in English, covers the English adaptation.

## 1. Draft

Drafts live in `workbench/` if it exists. Otherwise they live in `notes/drafts/`, with `draft: true` in their frontmatter, which keeps them off the site.

Read the draft and check it against the six parts in `ESTILO.md`, 1.1. For each missing or vague part, ask the author and wait for their words. The author writes the content. You may only restate it back for confirmation.

Then run `/source-check` and `/source-archive` on the draft's sources, and `/source-expand` on any view that is weak or that the author flags as weak.

**Done when** all six parts are in the draft, in the author's words, the author has confirmed it, and the source skills' proposals have been accepted or declined.

## 2. Way in

Read `ESTILO.md`, section 2.

- **The draft names a way in:** confirm that its material is in the draft.
- **It doesn't:** propose two or three ways in that the draft's material supports. For each, give:
  - a sample opening of one or two sentences, built only from the draft;
  - what it would shape in the rest of the article;
  - its risk, from the table.

**Done when** the author has chosen one, and its material is in the draft.

## 3. Spanish version

Read `ESTILO.md` in full and `estilo/recursos.md`. Write the article in `notes/articles/<Spanish title>.md`. Match the existing articles:

- frontmatter `lang: es` and `aliases: [<English title> (es)]`;
- first line `> English version: [[<English title>]]`;
- a `## Fuentes` section linking the source notes.

**Done when** every argument and every piece of data in the draft appears in the article, and each item in the checklist (`ESTILO.md`, section 11) passes except the English one.

## 4. Fidelity review

Dispatch a subagent with **only** the draft and the article: no conversation, no guide. Its task:

> Trace every sentence of the article to a line of the draft, or mark it as form (a transition, rhythm, a figure that adds no claim). List every sentence that cannot be traced. Also list any change in certainty ("creo" dropped, "apunta" raised to "demuestra"), any concrete detail not in the draft (places, scenes, quotes, numbers), and any rounding that moves a figure.

For each item it lists, either cut it, or ask the author whether it belongs in the draft. If it does, the author adds it to the draft first.

**Done when** a fresh run of the subagent returns no untraced sentences.

## 5. Style review

Read `estilo/tics.md`, `estilo/lexico.md` and `estilo/convenciones.md`. Check the article against **every** rule in all three, and fix what fails.

For a doubt none of them covers, look it up in the sources in `estilo/fuentes.md` (Fundéu first, then the DPD). If the answer is worth keeping, propose adding it to the matching `estilo/` file with its source. That addition is a separate change.

**Done when** every rule in the three files has been checked, and every doubt has been either resolved with a source or raised with the author.

## 6. English version

Read `estilo/english.md`. Adapt the Spanish version to `notes/articles/<English title>.md`:

- frontmatter `lang: en`;
- first line `> Versión en español: [[<Spanish title>]]`;
- a `## Sources` section.

Then repeat step 4 with the Spanish version as the source: same claims, same data, same certainty.

**Done when** the fidelity subagent returns no untraced sentences, and the English tics and conventions in `estilo/english.md` pass.

## 7. Hand-off

Run `npm run validate` and fix what fails. Show the author both versions, along with what steps 4 and 5 changed. Commit only on the author's approval. When opening the PR, run `/source-report` and add its section to the PR body.

**Done when** validation passes and the author has approved both versions.
