# Worldview articles

Rules for articles written for one [worldview](../notes/concepts/Worldview.md). Each article also follows the guide of its language (`style/<lang>/guide.md`; languages in `config.json`). Order: question, split, plan, write, check, style, check again on the styled text.

Skills: `/doxa-split` (soft and hard part), `/worldview-article` (writes the article), `/worldview-check` (critical questions and synthesis).

## What it is

A short opinion article for one prototype reader, not a dialogue. A dialogue puts lines in the reader's mouth that a real holder would not say, and reads as a straw man. No thesis and antithesis inside one article: the dialectic happens across a pair of articles and a short synthesis (see Balance).

It assumes the reader's context: the premises in the worldview note are not explained.

**The author is the opposing worldview**, the other side of the pair, speaking to the reader directly (`tú`). It challenges: first it grants the reader what they are right about, in earnest, then puts in front of them the fact that does not fit. No neutral narrator describing both camps ("quien cree que sí… quien cree que no").

## The question

An article starts from a question in dispute, not from a worldview. A question qualifies only if all three hold:

1. **People really argue about it**, in public, in these terms.
2. **The literature makes each side concede something.** Judged on the state of the evidence (see Evidence first), not on one study found for each side. If the literature cuts one way, it is a lesson, not a dispute.
3. **Both sides argue it at the same level** (`stasis`, below).

Then pick the two worldviews that answer it from opposite sides; each gets one article. A question that fails any condition gets no articles.

## Evidence first

Gather the evidence for the question before assigning sides, so the pair cannot be built from one convenient finding per side. The question note's `## Evidence` records the state of the literature:

- **Reviews and meta-analyses first**, then the main estimates, each with its scope.
- **Where it agrees, where it depends on measurement, where it leans.** If most estimates point one way, say so.
- **Counter-evidence searched** for each estimate and recorded, including "none found".

Concessions are drawn from that record. No fixed number of sources per article: each finding an article rests on comes with its strongest rival estimate, or with the review that places it in its literature. A finding the literature treats as a minority reading is presented as one.

## Findings and mechanisms

Before planning a pair, read what the vault already holds around the question: its `finding` notes (`notes/findings/`, each with its scope) and its rival `mechanism` notes (`notes/mechanisms/`), and those of the questions it leads to and comes from.

- A concession is a finding the reader's worldview has to concede (`conceded_by`). State it no wider than its `scope`.
- The hard part usually sits where mechanisms compete: findings support more than one, or none settles it. Say which mechanism each side relies on (`held_by`).
- Whether a finding counts for or against a mechanism is each worldview's reading (`## Readings` in its note), not a property of the finding. Where the two sides read the same finding differently, that is part of the hard part.
- A finding shared with a neighbouring question links the pair to that question's articles; use it instead of a new source.
- A fact the article needs that has no finding note gets one first.
- A factor (`depends_on`) shared with mechanisms of other questions is a thread between them: check how each side reads it in its worldview note before using it.

## Stasis

Where the disagreement sits. Frontmatter `stasis`.

- `fact`: does it happen?
- `definition`: what is it, what counts as it?
- `quality`: is it good or bad, how much does it weigh?
- `policy`: what should be done?

The soft part usually sits at `fact` or `definition`, the hard part at `quality` or `policy`. The article stays at its level: an article at `fact` does not argue `policy`.

## Goal: the soft part of the doxa

A [doxa](../notes/concepts/Doxa.md) has a hard part (a thesis the reader will defend) and a soft part (an assumption under it the reader can drop without giving up a value of their worldview). The article aims at the soft part only. Find the split with `/doxa-split`. Frontmatter `concession`: one line, what the reader should grant.

- **As large as possible** while it passes the value test. A concession the reader can grant and keep the doxa intact is a near-tautology.
- **Scoped to its evidence**: country, period and group of the data, no wider.
- The article ends with an open question that raises the hard part, without answering it. The question is honest: the best case for at least two answers can be made.

No policy proposal. Several facts and sources are fine if they support the one idea; a fact that opens a second idea goes in another article.

## Audience

