# Worldview articles

Format rules for articles written for one [worldview](../notes/concepts/Worldview.md). Common to both languages; each version also follows its language guide (`es/guide.md`, `en/guide.md`).

Skills: `/doxa-split` (find the soft and hard part), `/worldview-article` (write both versions), `/worldview-check` (Rapoport's rules and the Ideological Turing Test).

## What it is

A short opinion article, not a dialogue. A dialogue puts lines in the reader's mouth that a real holder would not say, and reads as a straw man.

It assumes the reader's context: the premises in the worldview note are not explained. It leads the reader to ask themselves questions until they grant one point.

## Goal: the soft part of the doxa

A [doxa](../notes/concepts/Doxa.md) has a hard part (a thesis the reader will defend) and a soft part (an assumption under it the reader can drop without giving up their worldview). The article aims at the soft part only.

- Productivist. Doxa: "working fewer hours is for the lazy; hours show commitment". Hard part: work 6 hours instead of 8 (not argued). Soft part: the number of hours is not an adequate measure of work.

Find the split with `/doxa-split` (`.claude/skills/doxa-split/SKILL.md`): the soft part passes a value test against the worldview's values and comes from the reader's own criterion. The concession goes in the frontmatter, one line: `concession: <what the reader should grant>`.

Every article breaks the soft part and ends with an open question that raises the hard part, without answering it.

- Productivist: "fine, but something has to be measured."
- **The soft part can be granted without betraying the reader's values.** If granting it means giving up a value in the worldview note, it is the hard part.
- **The question is honest.** No answer already decided and hidden in it. If the author knows the answer they want, it is not open.

No policy proposal, no program. One fact at most, sourced as in any note.

## Three moves

1. **The scene.** Something the reader has lived and that angers them, told so they are right to be angry. Rapoport's rules ([source](../notes/sources/Intuition%20Pumps%20and%20Other%20Tools%20for%20Thinking.md)): state their position so well they would say "Thanks, I wish I'd thought of putting it that way", and list the points of agreement before any criticism.
   - Productivist: the colleague who keeps the chair warm until seven and gets nothing done.
2. **Their criterion.** Ask how they would tell the case apart, in their own vocabulary (taken from the worldview's premises), and let them answer it.
   - "How would you tell the one who really delivers?"
3. **The turn.** It comes by itself: the reader's own criterion rejects the doxa's measure. State it briefly. End on the open question about the hard part, not on a thesis of the author's.
   - Their criterion is results; the warm-chair colleague has the hours. Hours don't separate the two. Then: something has to be measured; if not hours, what?

## Validation

[Ideological Turing Test](../notes/sources/The%20Ideological%20Turing%20Test.md): a real reader of that worldview cannot tell whether moves 1 and 2 were written by one of their own. Check them against the worldview's premises; if one says something its holders would not, rewrite it. `/worldview-check` runs this and Rapoport's rules.

## Balance

Each article has a counterpart for a worldview in tension with it (`npm run worldviews`), on the same topic, aimed at its soft part with the same force.
