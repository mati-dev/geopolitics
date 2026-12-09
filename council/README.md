# Council

Lenses for `/council` and `/spar`. A lens is a tradition of thought used to test a claim: it is not a position this repo holds. Lens files are not published on the site.

## Rules

- **Traditions, not people.** A lens is named after a tradition. Living authors are sources, not voices.
- **Research first.** Every substantive claim cites a source from `## Sources`. The model's memory is not a source. Sources follow the tiers in `CLAUDE.md`.
- **Fidelity.** When a lens is applied beyond its authors' texts (for example, a thinker applied to a specific Spanish law), say so in the output and in the file's fidelity note.
- **Counterweights.** Each lens names the lenses it pulls against in `tension`. A council always includes a counterweight to the leading view.
- **Biological claims about human nature**: tier 1 sources only.

## Adding a lens

1. Pick its tension: the existing lens it pulls against.
2. Research: primary texts, the Stanford Encyclopedia of Philosophy or the field's equivalent, and critics from outside the tradition. Cite every claim.
3. Write `council/<slug>.md` from the template below.
4. Agree it among maintainers before using it.

## Template

```markdown
---
name: <slug>
kind: lens
tension: [<slug>, ...]
anchors: [<authors or schools, in order of weight>]
---

# <Lens name>

<One paragraph: what this lens is for, and the question it asks that its tensions don't.>

## Core commitments

## Characteristic moves

<How the lens works a political question, step by step.>

## Questions it asks

## What it attacks

## Where it's weak

<Main critiques, including from outside the tradition and from its tensions.>

## On determinism

<How the lens engages determinism: social/structural (this repo's lens) and biological. Say where it accepts, rejects or is silent.>

## Misreadings to avoid

## Sources

1. <Author, title, venue, year. URL or DOI. Tier: 1 | 2 | 3.>

## Fidelity note

<Where using this lens means extrapolating beyond its sources. What could not be verified.>
```

Citations in the body: `[n]` pointing to `## Sources`. Quotes stay in their original language, followed by an English translation in brackets when not in English.
