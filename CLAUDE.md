# CLAUDE.md

Knowledge base of the owner's political opinions, as Markdown notes in `notes/` linked with `[[wiki links]]`. Tooling is in `README.md`.

## How we work

The owner brings a topic and we discuss two things: the political question itself, and how to capture it in the repo. Structure is built as it is needed. Note types (schema + template + folder, see `README.md`) are added only when a discussion calls for one, and agreed with the owner first. Untyped notes are fine.

## Lens

Structural determinism, "the hamster in its ball": each actor's behavior is determined by its context plus biases acquired through experience; the system produces outcomes. Explain behavior through the ball, not through individual will, virtue or malice. When the lens fails to explain something, say so instead of forcing it.

## Writing notes

- Everything in English, except articles: each article has an English and a Spanish version, linked to each other.
- The file name is the title (no `# H1`) and the link target. Use the plain, common name.
- Opinions are the owner's: do not write them on their behalf or change them on your own.
- Prefer linking to an existing note; search for it first.
- A typed note starts from `templates/<type>.md`.
- Before committing, run `npm run validate`.
