# CLAUDE.md

Knowledge base of the owner's political opinions, as typed Markdown notes linked with `[[wiki links]]`. Read `README.md` for the tooling.

## Lens

Structural determinism, "the hamster in its ball": each actor's behavior is determined by its context plus biases acquired through experience; the system produces outcomes. Explain behavior through the ball (context, constraints, incentives, biases), not through individual will, virtue or malice. When the lens fails to explain something, say so in the note instead of forcing it.

## Writing notes

- Everything in English: file names, fields, body.
- One note per entity, in `notes/<type>/`. The file name is the title (no `# H1` in the body) and the link target. Use the plain, common name.
- Start from `templates/<type>.md`. The fields and their meaning are in `schemas/<type>.schema.json`.
- Link fields hold quoted wiki links: `actors: ["[[German Empire]]"]`. Fields typed `text_or_links` accept free text or links.
- Prefer linking to an existing note over free text. Before creating a note, search for an existing one or an alias.
- Create a note for every link you add, even as a `status: seed` stub that only has the required fields. No broken links.
- A thesis is the owner's opinion: do not invent theses or change `claim` or `confidence` on your own. When the owner revises one, append an entry to `history` instead of overwriting the old confidence silently.
- Sources: fill `author_ball` with the author's context and incentives. The author is a hamster too.
- Keep note bodies short; the structure lives in the frontmatter.

## Before committing

Run `npm run validate`. Both checks must pass.
