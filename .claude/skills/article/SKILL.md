---
name: article
description: Turn a maintainer's draft into a published article, one version per language in config.json, each from its own style guide in style/.
disable-model-invocation: true
---

# /article

Turns a **draft** into an article, one version per language in `config.json` (`articles.languages`), written in parallel. Read that list first; below, "each version" means each language in it. The draft holds the content and belongs to its **author**: the maintainer or maintainers who sign it. This skill only writes the form.

Each language has its own style guide, written to stand on its own: `style/<lang>/`. Versions are not translations of each other. Each says everything the draft says, with the ideas in the same order, in prose native to its language.

Argument: the draft's path, or a topic to find it by.

## The draft

Drafts live in `workbench/`. They are written in English, in the plain style of `CLAUDE.md`, unless the author says otherwise.

A draft contains:

- **Thesis**, in one sentence.
- **Arguments**, in order.
- **Data**, each with its source.
- **Known objections**, and the answer to each.
- **Way in** (the guides' section 2) and its material: the scene, the detail, the figure.
- **Certainty** of each claim: "I think", "the data suggest", "I don't know".

## Fidelity

Every step serves one rule: **the article adds nothing to the draft.** No claims, data, opinions, scenes or quotes that are not in it. Every sentence comes from a line of the draft or is pure form (a transition, a rhythm). A hypothetical scene is allowed if it is presented as one ("imagine that...").

Some things look like form and are content:

- **Certainty.** Draft: *I think public conversation worsens our picture of the other side. The data point that way.*
  - **Bad:** Public conversation destroys our picture of the other side. *(Drops "I think" and raises the intensity.)*
  - **Good:** I think public conversation worsens our picture of the other side. The data point that way: the more of it you follow, the more wrong you are about the other camp.
- **Concrete detail.** Draft: *Yesterday I tried to talk about immigration with some friends. Within minutes we were talking about too many things at once and the conversation stalled.*
  - **Bad:** Yesterday, at a dinner, a friend slammed the table as soon as immigration came up. *(Invents the dinner and the slam. Making it concrete by inventing is lying.)*
  - **Good:** Yesterday I tried to talk about immigration with some friends. We lasted a few minutes. Then we were talking about too many things at once, nobody understood anybody, and the conversation stopped.
- **Figures.** Draft: *39% support deporting irregular migrants who work; more than half oppose it.*
  - **Bad:** Four in ten Spaniards want to deport immigrants. *(Rounds up and drops "irregular migrants who work".)*
  - **Good:** 39% support deporting irregular migrants who work. More than half oppose it.
- **Intent.** *(fictitious)* Draft: *Media that live on audience publish what holds it, and conflict holds it.*
  - **Bad:** The media want us divided. *(Turns a mechanism into an intention, against the repo's lens.)*
  - **Good:** A newsroom that lives on audience publishes what holds it, and conflict holds it. Nobody in the newsroom has to want a divided country for that to be the result.

## 1. Draft

Read the draft and check it against the six parts above. For each missing or vague part, ask the author and wait for their words. The author writes the content. You may only restate it back for confirmation.

Then run `/source-check` and `/source-archive` on the draft's sources, and `/source-expand` on any view that is weak or that the author flags as weak.

**Done when** all six parts are in the draft, in the author's words, the author has confirmed it, and the source skills' proposals have been accepted or declined.

## 2. Way in

The way in is content: every version opens the same way. Read section 2 of the guide of an accepted language.

- **The draft names a way in:** confirm that its material is in the draft.
- **It doesn't:** propose two or three ways in that the draft's material supports. For each, give:
  - a sample opening of one or two sentences, built only from the draft;
  - what it would shape in the rest of the article;
  - its risk, from the table.

**Done when** the author has chosen one, and its material is in the draft.

## 3. Write each version

Dispatch one subagent per language, in parallel. Give each the draft, the chosen way in, this skill's Draft and Fidelity sections, and its own guide: `style/<lang>/guide.md` in full and `style/<lang>/devices.md`. None sees another's version.

Each writes its article in `notes/articles/`, with frontmatter `lang: <lang>` and a sources section linking the source notes (`## Fuentes` in Spanish, `## Sources` in English).

With more than one language, each version also links to the others on its first line, as the existing articles do (`> English version: [[<English title>]]`, `> Versión en español: [[<Spanish title>]]`); `npm run validate` checks these links.

**Done when** every version exists and passes its guide's checklist (section 11).

## 4. Fidelity review

For each version, dispatch a subagent with **only** the draft and that version: no conversation, no guide. Its task:

> Trace every sentence of the article to a line of the draft, or mark it as form (a transition, rhythm, a figure that adds no claim). List every sentence that cannot be traced. Also list any change in certainty ("I think" dropped, "suggests" raised to "shows"), any concrete detail not in the draft (places, scenes, quotes, numbers), and any rounding that moves a figure.

For each item it lists, either cut it, or ask the author whether it belongs in the draft. If it does, the author adds it to the draft first, and every version gets it.

**Done when** a fresh run returns no untraced sentences for any version.

## 5. Parity review

Only with more than one language. Dispatch a subagent with the draft and all versions. Its task:

> For each version, list in order the ideas it expounds: the thesis, each argument, each piece of data, each objection and its answer. Compare the lists with each other and with the draft's order. Report anything missing from a version, and anything that comes in a different order. Wording, rhythm, figures and sentence breaks may differ: do not report them.

Fix what it reports in the version that departs from the draft.

**Done when** a fresh run reports no gaps and no reordering.

## 6. Style review

For an article built from a subset of questions, first check `style/long-articles.md`: list each paragraph with its function (thesis, evidence, objection, answer, transition, closing) and each section with the clause of the thesis it serves. Cut or split what fails; changes to the argument go back to the author.

For each version, read `style/<lang>/tics.md`, `lexicon.md` and `conventions.md`. Check the article against **every** rule in all three, and fix what fails.

For a doubt none of them covers, look it up in `style/<lang>/references.md`. If the answer is worth keeping, propose adding it to the matching file with its source. That addition is a separate change.

**Done when** every rule in the three files has been checked for every version, and every doubt has been either resolved with a source or raised with the author.

## 7. Hand-off

Run `npm run validate` and fix what fails. Show the author every version, along with what steps 4 to 6 changed. Commit only on the author's approval. When opening the PR, run `/source-report` and add its section to the PR body.

**Done when** validation passes and the author has approved every version.
