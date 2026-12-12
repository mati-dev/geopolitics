---
name: worldview-check
description: Check a worldview article with Rapoport's rules, the Ideological Turing Test and a persuasion test, so a reader of that worldview recognises themselves in it and grants the soft part. Use on any article with a `worldview` field.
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
   - no policy proposal; every fact is sourced and supports the one idea (no fact opening a second one).
   - **no words in the reader's mouth**: list every sentence that answers for the reader ("you'd say", "dirás"), writes their reaction ("ah, right", "fair enough", "vale") or states their conclusion for them. Each one fails; rewrite it as a question or a case.
5. **Comprehension test.** Dispatch a subagent with only the article (no worldview note, no frontmatter `concession`): "Summarize what this article claims in one sentence. Then list what it leaves open." Compare with `concession` and the hard part. If the summary misses the concession, the article doesn't say it (`style/worldview-articles.md`, "Say it"): fix before persuading.
6. **Persuasion test.** Different from step 2: not whether it sounds like one of their own, but whether it convinces. Dispatch a subagent with the worldview note and the **whole** article (both versions), not this conversation. Its task:

   > You hold this worldview; read as an honest, somewhat stubborn reader, and don't concede to be nice. Mark where you nod, where you resist, and where you dig in, quoting the sentences. At the end: what do you now grant, in your own words; what don't you; your strongest comeback. Only then read `concession` in the frontmatter: concedes, partly, or doesn't, and why. Did the closing question feel honest or like a trap? What single change to the argument (not the style) would most raise the chance you concede?

   "Partly" is the usual first result. Look for two failures: the article beats a case the reader never defended (a straw man of the doxa), or the concession costs the reader nothing (a near-tautology the doxa survives). Fix the argument, not the wording. A fix that closes the reader's exit by answering the hard part breaks the honesty test in step 4: raise that with the user instead.
7. **Report.** For each version: every sentence that fails, which check it fails, and a proposed rewrite. A sentence the ITT subagent flags is a failure unless the user, knowing the worldview, overrules it. Fix only on the user's yes; the article's content belongs to the maintainers who sign it.

**Closing**: on the final text, run `/disputed-lines` instead of repeating single runs until one passes. It fixes what every run agrees on and puts the lines the runs disagree on to the user, whose picks are the verdict.

**Done when** a fresh ITT run flags nothing in moves 1 and 2 of either version, steps 3 and 4 pass, and the persuasion test concedes (or the user accepts "partly" with the reason recorded), **on the final text**. After any fix, re-run steps 2 to 6 on the new version: a verdict on an earlier draft does not count. Record each round's verdict in the PR, the last one on the committed text.

## Checking well

- The subagent in step 2 must not see the turn: knowing where the article goes makes the opening read as a set-up.
- A real holder of the worldview beats any subagent. When the user knows one, suggest asking them; record what they said in the PR.
- Run the same check on the counterpart article, with the same strictness (balance).
