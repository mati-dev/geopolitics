# Geopolitics

Its maintainers' political thinking, written down as a graph of linked Markdown notes, and turned into articles. Article languages are set in [`config.json`](config.json) (`articles.languages`): Spanish for now.

## The default lens

Behavior is explained first through [structural determinism](notes/concepts/Structural%20determinism.md): each actor's behavior comes from its context and the biases it acquired through experience, and the system produces the outcome. It is the default lens, not an exempt one. Its objections are recorded in [its workbench file](workbench/Structural%20determinism.md), and the [council lenses](council/README.md) argue against it.

## How to write

1. **Open an issue** labeled `article` with the first points: the question, a candidate thesis, the arguments and sources you know of, and your doubts. Discussion happens there.
2. **Open a branch and a PR** that closes the issue. Write the draft in `workbench/`, in plain English, with the six parts `/article` asks for (thesis, arguments, data with sources, known objections, way in, certainty). Then:
   - check the sources with `/source-check` and `/source-archive`, and strengthen weak views with `/source-expand`;
   - stress-test the claims with `/spar` (one claim) or `/council` (several lenses). Objections go to the workbench.
3. **Write the article** with `/article`. It writes one version per language in `config.json`, in parallel from the draft, each from its own style guide, and checks each against the draft.
4. **Review.** `/source-report` adds a "Sources and bias" section to the PR: how the sources lean and which counterpoints the article addresses. The maintainers who hold the article's claims approve it. Merging publishes it to the site.

One PR per article, with the draft and the article together, so reviewers see what the article was written from.

## Worldview articles

A second article format, for a reader who does not share the repo's frame. Short, written for one [worldview](notes/concepts/Worldview.md) (cosmovisión), aimed at the soft part of one [doxa](notes/concepts/Doxa.md) that reader holds. Rules: [`style/worldview-articles.md`](style/worldview-articles.md).

- **Starts from a disputed question**, really argued, with evidence that makes each side concede, argued by both sides at the same level.
- **One article per side**, each making one rhetorical move judged by its critical questions, plus a short synthesis joining the pair.
- **Worldview notes** in `notes/worldviews/`: values (stable) and doxa by topic. A model, not data.
- Skills: `/doxa-split`, `/worldview-article`, `/worldview-check`.
- **Questions** (`notes/questions/`, type `question`): each disputed question links its `sides` (worldviews) and the questions it `leads_to`; articles link back with `question`, `author` and `counterpart`. Obsidian's graph shows it, coloured by worldview (`.obsidian/graph.json`).
- **Findings and mechanisms** (`notes/findings/`, `notes/mechanisms/`): a finding is one result with its `scope`, linked to the questions it bears on, the worldviews that concede it, and the `mechanisms` it bears on. Links are plain: whether a finding counts for or against a mechanism is each worldview's reading, in a `## Readings` section of its note. A mechanism is a rival causal explanation for a question, with the worldviews that hold it. Articles start from them.
- **Factors** (`notes/factors/`): a variable that several mechanisms or findings turn on, across questions (e.g. the hourly wage). They link to it with `depends_on`. The factor note only defines it; each worldview states in its own note how it reads it.
- **Reader map**: `npm run worldviews:map -- <out.html>` builds a navigable page from the vault: a force graph of the questions linked by their threads (drag, zoom, click for the card: sides, articles, rival mechanisms with their findings), and entry by any article with lanes by worldview and threads to the next question.

## Issues

Each issue gets one label, by what it turns into. An issue without one hasn't been triaged yet.

| Label | For |
|---|---|
| `article` | A topic with first points, on its way to an article |
| `idea` | A claim or topic to explore, with no article committed yet. Relabel it `article` when someone takes it on |
| `meta` | How the repo works: principles, policies, skills, types, style guides, lenses. Changes need consensus among maintainers |
| `source` | A source or publisher to add, check, or fix |

## How it's built

- **[Principles](PRINCIPLES.md)**: how we argue. **[Maintainers](CLAUDE.md#maintainers)**: who decides, and how disagreements are recorded.
- **Notes** in `notes/`, linked with Obsidian `[[wiki links]]`, the edges of the graph. The file name is the title.
- **Types** are optional, added only when a discussion needs one (see below). Current types: `concept`, `source`, `worldview`, `question`, `finding`, `mechanism` and `factor`.
- **Sources** follow the sourcing policy in `CLAUDE.md`. Each publisher's leaning and stake are recorded once in [`PUBLISHERS.md`](PUBLISHERS.md).
- **[Workbench](workbench/README.md)**: the objections each claim has faced and its dated changes. Not published.
- **[Council lenses](council/README.md)**: nine traditions to test claims against, each with its counterweight. "The other side" is a method, not a lens, and lives with `/spar`. Not published.
- **Style guides**: [`style/es/`](style/es/guide.md) and [`style/en/`](style/en/guide.md), one per language, for articles. `style/en/` is kept for when English is accepted again. Notes follow the style rules in `CLAUDE.md`.
- **Config** in [`config.json`](config.json): `articles.languages`, the languages articles are written in.
- **Skills** (Claude Code, in `.claude/skills/`): `/spar`, `/council`, `/article`, `/doxa-split`, `/worldview-article`, `/worldview-check`, `/source-check`, `/source-archive`, `/source-expand`, `/source-report`.

### Adding a type

A typed note has `type: <name>` in its frontmatter, lives in `notes/<folder>/`, and is validated against `schemas/<name>.schema.json`. Untyped notes go straight in `notes/`.

1. Write `schemas/<name>.schema.json` (copy `concept.schema.json`; reuse `wikilinks` from `_common.schema.json` for link fields).
2. Write `templates/<name>.md` with the same fields.
3. Add `<name>: '<folder>'` to `.remarkrc.mjs`.

In Obsidian, insert a template with `Templates: Insert template`.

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
npm run validate             # all three checks below (also runs in CI)
npm run validate:schemas     # typed notes against their schema (remark-lint-frontmatter-schema)
npm run validate:links       # [[links]] that point to no note
npm run validate:publishers  # every source's publisher has a row in PUBLISHERS.md
```
