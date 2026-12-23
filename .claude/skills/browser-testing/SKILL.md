---
name: browser-testing
description: Independently validate the rendered portfolio in a real browser. Use after UI changes, before commits or deploys, and for visual or console bugs.
context: fork
---
# Browser testing

## Responsibility
Verify what renders. Do not trust the source or the author's description, and do not fix anything.

## When to activate
After any visible change and before shipping.

## Execution
1. Use a running server (`curl -sI http://localhost:3000`), or start `npm run dev` and stop only what you started.
2. Run:
   `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/check.mjs http://localhost:3000 "${TMPDIR:-/tmp}/portfolio-shots"`
3. Open every screenshot. The script's numbers miss overlap, clipping and misaligned leader lines.
4. With a short playwright-core script, exercise the mobile menu, nav anchors, and empty and invalid form submits.
   Do not send a real message.

## Quality standards
Each finding gives viewport, steps, what was seen and what was expected.

## Acceptance criteria
- All five sizes: overflow 0, broken images 0, no console errors (dev-only notices listed separately).
- Screenshots were viewed.
- Menu, anchors and form validation behave.
- Result is `pass` or `fail`, with anything untested named.
