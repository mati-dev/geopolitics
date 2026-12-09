---
name: source-expand
description: Find sources that strengthen a weak view, lens or claim, especially from opposing leanings. Use when a maintainer flags something as weak (while drafting or sparring) or when the weak rule below holds.
---

Argument: what to strengthen: a claim in a note, a lens in `council/`, a draft, or a position named in conversation. A maintainer can flag anything as weak; that is enough reason to run.

The Sourcing section of `CLAUDE.md` and `PUBLISHERS.md` apply throughout.

## Weak

A view is weak when either holds:

- fewer than two tier 1–2 sources support it;
- no source comes from a leaning opposed to it (leaning from `PUBLISHERS.md`, or the source's override).

Opposed leanings come from the lenses: where `PUBLISHERS.md` maps a leaning to a lens, the lens's `tension` names what opposes it. For a leaning with no lens, propose the opposite and agree it with the user.

## Steps

1. **State what is weak** and why: the rule that holds, or the maintainer's flag in their words. Agree it with the user.
2. **Search.** Tier 1–2 first: papers, data, primary texts. For the opposing side, look for what its own holders write, not summaries by its critics. `PUBLISHERS.md` is a starting point, not a limit.
3. **Check each candidate** with `/source-check`: it exists and says what it would be cited for.
4. **Propose** each one: a source note from `templates/source.md`, a `PUBLISHERS.md` row if the publisher is new, and the sentence it would support or challenge. Sources that cut against the view are as welcome as those for it: record them.
5. **Stop** when the view is no longer weak, or the search is exhausted. Report what was found and what wasn't ("no tier 1 source found for X"). Write only on the user's yes, then run `/source-archive` on the new sources and `npm run validate`.
