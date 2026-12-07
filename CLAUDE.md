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

## Lens

Structural determinism: each actor's behavior is determined by its context plus biases acquired through experience; the system produces outcomes. Explain behavior through context and acquired biases, not through individual will, virtue or malice. When the lens fails to explain something, say so instead of forcing it.

## Style

Applies to everything written in the repo, articles included.

- The goal is to transfer an idea, not to write prose. Be direct and go to the point.
- Clarity over polish: it must be understood, not pretty or even especially readable.
- Assume context. Do not re-explain what the reader can be expected to know.
- Precise language, no metaphors (no "hamster", "ball", "bundle"...).
- Short: cut anything that does not carry information.

## Writing notes

- Everything in English, except articles: each article has an English and a Spanish version, linked to each other.
- The file name is the title (no `# H1`) and the link target. Use the plain, common name.
- Opinions are the maintainers': do not write them on anyone's behalf or change them on your own.
- Prefer linking to an existing note; search for it first.
- A typed note starts from `templates/<type>.md`.
- Before committing, run `npm run validate`.

## Sourcing

A source's `kind` sets what it may support:

1. **Evidence for empirical claims**: `peer-reviewed` (papers, meta-analyses, replications) and `data` (CIS, INE, Eurostat, Eurobarometer, European Social Survey, World Values Survey, V-Dem). For psychology findings, note whether they replicated.
2. **Definitions and philosophical positions**: `reference` (Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy, Ferrater Mora: dated, cross-check with SEP) and `book` (primary texts). Spanish primary texts: El Basilisco, El Catoblepas, filosofia.org; university repositories (Docta Complutense, UAM).
3. **Arguments and concepts, not evidence**: `report` (think tanks), `journalism`, `blog` (LessWrong, EconLog), `video`.

Rules:

- Cite the primary source. If a summary was the way in, record both.
- Cite the original venue, not an aggregator (ResearchGate, academia.edu). Prefer the DOI.
- For each empirical claim, search for counter-evidence and record the result, including "none found".
- The model's memory is not a source.
