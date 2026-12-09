---
name: source-check
description: Fetch each source a note, lens or draft cites and verify it exists, matches its metadata, and says what the citing text claims. Use when adding or reviewing sources.
---

Argument: a note, a lens in `council/`, a draft, or a source note. With none, check the sources cited by the notes changed on the current branch against `main`.

The Sourcing section of `CLAUDE.md` and `PUBLISHERS.md` apply throughout.

## Steps

1. **List the sources** the argument cites, and for each, the sentences that cite it.
2. **Fetch each one.** Use the DOI if there is one, otherwise `url`. If the page is gone, run `/source-archive` on it before going on. If it is paywalled, say so and check what is visible (abstract, publisher page).
3. **Check the metadata**: title, authors, year, publisher match the frontmatter. `kind` matches the Sourcing rules (a dataset is `data` only if its questionnaire and results are published).
4. **Check the publisher** has a row in `PUBLISHERS.md`. If not, propose one: kind, leaning, stake, each with a reason. Leaning and stake are the maintainers' call: propose, never decide.
5. **Check authors and funding.** Look up who wrote it and who paid for it. An author's public position on the question goes in the source's own `leaning`, with the reason; funding goes in the note. Do this for every kind, `academic` and `official` included: a venue without an editorial line can still publish authors with one.
6. **Check each citing sentence. Quote the passage that supports it. Mark it:
   - `supported`;
   - `partly`: say what the source does not cover (a narrower sample, a weaker verb, another country);
   - `not found`;
   - `not accessible`.
7. **Report** a table: source, metadata ok, publisher known, authors and funding, and each citing sentence with its mark and quote. Propose a fix for every problem. Write only on the user's yes, then run `npm run validate`.

## Checking well

- The model's memory is not a source: every quote comes from the fetched text.
- A summary that cites the source is not the source. Find the primary.
- Certainty is content: "suggests" cited as "shows" is `partly`.
