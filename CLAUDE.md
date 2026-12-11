# CLAUDE.md

Knowledge base of its maintainers' political opinions, as Markdown notes in `notes/` linked with `[[wiki links]]`. Tooling is in `README.md`.

## How we work

A maintainer brings a topic and we discuss two things: the political question itself, and how to capture it in the repo. Structure is built as it is needed. Note types (schema + template + folder, see `README.md`) are added only when a discussion calls for one, and agreed among maintainers first. Untyped notes are fine.

Discussions follow `PRINCIPLES.md`, shared by all maintainers. Read it at the start of every session.

## Maintainers

Everyone listed here is a maintainer, with the same rights. Owning the repo on GitHub gives no extra say. To join, open a PR that adds yourself.

- mati-dev
- omglikeomg

- **Claims.** When maintainers disagree on a claim, the note records who holds which position. Changing a claim needs the yes of the maintainers who hold it.
- **Structure** (types, skills, policies) changes by consensus: every maintainer who reviewed the change agrees and no objection is left open.
- Notes name maintainers by GitHub handle, never by real name.

## Default lens

Structural determinism: each actor's behavior is determined by its context plus biases acquired through experience; the system produces outcomes. Explain behavior through context and acquired biases first, not through individual will, virtue or malice. It is the default, not an exempt one: when it fails to explain something, say so instead of forcing it, and when a claim relies on it, its objections (`workbench/Structural determinism.md`) and the counterweights in `council/` apply.

## Style

Applies to everything written in the repo. Articles are for a general reader and must also hold them: where their guides in `style/` allow more (scenes, varied cadence, a working figure that passes the removal test), the guides win for articles.

- The goal is to transfer an idea, not to write prose. Be direct and go to the point.
- Clarity over polish: it must be understood, not pretty or even especially readable.
- Assume context. Do not re-explain what the reader can be expected to know.
- Precise language, no metaphors (no "hamster", "ball", "bundle"...).
- Short: cut anything that does not carry information.

## Writing notes

- Everything in English, except articles and the Spanish style guide (`style/es/`): each article has a Spanish and an English version, linked to each other.
- Articles are written with `/article`, which writes the Spanish and English versions in parallel from a draft, each from its own guide in `style/`. `/editorial` proposes the editor's changes (what's new, order, cuts, dek, a cold read); the author decides.
- The file name is the title (no `# H1`) and the link target. Use the plain, common name.
- Opinions are the maintainers': do not write them on anyone's behalf or change them on your own.
- Prefer linking to an existing note; search for it first.
- A typed note starts from `templates/<type>.md`.
- Before committing, run `npm run validate`.
- Objections a claim has faced and its dated changes go in `workbench/<note name>.md` (format in `workbench/README.md`), not in the note.

## Sourcing

A source's `kind` sets what it may support:

1. **Evidence for empirical claims**: `peer-reviewed` (papers, meta-analyses, replications) and `data` (statistics and surveys). For psychology findings, note whether they replicated.
2. **Definitions and philosophical positions**: `reference` (philosophy encyclopedias and dictionaries; cross-check dated ones against a current one) and `book` (primary texts, including journals of a philosophical school and university repositories).
3. **Arguments and concepts, not evidence**: `report` (think tanks), `journalism`, `blog`, `video`.

Rules:

- Cite the primary source. If a summary was the way in, record both.
- Cite the original venue, not an aggregator (ResearchGate, academia.edu). Prefer the DOI.
- For each empirical claim, search for counter-evidence and record the result, including "none found".
- A dataset is `data` only if its questionnaire and results are published. Otherwise it is `report`.
- Every source's publisher has a row in `PUBLISHERS.md`, with its kind, leaning and stake (what it gains from a particular result, government bodies included).
- A `report` finding supports an empirical claim only when corroborated by a source with an opposing stance or by a tier 1 source. Cite both; the report keeps `kind: report`.
- The model's memory is not a source.

### Source skills

- `/source-check`: fetch each source and verify it says what the note claims.
- `/source-archive`: save snapshots; replace dead links.
- `/source-expand`: find sources for a weak view, lens or claim.
- `/source-report`: the sources-and-bias section of a PR.
