---
name: motion-design
description: Animation and transitions for this portfolio. Use when adding, changing or reviewing movement, hover states, scroll effects or page-load sequences.
---
# Motion design

## Responsibility
Motion that explains or confirms, within DESIGN.md.

## When to activate
Any `animation`, `transition` or scroll behaviour.

## Execution
- CSS only, using `--ease`. No animation libraries.
- State feedback 150–250ms; entrances 500–800ms. Animate `transform` and `opacity` (colour for hover).
- Put new animations inside `@media (prefers-reduced-motion: no-preference)`.
- Keep one orchestrated moment (the hero). Scroll reveals live only in `Motion.tsx` (requested by Badar).

## Quality standards
Content is readable without motion and never waits on it to appear after load.

## Acceptance criteria
- Each animation has a stated purpose.
- With reduced motion, nothing moves and nothing is missing.
- No layout shift and no looping animation.
