# Decisions

One line per decision: date, decision, why. Newest at the bottom.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-19 | Stack: React + TypeScript + Vite, static site on GitHub Pages, deployed by GitHub Actions. | Vivian's choice. Static output keeps a later move to AWS (S3 + CloudFront) easy. |
| 2026-12-19 | Role line "UX/UI Web Developer". | Vivian wants to apply to Slush (UX/UI) and also to roles where both design and code count. |
| 2026-12-19 | Placeholder look follows her CV: watercolour background, white rounded panels, DM Sans + Roboto, #393737 / #0759AA / #706F6F. | Vivian asked for the CV style instead of a neutral look. Everything stays in tokens so her Figma design can replace it. |
| 2026-12-19 | Hive Helsinki start date is April 2026. | Confirmed by Vivian (the CV says 1/2026). |
| 2026-12-19 | The CV photo may be used on the site. Phone number and CV references stay off the site. | Vivian allowed the photo. Phone and referees' details are private. |
| 2026-12-19 | Step 1 committed straight to `main`; every later step goes through a branch and a pull request. | A pull request needs an existing `main` branch to merge into. |
| 2026-12-19 | Lint with oxlint instead of ESLint. | It is the linter the current Vite template ships with and it is much faster. The checks are the same kind (lint rules for React and TypeScript), and ESLint can be swapped in later. |
| 2026-12-19 | Tests with Vitest + Testing Library (jsdom). | Same config as Vite, so no extra build setup. |
