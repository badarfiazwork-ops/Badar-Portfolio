---
name: responsive-design
description: Layout across screen sizes for this portfolio. Use when adding or changing layout, grids, type sizes or images, or when something breaks on mobile or tablet.
---
# Responsive design

## Responsibility
Every section reads and works from 320px to 1440px and wider.

## When to activate
Any layout, sizing or image change; any overflow or wrapping bug.

## Execution
- Extend `globals.css`; keep the existing breakpoints (1080px, 700px). Add one only for a proven break.
- Prefer fluid `clamp()`, grid with `minmax(0, …)` and flex wrap over fixed widths and new media queries.
- The hero leader lines depend on `--pw`, `--x`, `--y`: check them after any hero or screenshot change.
- Images: keep the 480/840 pair, `sizes`, and width/height attributes.

## Quality standards
Reading order matches the DOM. No hover-only information. Horizontal scroll only in `.screens`.

## Acceptance criteria
- No page overflow at 320, 390, 820, 1200 and 1440px.
- Controls at least 44px high on touch layouts (inline text links at least 24px).
- Body text never below 14px; 200% zoom stays usable.
