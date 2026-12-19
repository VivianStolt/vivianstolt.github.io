# Build notes

One short entry per step: what Vivian asked, what was built, what she changed or rejected.

## Step 0: Plan (2026-12-19)
- **Asked:** a quick placeholder portfolio on GitHub Pages, in the style of her CV, using its watercolour background. She wants to present herself as someone who both designs and codes. Images for the projects come later, so leave room for them.
- **Built:** nothing yet. Claude read the CV and the project brief and proposed a folder structure, content model and 7 steps.
- **Vivian decided:** role line "UX/UI Web Developer" (she is applying to Slush but wants to be able to apply broadly); CV style instead of a neutral look; Hive Helsinki since April 2026; the CV photo may be used.

## Step 1: Project base (2026-12-19)
- **Asked:** start step 1.
- **Built:** Vite + React + TypeScript project; `npm run check` (oxlint, `tsc -b`, Vitest, `vite build`); a smoke test; GitHub Actions for checks on every pull request and for deploying `main` to GitHub Pages; `CLAUDE.md` updated with her decisions; this file and `docs/DECISIONS.md`; the watercolour background in `src/assets/`. The page itself is still a one-line placeholder.
- **Changed from the brief:** oxlint instead of ESLint (see `docs/DECISIONS.md`).
- **Vivian changed or rejected:** nothing; she asked to push it. The site went live at vivianstolt.github.io.

## Step 2: Look, layout, header and footer (2026-12-19)
- **Asked:** start step 2 (tokens, CV style, background, header, footer).
- **Built:**
  - `src/styles/tokens.css`: all colours, fonts, sizes, spacing, radii and shadows, copied from the CV.
  - The watercolour as a fixed background layer, with white rounded panels on top.
  - DM Sans (headings) and Roboto (body text), served from the site itself, not from Google.
  - Header: name and role line (link home), Projects, About, Contact, and an EN | FI switch. On phones the switch sits next to the name and the menu goes below.
  - Footer on every page: email, LinkedIn, GitHub, Dribbble.
  - Hash routes (`/#/projects`, `/#/about`, `/#/contact`), a not-found page and a "Skip to content" link.
  - UI strings in `src/i18n/en.json` and `fi.json`; a missing Finnish string falls back to English. The language choice is remembered.
  - Two reusable blocks: `Panel` (white box) and `SectionLabel` (the letter-spaced "C O N T A C T :" label from the CV).
  - Tests: layout and navigation, language switch and fallback, and a contrast test that checks the colour tokens against WCAG AA.
- **Checked:** desktop, 375 px and 360 px wide, English and Finnish, no console errors.
- **Vivian changed or rejected:** _(fill in after review)_
