# Design system (the only one)

Tokens live in `src/app/globals.css`. This file explains them. Change both together, and only when Badar asks.

## Idea
Badar builds what people see and what is behind it; the notification paths, laid out step by step, show the second. (The migration section and its race are hidden for now.)

## Colour
| Token | Value | Use |
|---|---|---|
| --concrete | #eceee9 | page |
| --ink | #0c0c0c | text, rules, dark blocks |
| --orange | #ff4a17 | signature: highlights, contact. Never small text on light |
| --muted | #4a4d47 | secondary text on concrete |
| --line | #c4c7bf | dividers |

Project worlds, used only inside their own block: Tameer #0b5c80, Health Explorer #1e1a4a,
N24 #e4e1d0, Deep Finance #0e3b2c.

## Type
- Display: Archivo Variable, 800, width 125%, tracking -0.035em.
- Interface (nav, buttons, labels): Archivo at normal width.
- Reading: Newsreader Variable, 17px/1.6, measure under 68ch.
- Scale is restrained: name up to 186px (one line above 760px), project titles up to 116px, section headings up to 60px.

## Layout
`.wrap` max 1440px, gutter `--gutter`. Asymmetric 12-column compositions; each project has its own.
Breakpoints 1080px and 760px. Corners are square.
No project screenshots anywhere (requested by Badar); projects are text, title left and story right.

## Motion
One entrance (the name slides in), and the notification paths fill slowly in a loop (requested by Badar; the one looping animation). Everything else answers an action. CSS first. All of it off under reduced motion.

## Not part of this system
Gradients, glass, glows, card grids, eyebrow labels, emoji icons, custom cursors, animation libraries, UI kits.

The portrait opens in a full-screen viewer that swings in and out with a rotation (requested by Badar); no animation under reduced motion.

Scroll motion (requested by Badar, overrides the single-moment rule): `Motion.tsx` plays headings, rows, tags and the portrait in once, plus a scroll progress bar. No libraries; nothing under reduced motion.
