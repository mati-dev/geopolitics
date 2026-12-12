# Geopolitics

Its maintainers' political thinking, written down as a graph of linked Markdown notes, and turned into articles in Spanish and English.

## The default lens

Behavior is explained first through [structural determinism](notes/concepts/Structural%20determinism.md): each actor's behavior comes from its context and the biases it acquired through experience, and the system produces the outcome. It is the default lens, not an exempt one. Its objections are recorded in [its workbench file](workbench/Structural%20determinism.md), and the [council lenses](council/README.md) argue against it.

## How to write

1. **Open an issue** labeled `article` with the first points: the question, a candidate thesis, the arguments and sources you know of, and your doubts. Discussion happens there.
2. **Open a branch and a PR** that closes the issue. Write the draft in `workbench/`, in plain English, with the six parts `/article` asks for (thesis, arguments, data with sources, known objections, way in, certainty). Then:
   - check the sources with `/source-check` and `/source-archive`, and strengthen weak views with `/source-expand`;
   - stress-test the claims with `/spar` (one claim) or `/council` (several lenses). Objections go to the workbench.
3. **Write the article** with `/article`. It writes the Spanish and English versions in parallel from the draft, each from its own style guide, and checks both against the draft.
4. **Review.** `/source-report` adds a "Sources and bias" section to the PR: how the sources lean and which counterpoints the article addresses. The maintainers who hold the article's claims approve it. Merging publishes it to the site.

One PR per article, with the draft and the article together, so reviewers see what the article was written from.

## Worldview articles

A second article format, for a reader who does not share the repo's frame. Short, written for one [worldview](notes/concepts/Worldview.md) (cosmovisión), aimed at one [doxa](notes/concepts/Doxa.md) that reader holds on a topic.

- **Assumes the reader's premises.** Each worldview has a note in `notes/worldviews/` listing what that reader already holds; the article does not explain it.
- **Values fixed, doxa by topic.** A worldview declares its family and its refined Schwartz values once; only its doxa changes by topic. Relations between worldviews (affinity, tension) are derived from values: `npm run worldviews`.
- **Balance.** An article that breaks one worldview's doxa on a topic gets a counterpart that breaks, with the same force, the doxa of a worldview in tension with it.
- **Format**: a short opinion article, not a dialogue, aimed at the soft part of the doxa, in three moves (scene, the reader's criterion, the turn) and checked with the Ideological Turing Test. Rules: [`style/worldview-articles.md`](style/worldview-articles.md).
- **Frontmatter**: `worldview: "[[<worldview>]]"`, `topic: <topic, as in the worldview's Doxa entry>`, `doxa: <the belief, one line>` and `concession: <what the reader should grant>`, plus `lang`.
- **What exists and what is missing**: `npm run worldviews:matrix` prints worldviews by topic (`-` no doxa, `doxa`, `split`, or the languages written) and each worldview's counterpart.
- Spanish and English versions, linked, like every article. Facts are sourced as in any note; the worldview is a model, not data.

### Choosing what to write (proposal, not agreed)

The weight of each topic is the maintainers' call. The rest is a proposal for ordering the work.

- **Unit of work: a balanced set per topic**, not one article. Balance does not have to double the count: one article can be the counterpart of several (the Productivist is the most-tension partner of three worldviews). Per topic, the smallest set is the one where every article has at least one counterpart in the set.
- **Order inside a topic**: start with the pair in most tension (`npm run worldviews`), then add the worldview whose counterpart is already written.
- **Order across topics**, after the maintainers' weight:
  1. a soft part exists for both sides of the pair (`/doxa-split` finds one; if a doxa has none, no article);
  2. the soft part needs no new evidence, or the evidence is already in `notes/sources/`;
  3. the worldviews are already modelled (no new worldview note to write first).
- **Cost**: each article is two versions (es, en) and a `/worldview-check` loop.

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
- **Types** are optional, added only when a discussion needs one (see below). Current types: `concept`, `source` and `worldview`.
- **Sources** follow the sourcing policy in `CLAUDE.md`. Each publisher's leaning and stake are recorded once in [`PUBLISHERS.md`](PUBLISHERS.md).
- **[Workbench](workbench/README.md)**: the objections each claim has faced and its dated changes. Not published.
- **[Council lenses](council/README.md)**: nine traditions to test claims against, each with its counterweight. "The other side" is a method, not a lens, and lives with `/spar`. Not published.
- **Style guides**: [`style/es/`](style/es/guide.md) and [`style/en/`](style/en/guide.md), one per language, for articles. Notes follow the style rules in `CLAUDE.md`.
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
