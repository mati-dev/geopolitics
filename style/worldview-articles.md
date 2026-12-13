# Worldview articles

Format rules for articles written for one [worldview](../notes/concepts/Worldview.md). Common to both languages; each version also follows its language guide (`es/guide.md`, `en/guide.md`). Order: content first (three moves, checked with `/worldview-check`), style last, then check again on the styled text.

Skills: `/doxa-split` (find the soft and hard part), `/worldview-article` (write both versions), `/worldview-check` (Rapoport's rules and the Ideological Turing Test).

## What it is

A short opinion article, not a dialogue. A dialogue puts lines in the reader's mouth that a real holder would not say, and reads as a straw man.

It assumes the reader's context: the premises in the worldview note are not explained. It leads the reader to ask themselves questions until they grant one point.

## The question

An article starts from a question in dispute, not from a worldview. A question qualifies only if all three hold:

1. **People really argue about it**, in public, in these terms.
2. **There is evidence that makes each side concede something.** If the data only cut one way, it is a lesson, not a dispute.
3. **Both sides argue it at the same level**: both about a fact, a definition, a value or a policy.

Then pick the two worldviews that answer it from opposite sides; each gets one article (see Balance). A question that fails any condition gets no articles.

## Goal: the soft part of the doxa

A [doxa](../notes/concepts/Doxa.md) has a hard part (a thesis the reader will defend) and a soft part (an assumption under it the reader can drop without giving up their worldview). The article aims at the soft part only.

- Productivist. Doxa: "working fewer hours is for the lazy; hours show commitment". Hard part: work 6 hours instead of 8 (not argued). Soft part: the number of hours is not an adequate measure of work.

Find the split with `/doxa-split` (`.claude/skills/doxa-split/SKILL.md`): the soft part passes a value test against the worldview's values and comes from the reader's own criterion. The concession goes in the frontmatter, one line: `concession: <what the reader should grant>`.

Every article breaks the soft part and ends with an open question that raises the hard part, without answering it.

- Productivist: "fine, but something has to be measured."
- **The soft part can be granted without betraying the reader's values.** If granting it means giving up a value in the worldview note, it is the hard part.
- **The question is honest.** No answer already decided and hidden in it. If the author knows the answer they want, it is not open.

No policy proposal, no program. Facts and sources can be several, as long as they all support the one idea (the soft part); each is sourced as in any note. A fact that opens a second idea goes in another article.

## Three moves

1. **The scene.** Something the reader has lived and that angers them, told so they are right to be angry. Rapoport's rules ([source](../notes/sources/Intuition%20Pumps%20and%20Other%20Tools%20for%20Thinking.md)): state their position so well they would say "Thanks, I wish I'd thought of putting it that way", and list the points of agreement before any criticism.
   - Productivist: the colleague who keeps the chair warm until seven and gets nothing done.
2. **Their criterion.** Ask how they would tell the case apart, in their own vocabulary (taken from the worldview's premises). Don't write their answer: follow with a case where their criterion has to apply, and let them see the result.
   - "How would you tell the one who really delivers?"
3. **The turn.** It comes by itself: the reader's own criterion rejects the doxa's measure. State it briefly. End on the open question about the hard part, not on a thesis of the author's.
   - Their criterion is results; the warm-chair colleague has the hours. Hours don't separate the two. Then: something has to be measured; if not hours, what?

## Say it

Not putting words in the reader's mouth does not mean the author says nothing. An article that only asks leaves the idea in the air.

- **The soft part is stated plainly, as the author's claim.** Only the hard part stays open.
- **Order:** case → mechanism (why it happens, one or two sentences) → the concept, named ("presentismo", "the default effect") → the claim. The author may assert; what stays forbidden is stating what the reader thinks or feels.
- **Two questions at most**: the one that asks for the reader's criterion and the closing one.
- **Frame early.** The reader knows what the article is about within the first paragraphs, as in `No tienes toda la información`.
- **State it without announcing the turn.** Say the claim, but don't signal from outside that the reader's view is about to be tested. No framing the reader's belief as "an idea" or "a theory" ("De ahí sale una idea…"), no set-up agreement that waits for its "but" ("acertó en lo más difícil…"), no half concessions that ration a value the reader holds in full ("cuando hace falta"), no grievance bolted on to please them (a public-sector line in a private-office scene). Their view is stated as theirs, in their terms, at full strength; the claim comes after, from their own criterion.
- **Comprehension test** (`/worldview-check`): a reader outside the worldview summarizes the article in one sentence. If the summary is not the `concession`, the article doesn't say it.

## Voice and rhythm

From comparing with the maintainers' own articles (`Por qué no podemos hablar de política`, `No tienes toda la información`):

- **The scene is identifiable, not necessarily real.** The reader has to recognize it as theirs. First person ("Ayer intenté…") when the author lived it; a type or "you" otherwise. Never claim the reader's experience ("everyone has…").
- **Honest, not neutral.** The author may say what they believe, with its hedge ("No creo que sea culpa de nadie", "quizá"), given the article's context. What stays forbidden is saying what the reader thinks or feels. Hiding the author's view behind questions reads as a trap.
- **Explain, don't hammer.** Medium-length sentences; a colon to explain ("no es una pregunta sino varias: …"). No loose fragments ("Un caso inventado."); one short punch sentence per article at most.
- **Name the concept** when there is one, then give the case or the figure.

## Pitfalls

Found by the Ideological Turing Test and the persuasion test on the first articles:

- **Don't tell the reader what they feel or that they're right** ("you're right to be angry"). Show the scene; the reader judges it. Validation from outside reads as talking down.
- **No words in the reader's mouth.** No "you'd say", no written reactions ("ah, right", "fine", "fair enough"), no answer to a question on their behalf. The text forces the thinking with questions and cases; the reader draws the conclusion. If the reader's likely answer matters, build the next case around it instead of quoting it.
- **Their scene, their words.** Use the reader's setting and vocabulary (the bonus and the promotion, not the HR review; "who really works", not "who delivers"), taken from the worldview's premises.
- **No scare quotes or sneers at the reader's values** ("cuts 'for efficiency'" to someone who values efficiency).
- **No "yes, but" concessions** stacked just before the pivot: points of agreement stand on their own.
- **Face the case the doxa is about**, not one the reader already rejects. Beating the colleague who stays late and delivers nothing wins nothing: the productivist despised him already. The doxa is about the one who works fewer hours.
- **The concession has to cost something.** If the reader can grant it and keep the doxa intact ("someone decides, yes: the market"), it is a near-tautology. Found by the persuasion test, not the ITT.
- **Leave out exits that answer the hard part** (e.g. "you can switch jobs, but the next one is the same" leans the closing question).

## Validation

[Ideological Turing Test](../notes/sources/The%20Ideological%20Turing%20Test.md): a real reader of that worldview cannot tell whether moves 1 and 2 were written by one of their own. Check them against the worldview's premises; if one says something its holders would not, rewrite it. `/worldview-check` runs this and Rapoport's rules.

## Balance

Each article has a counterpart for a worldview in tension with it (`npm run worldviews`), on the same topic, aimed at its soft part with the same force. The pair is chosen by the question in dispute: both articles answer the same question at the same `stasis` level (`moves.md`), from opposite sides. Tension in values is necessary but not enough; a pair that concedes at different levels has nothing to join in its synthesis.
