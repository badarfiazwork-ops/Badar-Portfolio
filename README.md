# Badar Fiaz, portfolio

A single-page portfolio built with Next.js, React and TypeScript. It exports to static files.

    npm install
    npm run dev        # local development
    npm run typecheck
    npm run build      # writes the finished site to out/

## Where things are

- `src/content/` holds all text and facts: profile and links, projects, jobs, timeline, skills.
- `src/components/` has one component per section.
- `src/app/globals.css` holds the design system: colour, type and spacing tokens at the top, then one block per section.
- `public/screens/` holds app screenshots in two widths (480 and 840 px).
- `scripts/check.mjs` opens a running copy at five screen sizes and reports overflow, broken images and console errors.

## Settings

Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` before going live, and `NEXT_PUBLIC_FORM_ENDPOINT` to deliver
the contact form directly. `NEXT_PUBLIC_SHOW_GAPS=1` shows dashed notes where content is still missing.
