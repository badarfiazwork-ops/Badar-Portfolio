---
name: accessibility-performance
description: WCAG 2.2 AA and loading performance for this portfolio. Use before shipping UI changes and when auditing forms, keyboard use, contrast, images or bundle size.
---
# Accessibility and performance

## Responsibility
The site is usable by everyone and fast on a mid-range phone.

## When to activate
Before shipping any UI, content-image or dependency change.

## Execution
1. Semantics: one h1, ordered headings, landmarks, labels, alt text, skip link.
2. Keyboard: tab through; visible focus; mobile menu opens, closes with Escape; form errors move focus.
3. Contrast: check new colour pairs (4.5:1 text, 3:1 large text and controls).
4. Performance: `npm run build`, then measure the static `out/` folder, not the dev server.
5. Dependencies: justify each new one; prefer none.

## Quality standards
Native elements before ARIA. Report measured numbers; say what was not measured.

## Acceptance criteria
- No WCAG AA failure found in the checks above.
- Every image has dimensions; below-the-fold images load lazily.
- LCP under 2.5s and CLS under 0.1 when measured; otherwise marked unmeasured.
- Typecheck and build pass.
