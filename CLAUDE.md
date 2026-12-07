# CLAUDE.md

Knowledge base of the owner's political opinions, as Markdown notes in `notes/` linked with `[[wiki links]]`. Tooling is in `README.md`.

## How we work

The owner brings a topic and we discuss two things: the political question itself, and how to capture it in the repo. Structure is built as it is needed. Note types (schema + template + folder, see `README.md`) are added only when a discussion calls for one, and agreed with the owner first. Untyped notes are fine.

Discussions follow `PRINCIPLES.md`, shared by the owner and collaborators. Read it at the start of every session.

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
- Opinions are the owner's: do not write them on their behalf or change them on your own.
- Prefer linking to an existing note; search for it first.
- A typed note starts from `templates/<type>.md`.
- Before committing, run `npm run validate`.
