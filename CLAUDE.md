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
- A publisher with a stake in the result, government bodies included, gets a `bias` field saying what the stake is.
- A `report` finding supports an empirical claim only when corroborated by a source with an opposing stance or by a tier 1 source. Cite both; the report keeps `kind: report`.
- The model's memory is not a source.

### Examples by kind

Calibration, not endorsement: an open list, balanced across the spectrum. Leanings are our assessment. Add to it when a topic brings a new source.

- **`data`**: INE, Banco de España, CIS (leadership politically contested since 2018), Eurostat, Eurobarometer, OECD, European Social Survey, World Values Survey, V-Dem.
- **`reference`**: Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy, Ferrater Mora (dated).
- **`book`, journals and repositories**: El Basilisco, El Catoblepas, filosofia.org (philosophical materialism); Revista de Occidente (liberal, Ortega tradition); Nueva Revista (liberal-conservative); Isegoría, Revista de Estudios Políticos (academic); Docta Complutense, UAM repository.
- **`report`**: Fundación Alternativas, Brookings (centre-left); Real Instituto Elcano, EsadeEcPol, More in Common, Pew (centre); FAES (centre-right); Fundación Disenso, Heritage (national-conservative, conservative); Instituto Juan de Mariana, Cato (libertarian).
- **`journalism`, magazines**: El Viejo Topo, CTXT, Nueva Sociedad, Jacobin (left); Jot Down, Revista de Libros (cultural, heterodox); Letras Libres (liberal); Compact (populist, heterodox); ideas.gaceta (national-conservative); The Critic, National Review (conservative).
- **`journalism`, news**: elDiario.es, Público (left); El País (centre-left); El Confidencial, El Mundo (centre-right); ABC, El Debate (conservative).
- **`blog`**: Agenda Pública, Slow Boring (centre-left); Nada es Gratis, Politikon (academic, centre); LessWrong (rationalist); EconLog, Marginal Revolution, Reason (liberal, libertarian).
