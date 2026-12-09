---
name: source-archive
description: Save Wayback Machine snapshots of sources and repair dead source links. Use after adding sources, or when a source URL no longer loads.
---

Argument: a source note, a note or lens (its sources), or nothing for every source note without `archive`.

## Steps

1. **For each source without `archive`**: request a snapshot at `https://web.archive.org/save/<url>`. Record the snapshot URL in `archive`. If it can't be saved (paywall, blocked), set `archive: unavailable`.
2. **For each source whose `url` no longer loads**:
   1. Look for the same document at a new address: the DOI, the publisher's site, the author's page. If found, propose it as the new `url`.
   2. Otherwise look up an existing snapshot: `https://archive.org/wayback/available?url=<url>`. If one exists, set `archive` to it, keep the original `url`, and add a line to the note: "Original URL dead as of <date>."
   3. If neither exists, report it. The claims that rely on it now rest on an unverifiable source: list them for the maintainers.
3. **Report** what was saved, moved, recovered or lost. Write only on the user's yes, then run `npm run validate`.

## Archiving well

- Keep the original `url`: it identifies the source even when dead.
- A snapshot of a different version (a later edit of the page) is not the same source: compare the date.
