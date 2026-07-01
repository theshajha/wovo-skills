---
name: visual-explainer
description: Turn a long-form source — an article, essay, report, paper, or thread — into a single self-contained HTML page that makes the argument visual. Charts carry the claims, diagrams carry the structure, prose shrinks to captions. Use whenever the instinct is to just prettify the text — turning a wall of prose that is really data into an infographic or visual explainer.
---

# Visual Explainer

## Overview

A visual explainer **re-explains** a source; it does not reformat it. The reader should *understand the argument by looking* — charts carry the claims, diagrams carry the structure, and prose shrinks to captions and connective tissue.

**Core principle:** answer two questions the source often buries — **"What does this actually mean?"** and **"What happens if it's true?"** — and make the answers *visual*.

**The one test:** point at each major claim and name the chart that carries it. If a claim survives only as a nicer-looking paragraph, you built a reading layout, not an explainer — start over on that section.

## The failure this prevents

Given "make this article into nice HTML," the default is to keep every paragraph and add fonts, measure caps, and a quiet pull-quote. The result is *more* polished text and *zero* new understanding — often worse than the original, because length now masquerades as depth. That is the failure. Catch yourself doing it.

## Method

1. **Read for the argument, not the words.** Extract, in your own notes: the thesis · the load-bearing claims · every concrete number · the structure of each part (sequence / taxonomy / comparison / process / math / timeline / cast of actors) · and the "so what / what next." You are building a *model*, not a transcript.

2. **Map each piece to a visual form** (see table). Most paragraphs collapse into one chart row or one diagram node. If a section maps to nothing visual, it is probably context — cut it to a sentence.

3. **Research around it — this is what makes it an explainer, not a summary.** The source rarely contains its own most interesting frame: the precedent, the "why now," the people and money behind it, the number it's quietly compared against. Spend real search budget. Weave in 1–3 *sourced* external insights that recast the material. Dispatch parallel research agents and demand sources + confidence.

4. **Design it as a unique piece.** There is **no fixed HTML template** — each explainer earns its own layout, palette rhythm, and signature. **Strongly recommended companion: the `frontend-design` skill** for the design craft and the anti-default discipline (`npx skills add anthropics/skills --skill frontend-design` if you don't already have it). If the project ships a design system, build on its tokens/type instead of re-deriving.

5. **Build hand-rolled, zero-dep, single-file.** Inline SVG and CSS for every chart — no chart libraries. One self-contained `.html` so it publishes cleanly (email, anywhere). See `visual-vocabulary.md` for device recipes (threshold curve, two-lever gauge, pipeline, timeline, archetype grid, stat ledger, life-bar, risk bars, quadrant) — starting points to redesign, not snap together.

6. **Add the honesty layer.** A visual makes a claim feel like fact, so guard it: label source-asserted figures (`per <source>`), separate *your* analysis from the source's words, give uncertainty its own quiet treatment, and end with a real **"read this as a bet" / caveats** section. Always attribute: author, original title, canonical link; mark independent/unaffiliated when it is.

7. **Run the render→critique gate.** Do not present an un-rendered explainer. Use `screenshot.mjs` (serve the file, capture light + dark + mobile, *look at the images*, fix, re-render). The gate is part of `frontend-design` — honor it.

8. **Publish.** It's one self-contained file — publish it anywhere. To keep it in a versioned, private-by-default library with a shareable link, use the `wovo` skill (or `npx @gowovo/wovo deploy <file>`); publish `public` when the point is a shareable link.

## Content → visual form

| In the source | Reach for |
|---|---|
| A pile of statistics | Stat cards + one anchor visual (don't list — rank and frame) |
| A rate, threshold, or formula | A plotted curve with the threshold line marked |
| "X alone fails; X+Y works" | Side-by-side gauges against a shared target line |
| A taxonomy / list of mechanisms | Numbered catalog entries (mono index · term · one line) |
| Before vs. after, old vs. new | Diptych with an arrow between |
| A multi-step plan or capital flow | Pipeline of nodes with hand-off arrows |
| A lineage / "they've done this before" | Horizontal timeline, the present node lit |
| A cast of funders / partners / actors | Grid grouped by *role or archetype*, not logo soup |
| "Funded by no one / falls in a gap" | 2×2 positioning map with the subject in its corner |
| A relative-risk / multiplier list | Horizontal bars, severity-colored, value in mono |
| Long-term / uncertain consequences | Two columns: measurable vs. hard-to-quantify |

## Common mistakes

| Trap | Reality |
|---|---|
| "The prose is already good, I'll just style it" | That *is* the failure mode. Prose is the input; charts are the output. |
| Skipping research | A summary restates; an explainer reframes. The frame usually comes from outside the source. |
| Decorative charts | A chart must carry a claim. If deleting it loses no meaning, it was decoration. |
| Shouting one giant stat | Importance comes from framing and ranking, not 200px type. |
| Inventing precision | If you can't source the exact stacking/number, mark the visual "illustrative" and keep only the real anchor figure. |
| Laundering source stats as fact | Label them `per <source>`; different denominators usually exist. |
| Reusing one layout for every piece | Each explainer is a unique design. Reuse the *method* (this skill), never the markup. |

## Red flags — you're drifting back to a reading layout

- You've kept more than ~3 consecutive paragraphs with no visual between them.
- A section is "the part where I explain X in text."
- You haven't opened a browser/search tab to research beyond the source.
- Every claim is a `<p>`; none is an `<svg>`.
- You're about to present without having screenshotted it.

**Any of these → stop and re-map that section to a visual.**
