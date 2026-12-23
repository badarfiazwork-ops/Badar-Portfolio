@AGENTS.md

# Frontend skill system

`DESIGN.md` is the only design system and `src/app/globals.css` holds its tokens. `PRODUCT.md` holds product truth.
Read both before any UI work.

## Precedence (highest first)
1. Badar's request.
2. `PRODUCT.md` and `DESIGN.md`.
3. `accessibility-performance` (a failure there blocks shipping).
4. The skill that owns the task.
5. Any other skill's advice.

No skill may introduce a new palette, typeface, spacing scale, library or `design-system/` folder.
Never run ui-ux-pro-max with `--persist` or `--tokens`. A skill that wants a change to `DESIGN.md` proposes it and waits.

## Who owns what
| Skill | Owns | Does not |
|---|---|---|
| frontend-design | visual direction: new sections and requested redesigns, within DESIGN.md | restyle unasked |
| ui-ux-pro-max | looking up UX, accessibility and stack guidance | choose colours, fonts or style |
| impeccable | refining existing UI: critique, polish, layout, typeset, adapt | redesign unasked |
| taste | read-only verdict on distinctiveness and consistency | edit files |
| responsive-design | layout across widths | |
| motion-design | animation and transitions | |
| accessibility-performance | WCAG and loading budgets | |
| browser-testing | independent check of the rendered site | fix what it finds |

## Workflow for UI changes
1. New section or redesign: frontend-design (ui-ux-pro-max for lookups). Small tweak: go to 2.
2. Build, using responsive-design and motion-design where relevant.
3. Refine with impeccable.
4. accessibility-performance, then `npm run typecheck` and `npm run build`.
5. browser-testing, then taste. Fix findings and rerun. Report anything left open.

Small copy or bug fixes need only the typecheck and, if visible, browser-testing.
