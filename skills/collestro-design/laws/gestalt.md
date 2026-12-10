# Gestalt Principles — Field Reference

Part of `collestro-design`. Perceptual grouping rules that predict how people parse a layout before they read it.

## Table of contents

1. [Background](#background)
2. [Proximity](#proximity)
3. [Similarity](#similarity)
4. [Continuity](#continuity)
5. [Closure](#closure)
6. [Common fate](#common-fate)
7. [Figure and ground](#figure-and-ground)
8. [Symmetry and order](#symmetry-and-order)
9. [Common region](#common-region)
10. [Uniform connectedness](#uniform-connectedness)
11. [Prägnanz](#prägnanz)
12. [Past experience](#past-experience)
13. [Focal point](#focal-point)
14. [Cue strength ranking](#cue-strength-ranking)
15. [Worked layout audit](#worked-layout-audit)
16. [Review checklist](#review-checklist)

## Background

Gestalt psychology (Wertheimer, Koffka, Köhler; Berlin school, early 20th century) holds that perception organises parts into wholes by innate rules. The principles below are descriptive regularities from perception research, not UI rules; they become design guidance when used to predict what a person will group together.

Palmer (1992) added common region, and Palmer and Rock (1994) added uniform connectedness. "Focal point" and "past experience" appear in many design texts; treat them as practical heuristics rather than formal laws.

## Proximity

**Rule.** Near things group.
**Use.** Control grouping with spacing before adding borders or colour.
**Test.** In a form, the label must be closer to its own field than to any other field.
**Failure.** Uniform spacing makes groups ambiguous; icon-and-text pairs with a wide gap read as separate items.
**Numbers.** A useful ratio: inter-group gap at least twice the intra-group gap.

## Similarity

**Rule.** Alike things group.
**Use.** One style per role: links, primary actions, tags, errors.
**Test.** Convert to grayscale; roles should survive through shape, weight, and size.
**Failure.** Decorative elements styled like controls; controls styled like text.

## Continuity

**Rule.** The eye follows smooth lines and continues along a path.
**Use.** Align elements on a common edge or baseline so the eye travels down a column; use steppers and timelines with a continuous line.
**Test.** Trace the reading path with a finger; does it break?
**Failure.** Staggered alignment that creates unintended diagonal paths; a carousel whose cut-off card is the only continuity cue and is missing.

## Closure

**Rule.** The mind completes incomplete shapes.
**Use.** Icons and logos can be drawn with gaps; partially visible cards signal scrollable content.
**Test.** Show a half-visible next item on horizontal lists.
**Failure.** Relying on closure for essential meaning (a dotted outline that screen magnifiers drop); gaps so large that the form is not completed.

## Common fate

**Rule.** Things that move together are grouped.
**Use.** Animate related items together; stagger deliberately when you want separation.
**Test.** When a panel opens, do its children move as one unit?
**Failure.** Elements in a group animating with different easings, so they appear detached.
**Accessibility.** Respect `prefers-reduced-motion`; provide a non-motion cue for grouping.

## Figure and ground

**Rule.** The eye separates a subject (figure) from its background (ground).
**Use.** Dialogs over scrims, cards over surfaces, text over solid fields; keep contrast between figure and ground.
**Test.** Does a modal clearly read as the figure? Does the page behind recede?
**Failure.** Ambiguous figure/ground (negative-space logos are fine as art, poor as navigation); text over busy images without a scrim.

## Symmetry and order

**Rule.** Symmetrical, ordered elements read as one unit and are perceived as stable and ordered.
**Use.** Mirror layouts for balanced components; grids for repeated content.
**Test.** Remove one border; does the grid still read?
**Failure.** Forced symmetry in content that is not equivalent; heavily centred pages with long text.

## Common region

**Rule.** Things inside the same enclosed area group.
**Use.** Cards, panels, tinted sections.
**Test.** Squint: do the boundaries match the information groups?
**Failure.** Nested borders; enclosing unrelated items to fill space.

## Uniform connectedness

**Rule.** Elements connected by a line or shape are perceived as related, more strongly than by proximity or similarity.
**Use.** Connect steps in a flow, link nodes in a diagram, join a tab to its panel.
**Test.** In a diagram, can you tell from lines alone what is related?
**Failure.** Connector lines that cross unrelated items; decorative lines implying false relations.

## Prägnanz

**Rule.** Complex scenes are resolved into the simplest interpretation.
**Use.** Simple, regular forms; grid alignment; a limited palette.
**Test.** Five-second test: what do people say the page is?
**Failure.** Layouts that permit several equally simple readings.

## Past experience

**Rule.** Prior experience shapes grouping and interpretation (a magnifying glass means search).
**Use.** Prefer conventional icons and patterns; label unfamiliar ones.
**Test.** Ask five target users what each icon means.
**Failure.** Culturally specific metaphors (mailbox, floppy disk) that new users never learned.

## Focal point

**Rule.** The element that stands out captures attention first.
**Use.** One focal point per view: size, contrast, colour, isolation, or motion.
**Test.** Eye-tracking or first-click on a mock.
**Failure.** Several competing focal points; focal point on decoration.

## Cue strength ranking

When cues conflict, the stronger cue usually wins. Approximate ordering from research on grouping strength:

1. Uniform connectedness (lines, shared shape)
2. Common region (enclosure)
3. Proximity
4. Similarity (colour, shape, size)

Use the weakest cue that does the job. If proximity is enough, do not add a border.

## Worked layout audit

**Scenario.** A product card contains an image, title, price, rating, and a "Add to basket" button. Users misread the rating as belonging to the next card.

**Diagnosis.** The gap under the rating (16 px) equals the gap between cards (16 px); proximity is ambiguous.

**Fix.**
1. Reduce inner spacing to 8 px; increase card gap to 24 px.
2. Give each card a common region (a tinted surface) only if the ratio fix is insufficient.
3. Re-test with a squint view.

**Result to check.** In a five-second test with the title masked, can participants still match each price to its image?

## Review checklist

- [ ] Intra-group spacing is smaller than inter-group spacing by a clear ratio.
- [ ] Each role (link, primary action, tag, error) has one consistent style.
- [ ] Containers match information groups; no nested boxes without a reason.
- [ ] There is a single focal point on each view.
- [ ] Grouping survives grayscale and 200% zoom.
- [ ] Motion grouping is consistent and has a reduced-motion equivalent.
- [ ] Icons are conventional or labelled.
