# CLAUDE.md

Knowledge base of the owner's political opinions, as Markdown notes in `notes/` linked with `[[wiki links]]`. Tooling is in `README.md`.

## How we work

The owner brings a topic and we discuss two things: the political question itself, and how to capture it in the repo. Structure is built as it is needed. Note types (schema + template + folder, see `README.md`) are added only when a discussion calls for one, and agreed with the owner first. Untyped notes are fine.

## Lens

Structural determinism: each actor's behavior is determined by its context plus biases acquired through experience; the system produces outcomes. Explain behavior through context and acquired biases, not through individual will, virtue or malice. When the lens fails to explain something, say so instead of forcing it.

## Writing notes

- Everything in English, except articles: each article has an English and a Spanish version, linked to each other.
- The file name is the title (no `# H1`) and the link target. Use the plain, common name.
- Use precise language, not metaphors (no "hamster", "ball", "bundle"...), especially in articles.
- Opinions are the owner's: do not write them on their behalf or change them on your own.
- Prefer linking to an existing note; search for it first.
- A typed note starts from `templates/<type>.md`.
- Before committing, run `npm run validate`.
