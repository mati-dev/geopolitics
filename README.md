# Geopolitics

My political opinions, written down as a graph of typed Markdown notes.

## The lens: the hamster in its ball

Everything here is read through [structural determinism](notes/concepts/Structural%20determinism.md). Every actor is a hamster inside its ball, and the ball is its context plus the biases it acquired through experience. Nobody really controls how they think or act. One way or another, the system produces the outcome.

The note schemas force that lens: an actor must state its context and biases, an event must separate structural causes from triggers, and a thesis must name a structural mechanism and say what would falsify it.

## How it works

- **Notes** are Markdown files in `notes/<type>/`, with typed YAML frontmatter.
- **Links** are Obsidian `[[wiki links]]`, in the body and in frontmatter fields. Links in the frontmatter are the typed relations of the graph (`actors`, `structural_causes`, `builds_on`...).
- **Schemas** in `schemas/` are JSON Schemas, one per note type. CI validates every note against its folder's schema and checks for broken links.
- **Graph**, three ways:
  - **Obsidian**: open the repo as a vault. Graph view is colored by note type.
  - **graphify**: semantic analysis with Claude Code (central nodes, surprising connections, questions).
  - **Quartz**: static site with an interactive graph, deployable to GitHub Pages.

## Note types

| Type | Folder | Required fields | Captures |
| --- | --- | --- | --- |
| `actor` | `notes/actors/` | `kind`, `context`, `biases` | The ball: context, constraints, incentives, biases, formative experiences, expected behavior |
| `event` | `notes/events/` | `date`, `actors`, `structural_causes`, `contingency` | Structural causes vs. triggers; how much it depended on the specific actors |
| `structure` | `notes/structures/` | `scale`, `mechanism` | The system that builds the balls |
| `thesis` | `notes/theses/` | `claim`, `confidence`, `mechanism` | My opinions, with confidence, history and falsification conditions |
| `concept` | `notes/concepts/` | `definition` | Analytical tools |
| `source` | `notes/sources/` | `format`, `author` | Books, articles, data, and the author's own ball |

All types also accept `aliases`, `tags`, `created`, `updated`, `status` (`seed` / `draft` / `mature`), `related` and `sources`. See `schemas/` for every field and its description.

The example notes (World War I) show each type. Replace them with your own.

## Usage

### Writing notes in Obsidian

1. Open this folder as a vault in [Obsidian](https://obsidian.md).
2. Create a note in the right folder and insert its template (`Templates: Insert template`). Templates live in `templates/`.
3. The file name is the note's title and its link target.

### Validating

```bash
npm install
npm run validate          # schemas + links
npm run validate:schemas  # frontmatter against JSON Schemas (remark-lint-frontmatter-schema)
npm run validate:links    # broken [[links]]
```

### Analyzing with graphify

[graphify](https://github.com/safishamsi/graphify) is a Claude Code skill that builds a knowledge graph from a folder.

```bash
uv tool install graphifyy   # or: pipx install graphifyy
graphify install
```

Then, in Claude Code at the repo root:

```
/graphify notes                  # graph.html, GRAPH_REPORT.md, graph.json in graphify-out/
/graphify notes --update         # only re-process changed notes
/graphify query "what connects the alliance system to the German Empire?"
```

`graphify-out/` is git-ignored.

### Publishing with Quartz

`.github/workflows/site.yml` builds the notes with [Quartz](https://quartz.jzhao.xyz) (pinned to v4.5.2). `site/prepare-content.mjs` adds a "Properties" table to each page so the typed fields show on the site and frontmatter links appear in its graph.

- On pull requests, the site is only built, to catch errors.
- To publish, enable GitHub Pages with source "GitHub Actions" in the repo settings, then run the workflow by hand (Actions > Quartz site > Run workflow). **A Pages site is public**, even if the repository is private.

## Layout

```
notes/        the knowledge base (one folder per note type)
schemas/      JSON Schemas for the frontmatter
templates/    Obsidian templates, one per note type
scripts/      link checker
site/         Quartz config and content preparation
.obsidian/    shared vault settings (graph colors, templates folder)
```
