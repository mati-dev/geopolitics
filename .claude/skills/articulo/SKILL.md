---
name: articulo
description: Turn the owner's draft into a published article pair (Spanish first, English adaptation), following ESTILO.md.
disable-model-invocation: true
---

# /articulo

Turns a **draft** into an article: Spanish version first, English adaptation second. The draft holds the content and belongs to the owner. This skill only writes the form.

The one rule every step serves is **fidelity**: the article says nothing the draft does not say, at the certainty the draft says it (`ESTILO.md`, 1.2).

Argument: the draft's path, or a topic to find it by.

## 1. Draft

Drafts live in `workbench/` if it exists. Otherwise they live in `notes/drafts/`, with `draft: true` in their frontmatter, which keeps them off the site.

Read the draft and check it against the six parts in `ESTILO.md`, 1.1. For each missing or vague part, ask the owner and wait for their words. The owner writes the content. You may only restate it back for confirmation.

**Done when** all six parts are in the draft, in the owner's words, and the owner has confirmed it.

## 2. Way in

Read `ESTILO.md`, section 2.

- **The draft names a way in:** confirm that its material is in the draft.
- **It doesn't:** propose two or three ways in that the draft's material supports. For each, give:
  - a sample opening of one or two sentences, built only from the draft;
  - what it would shape in the rest of the article;
  - its risk, from the table.

**Done when** the owner has chosen one, and its material is in the draft.

## 3. Spanish version

Read `ESTILO.md` in full and `estilo/recursos.md`. Write the article in `notes/articles/<Spanish title>.md`. Match the existing articles:

- frontmatter `lang: es` and `aliases: [<English title> (es)]`;
- first line `> English version: [[<English title>]]`;
- a `## Fuentes` section linking the source notes.

**Done when** every argument and every piece of data in the draft appears in the article, and each item in the checklist (`ESTILO.md`, section 11) passes except the English one.

## 4. Fidelity review

Dispatch a subagent with **only** the draft and the article: no conversation, no guide. Its task:

> Trace every sentence of the article to a line of the draft, or mark it as form (a transition, rhythm, a figure that adds no claim). List every sentence that cannot be traced. Also list any change in certainty ("creo" dropped, "apunta" raised to "demuestra"), any concrete detail not in the draft (places, scenes, quotes, numbers), and any rounding that moves a figure.

For each item it lists, either cut it, or ask the owner whether it belongs in the draft. If it does, the owner adds it to the draft first.

**Done when** a fresh run of the subagent returns no untraced sentences.

## 5. Style review

Read `estilo/tics.md`, `estilo/lexico.md` and `estilo/convenciones.md`. Check the article against **every** rule in all three, and fix what fails.

For a doubt none of them covers, look it up in the sources in `estilo/fuentes.md` (Fundéu first, then the DPD). If the answer is worth keeping, propose adding it to the matching `estilo/` file with its source. That addition is a separate change.

**Done when** every rule in the three files has been checked, and every doubt has been either resolved with a source or raised with the owner.

## 6. English version

Read `estilo/english.md`. Adapt the Spanish version to `notes/articles/<English title>.md`:

- frontmatter `lang: en`;
- first line `> Versión en español: [[<Spanish title>]]`;
- a `## Sources` section.

Then repeat step 4 with the Spanish version as the source: same claims, same data, same certainty.

**Done when** the fidelity subagent returns no untraced sentences, and the English tics and conventions in `estilo/english.md` pass.

## 7. Hand-off

Run `npm run validate` and fix what fails. Show the owner both versions, along with what steps 4 and 5 changed. Commit only on the owner's approval.

**Done when** validation passes and the owner has approved both versions.
