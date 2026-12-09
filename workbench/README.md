# Workbench

Working records for claims: which objections a claim has faced, and how it changed. One file per note, same file name as the note. Outside `notes/`, so not published on the site (still visible on GitHub: the repo is public).

`/spar` and `/council` read a claim's workbench file before starting and propose updates to it at the end. Nothing is written without the yes of the maintainers who hold the claim.

No session logs: only the outcome is kept.

## Format: `workbench/<note name>.md`

```markdown
# [[<note name>]]

## Strongest open objection

<One objection, one line, with its source or lens.>

## Objections

| Objection | Kind | Source or lens | Status | Since |
|---|---|---|---|---|
| <one line> | empirical \| value | <[[source]] or council/<lens>> | open \| partly answered \| answered | <YYYY-MM-DD> |

## History

- <YYYY-MM-DD>: <how the claim changed, and what moved it>
```

Rules:

- **Status** is the judgment on the reply from the maintainers who hold the claim: `answered` (the reply holds), `partly answered`, `open` (no reply yet, or the reply dodges).
- **Kind**: `empirical` objections are settled by looking things up; `value` objections are not.
- **History is append-only.** When the claim changes, add a dated line; never edit or delete earlier ones. Changing your mind is a right (`PRINCIPLES.md`): a change is recorded, not held against anyone.
