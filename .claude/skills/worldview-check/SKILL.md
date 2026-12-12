---
name: worldview-check
description: Check a worldview article with Rapoport's rules and the Ideological Turing Test, so a reader of that worldview recognises themselves in it. Use on any article with a `worldview` field.
disable-model-invocation: true
---

The user brings a worldview article (`notes/articles/`, frontmatter `worldview`, `doxa`, `concession`). The question is whether a real reader of that worldview would take the first two moves as written by one of their own, and whether the ending is honest. Format rules: `style/worldview-articles.md`. Run each check on both language versions.

## Steps

1. **Read the record.** The article, its worldview note (family, values, premises, the doxa entry with its soft and hard part), and the format rules.
2. **Ideological Turing Test.** Dispatch a subagent with **only** the worldview note and the article's moves 1 and 2 (scene and criterion), not the turn or the ending, and not this conversation. Its task:

   > You hold this worldview. Read these paragraphs. Did one of your own write them, or someone from outside imitating you? List every sentence that gives the outsider away: a word you wouldn't use, a reason you wouldn't give, a scene that doesn't happen to people like you, a tone of talking down. Then say what you would add to make it yours.

   Method for checking against what holders actually say: `.claude/skills/spar/the-other-side.md`.
3. **Rapoport's rules** (`notes/sources/Intuition Pumps and Other Tools for Thinking.md`). Check, in order:
   - the reader's position is stated so well they would say "Thanks, I wish I'd thought of putting it that way";
   - points of agreement are listed, and are real ones, not set-ups;
   - if the author learned something from this worldview, it is said;
   - no criticism comes before all three.
4. **Turn and ending.** Check against the worldview note:
   - the turn comes from the reader's criterion in move 2, not from a premise the reader doesn't hold;
   - the concession matches `concession` and passes the value test of `/doxa-split` (no value in the note ranked lower);
   - the ending is an open question about the hard part; honesty test: state the best case for two answers. If only one can be made, the answer is hidden.
   - no policy proposal; at most one fact, sourced.
5. **Report.** For each version: every sentence that fails, which check it fails, and a proposed rewrite. A sentence the ITT subagent flags is a failure unless the user, knowing the worldview, overrules it. Fix only on the user's yes; the article's content belongs to the maintainers who sign it.

**Done when** a fresh ITT run flags nothing in moves 1 and 2 of either version, and steps 3 and 4 pass, **on the final text**. After any fix, re-run steps 2 to 4 on the new version: a verdict on an earlier draft does not count. Record each round's verdict in the PR, the last one on the committed text.

## Checking well

- The subagent in step 2 must not see the turn: knowing where the article goes makes the opening read as a set-up.
- A real holder of the worldview beats any subagent. When the user knows one, suggest asking them; record what they said in the PR.
- Run the same check on the counterpart article, with the same strictness (balance).
