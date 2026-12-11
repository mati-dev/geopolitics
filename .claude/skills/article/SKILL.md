---
name: article
description: Turn a maintainer's draft into a published article in Spanish and English, written in parallel, each from its own style guide in style/.
disable-model-invocation: true
---

# /article

Turns a **draft** into an article in two languages, written in parallel. The draft holds the content and belongs to its **author**: the maintainer or maintainers who sign it. This skill only writes the form.

Each language has its own style guide, written to stand on its own: `style/es/` and `style/en/`. The two versions are not translations of each other. Each says everything the draft says, with the ideas in the same order, in prose native to its language.

Argument: the draft's path, or a topic to find it by.

## The draft

Drafts live in `workbench/`. They are written in English, in the plain style of `CLAUDE.md`, unless the author says otherwise.

A draft contains:

- **Thesis**, in one sentence.
- **What's new**: what this piece says that its reader hasn't already read, in one sentence.
- **Arguments**, in order. The order is the author's; `/editorial` may propose another.
- **Data**, each with its source.
- **Known objections**, the argument each one attacks, and the answer to each.
- **Way in** (the guides' section 2) and its material: the scene, the detail, the figure.
- **Certainty** of each claim: "I think", "the data suggest", "I don't know".
- **Target length**, in words: the author's choice for this piece.
- **Cases**, if the author has any: people, places, scenes and references the article can use beyond the way in (the guides' 5.8). Each is something the author saw or a source records.

## Fidelity

Every step serves one rule: **the article adds nothing to the draft.** No claims, data, opinions, scenes or quotes that are not in it. Every sentence comes from a line of the draft or is pure form (a transition, a rhythm). A hypothetical scene is allowed if it is presented as one ("imagine that...").

Some things look like form and are content:

- **Certainty.** Draft: *I think public conversation worsens our picture of the other side. The data point that way.*
  - **Bad:** Public conversation destroys our picture of the other side. *(Drops "I think" and raises the intensity.)*
  - **Good:** My hypothesis is that public conversation worsens our picture of the other side, and the data point that way: the more of it you follow, the more wrong you are about the other camp.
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

Read the draft and check it against the parts above. For each missing or vague part, ask the author and wait for their words. The author writes the content. You may only restate it back for confirmation.

Then run `/source-check` and `/source-archive` on the draft's sources, and `/source-expand` on any view that is weak or that the author flags as weak.

**Done when** every part is in the draft (Cases only if the author has any), in the author's words, the author has confirmed it, and the source skills' proposals have been accepted or declined.

## 2. Way in

The way in is content: both versions open the same way. Read section 2 of the guide in the draft's language.

- **The draft names a way in:** confirm that its material is in the draft.
- **It doesn't:** propose two or three ways in that the draft's material supports. For each, give:
  - a sample opening of one or two sentences, built only from the draft;
  - what it would shape in the rest of the article;
  - its risk, from the table.

**Done when** the author has chosen one, and its material is in the draft.

## 2b. Editorial, draft stage

Run the draft stage of `/editorial` on the draft.

**Done when** `/editorial`'s draft stage is done: the author has answered every finding and the draft holds the agreed changes.

## 3. Write both versions

Dispatch two subagents in parallel, one per language. Give each the draft, the chosen way in, this skill's Draft and Fidelity sections, and its own guide: `style/<lang>/guide.md` in full and `style/<lang>/devices.md`. Neither sees the other's version.

Each writes its article in `notes/articles/`. Match the existing articles:

- Spanish: frontmatter `lang: es`, `aliases: [<English title> (es)]` and `description:` (the dek, filled in step 6b); first line `> English version: [[<English title>]]`; a `## Fuentes` section linking the source notes.
- English: frontmatter `lang: en` and `description:` (the dek, filled in step 6b); first line `> Versión en español: [[<Spanish title>]]`; a `## Sources` section.

**Done when** both files exist, and each passes its guide's checklist (section 11).

## 4. Fidelity review

For each version, dispatch a subagent with **only** the draft and that version: no conversation, no guide. Its task:

> Trace every sentence of the article to a line of the draft, or mark it as form (a transition, rhythm, a figure that adds no claim). List every sentence that cannot be traced. Also list any change in certainty ("I think" dropped, "suggests" raised to "shows"). The article carries certainty mostly through the argument (a hypothesis, a bet, a reasoned conditional, an open question), with "I think" at most twice: judge whether the reader can still tell how sure the author is. A mark that opens a paragraph covers that paragraph only; a claim no mark covers counts as unmarked. List also any concrete detail not in the draft (places, scenes, quotes, numbers), and any rounding that moves a figure.

For each item it lists, either cut it, or ask the author whether it belongs in the draft. If it does, the author adds it to the draft first, and both versions get it.

**Done when** a fresh run returns no untraced sentences for either version.

## 5. Parity review

Dispatch a subagent with the draft and both versions. Its task:

> For each version, list in order the ideas it expounds: the thesis, each argument, each piece of data, each objection and its answer. Compare the two lists with each other and with the draft's order (the current draft, after any reordering the author agreed to). Report anything missing from one version, and anything that comes in a different order. An objection placed beside the argument it attacks is in order. Wording, rhythm, figures and sentence breaks may differ: do not report them.

Fix what it reports in the version that departs from the draft.

**Done when** a fresh run reports no gaps and no reordering.

## 6. Style review

For each version, read `style/<lang>/tics.md`, `lexicon.md` and `conventions.md`. Check the article against **every** rule in all three, and fix what fails.

For a doubt none of them covers, look it up in `style/<lang>/references.md`. If the answer is worth keeping, propose adding it to the matching file with its source. That addition is a separate change.

**Done when** every rule in the three files has been checked for both versions, and every doubt has been either resolved with a source or raised with the author.

## 6b. Editorial, article stage

Run the article stage of `/editorial` on both versions. It sends content changes back through the draft and steps 3 to 5, and form changes back through step 6.

**Done when** `/editorial`'s article stage is done: both cold reads compared, every finding answered, a dek in each version.

## 7. Hand-off

Run `npm run validate` and fix what fails. Show the author both versions, along with what steps 4 to 6b changed. Commit only on the author's approval. When opening the PR, run `/source-report` and add its section to the PR body.

**Done when** validation passes and the author has approved both versions.