The worldview note is the audience (Perelman's particular audience): its premises and values are what the article may use as given. The doxa is the target, never a starting point. Anything outside the premises, and every fact, needs a source.

## Moves

Frontmatter `move`. One per article. Each has critical questions (Walton); `/worldview-check` answers them.

Every move opens with a scene the reader recognises and that gives them reason: the first blow is granting it. Rapoport's rules ([source](../notes/sources/Intuition%20Pumps%20and%20Other%20Tools%20for%20Thinking.md)): state their position so well they would say "Thanks, I wish I'd thought of putting it that way", and list real points of agreement before any criticism.

### Dissociation

Split a notion the reader uses as one into two: what it looks like and what it is (Perelman). Example: hours as presence vs hours as work done.

1. Does the reader already hold both terms as distinct values, or does the article have to sell one?
2. Does a case pull the terms apart, with everything else held equal?
3. Is it the reader's own criterion that picks one term over the other?
4. Does the reader keep the value they attach to the term that loses?
5. Does the article admit where the split is hard to make in practice?

### Enthymeme

A premise the reader holds, plus a fact, gives a conclusion the reader did not expect.

1. Is the premise in the worldview note, stated as the reader would state it?
2. Is the fact sourced, and does it cover the conclusion's scope (place, time, group)?
3. Are alternative explanations admitted, without the article choosing one?
4. Is the conclusion no wider than the fact?

### Elenchus

Two beliefs the reader holds, shown to collide in one case ([immanent critique](../notes/concepts/Immanent%20critique.md)).

1. Does the reader hold both beliefs, in these terms?
2. Does the case really force a choice between them, or is there a reading that keeps both?
3. Does the article leave the choice to the reader?

## Say it

- **The soft part is stated plainly, as the author's claim.** Only the hard part stays open.
- **Order:** case → mechanism (one or two sentences) → the concept, named → the claim.
- **Two questions at most**: the one that asks for the reader's criterion, in the reader's own frame (not the critic's), and the closing one.
- **Frame early**: the reader knows what the article is about within the first paragraph.
- **Estimates belong to their authors**: "the study estimates", not a bare fact.
- **Don't announce the turn.** No framing the reader's belief as "an idea" or "a theory", no agreement that is only a set-up (what the author grants must stand on its own), no half concessions that ration a value the reader holds in full.

## Voice

From the maintainers' own articles (`Por qué no podemos hablar de política`, `No tienes toda la información`):

- **The scene is identifiable, not necessarily real.** First person when the author lived it; a type or "you" otherwise. Never claim the reader's experience ("everyone has…").
- **Partisan, not neutral.** The author speaks as the opposing worldview and says what it believes ("lo que no me creo es…"). It may cite the reader's public position as theirs ("la IA nos dará tiempo, dicen"); forbidden: stating what the reader privately thinks or feels ("tú piensas que…"), or telling them they are right to feel it.
- **Direct.** Short paragraphs, the fact as a challenge ("¿Dónde está el resto?"), no throat-clearing, no explaining the method to the reader.
- **No words in the reader's mouth.** No "you'd say", no written reactions ("ah, right", "fair enough"), no answering for them. If their likely answer matters, build the next case around it.
- **Their setting and vocabulary**, from the worldview's premises. No scare quotes or sneers at their values.
- **Face the case the doxa is about**, not one the reader already rejects.
- **Challenge, don't sneer.** The fact does the challenging. No insults, no sarcasm about the reader's values.

## Balance and synthesis

Each article has a counterpart: the article for the other side of the same question, at the same `stasis`, with the same force. Without it the PR says the counterpart is pending.

Once both exist, a short synthesis piece joins them (frontmatter `synthesis`: links to both articles). It opens with the balance of the evidence, as the question note records it: what most of the literature finds, where the result depends on how it is measured, and where it leans. If it leans to one side, the synthesis says so; the pair being symmetrical does not make the evidence symmetrical. Then it places each concession in that balance, with its scope and a link, and leaves each side's hard part open. It may end on the question where the two hard parts meet, listing each side's answer without starting from one side's premise.

- Not a third argument: no facts beyond the question note's Evidence, no thesis beyond it.
- Never a tally of one finding per side ("dos datos, uno de cada lado"), and no narrating the method ("lo concede el X"): the reader gets the evidence, not how the pair was built.
- A punchy opening that answers a hard part ("La jornada no baja sola…") fails.
- When findings have different scopes (one industry, a whole country), keep them apart and don't merge them under one verb.

Critical questions:

1. Does the stated balance match the question note's Evidence, not just the two articles?
2. Would each side recognise its concession as stated, and where it sits in the literature?
3. Does any joint statement follow from the evidence, and from nothing else?
4. Are both hard parts open, with neither side's answer favoured?
