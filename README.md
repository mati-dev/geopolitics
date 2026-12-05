# Geopolitics

My political opinions, written down as a graph of linked Markdown notes.

## The lens

Everything here is read through [structural determinism](notes/concepts/Structural%20determinism.md). Each actor's behavior is determined by its context and by the biases it acquired through experience. Nobody really controls how they think or act. One way or another, the system produces the outcome.

## How it works

- **Notes** are Markdown files in `notes/`. The file name is the title.
- **Links** are Obsidian `[[wiki links]]`. They are the edges of the graph.
- **Types** are optional and added only when a discussion needs one. A typed note has `type: <name>` in its frontmatter, lives in `notes/<folder>/`, and is validated against `schemas/<name>.schema.json`. Its template is `templates/<name>.md`. Untyped notes go straight in `notes/`.

Current types: `concept` and `source`.

### Adding a type

1. Write `schemas/<name>.schema.json` (copy `concept.schema.json`; reuse `wikilinks` from `_common.schema.json` for link fields).
2. Write `templates/<name>.md` with the same fields.
3. Add `<name>: '<folder>'` to `.remarkrc.mjs`.

In Obsidian, insert a template with `Templates: Insert template`.

## Style

Direct and dense: the goal is to transfer an idea, not to write prose. Assume context, use precise language, no metaphors. Full guide in `CLAUDE.md`.

## Graph, three ways

- **Obsidian**: open this folder as a vault in [Obsidian](https://obsidian.md) and use the graph view.
- **graphify**: semantic analysis with Claude Code (central nodes, surprising connections, questions).

  ```bash
  uv tool install graphifyy   # or: pipx install graphifyy
  graphify install
  ```

  Then, in Claude Code at the repo root:

  ```
  /graphify notes              # graph.html, GRAPH_REPORT.md, graph.json in graphify-out/ (git-ignored)
  /graphify notes --update     # only re-process changed notes
  /graphify query "..."
  ```

- **Quartz**: `.github/workflows/site.yml` builds the notes into a static site with an interactive graph ([Quartz](https://quartz.jzhao.xyz), pinned to v4.5.2), published at https://mati-dev.github.io/geopolitics. Pull requests only build it; every merge to `main` that changes `notes/` deploys it. Notes with `draft: true` are left out. One-time setup: Settings > Pages > Source "GitHub Actions".

## Validating

```bash
npm install
npm run validate          # both checks below (also runs in CI)
npm run validate:schemas  # typed notes against their schema (remark-lint-frontmatter-schema)
npm run validate:links    # [[links]] that point to no note
```
