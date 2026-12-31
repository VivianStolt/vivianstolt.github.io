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
| 2026-12-19 | Hash routing (`/#/about`). | GitHub Pages has no server to send every URL to the app; hash links always work, including deep links. |
| 2026-12-19 | Fonts self-hosted with Fontsource, not loaded from Google Fonts. | Faster, works offline, and no visitor data goes to Google. |
| 2026-12-19 | Panels are solid white, not see-through. | The CV uses white panels, and text contrast stays reliable over the dark parts of the watercolour. |
| 2026-12-19 | A test checks that the text colour tokens meet WCAG AA (4.5:1) on white. | When the Figma design changes the colours, the check fails before a hard-to-read colour goes live. |
| 2026-12-19 | Section labels are written as normal words; letter-spacing, capitals and the colon come from CSS. | Screen readers read "Contact", not "C O N T A C T". |
| 2026-12-19 | Project markdown is compiled by a small Vite plugin of our own (marked + yaml + zod), not a markdown framework. | Validation happens at build time with clear messages, and the output stays a plain static site. |
| 2026-12-19 | New front matter fields: `coverAlt`, `timeline`, `draft`. | Alt text is required for every image; the case study header needs a time range; drafts let unfinished projects wait without showing on the live site. |
| 2026-12-19 | Images with the path `TODO` render as placeholder boxes. | Vivian adds the images later; pages can ship before them. |
| 2026-12-19 | `fi.md` only needs the fields it changes; the rest comes from `en.md`. | Translating a page should not mean copying every field. |
| 2026-12-19 | Projects with no content yet (Kauppojen Kajaani, Finnhouse, flower shop, sport app, BUBA, Wordle) are drafts. Jylhäsauma has no folder yet. | Keeps empty TODO cards off the live site. Jylhäsauma's year is not known. |
| 2026-12-19 | The Projects filter is stored in the address (`?type=code`). | A filtered list can be linked to, and the back button works. |
| 2026-12-19 | "On this page" links scroll with JavaScript instead of `#id` links. | The hash router already uses the `#` part of the address for pages. |
| 2026-12-19 | Previous / next links follow the same order as the Projects page (`order`, then newest). | One order to maintain. |
| 2026-12-19 | Page text (front page now, About and Contact next) lives in typed files in `src/content/pages/`, with an `en` part and an optional `fi` part. | Keeps copy out of components, lets TypeScript catch missing text, and allows images to be imported next to the text. |
| 2026-12-19 | "Need a website?" links to Contact for now. | The Services page is a later step; the link moves there when it exists. |
| 2026-12-19 | Featured projects in a 2 × 2 grid. | Four cards in an automatic grid left one card alone on its own row. |
| 2026-12-19 | No shadows anywhere; clickable panels show a blue border (`--color-hover-border`) on hover. | Vivian's choice: a flatter look, closer to the CV. |
| 2026-12-19 | About uses the CV's two-column layout on wide screens and a reading-order stack on phones. | Matches the CV, and on a phone the story comes before the long skills list. |
| 2026-12-19 | The CV download button is hidden until `cvUrl` is set. | The current CV PDF contains a phone number and references, which stay off the site. |
| 2026-12-19 | The career break has no year in the timeline ("After graduating"). | Its exact dates are not in the facts list. |
| 2026-12-19 | Photo on the About page only; the front page hero is text only. New square photo replaces the CV crop. | Vivian's choice. |
| 2026-12-19 | Page texts translated now; case studies stay English until Vivian writes `fi.md` files. | Page texts are short and built from the facts list; case studies are in her own voice and are her call. |
| 2026-12-19 | `npm run translations` reports gaps instead of failing the build. | Missing Finnish is allowed (English fallback); the report just makes the gaps visible. |
| 2026-12-30 | The background picture can be stirred like ink: moving the mouse is enough, no button needed. Touch screens keep the still picture. The layout stays as it is. | Vivian's choices. On a phone, dragging scrolls the page. |
| 2026-12-30 | The ink is our own small WebGL2 fluid simulation, with no new library. It moves the picture around instead of repainting colours. | The picture stays sharp and can flow back to exactly the original. About 3.5 kB, loaded on the first mouse move. |
| 2026-12-30 | With reduced motion on, or without WebGL2, the background stays a still picture. | Some people feel unwell from moving backgrounds, and the page must work without the effect. |
| 2026-12-30 | Changed: the ink effect runs for everyone with a mouse, also with reduced motion on. Without WebGL2 it is still a picture. | Vivian's choice. Nothing moves until the visitor moves the mouse. |
| 2026-12-31 | Vivian's Figma file "Vivin_Portfolio" is the source of truth for the look. The front page is rebuilt from it in steps 9 to 15. | Her own design replaces the CV placeholder look. |
| 2026-12-31 | The redesign is collected in a `redesign` branch, one step branch at a time, and goes to `main` at the end. | `main` is live, so a half-finished look would be public. |
| 2026-12-31 | Colour names are Primary and Accent. All whites are #F9F9F9. "Keski" is Primary at 40 %, "Vaalein" is dropped. | Vivian's choice: fewer colours and simpler names. |
| 2026-12-31 | Karla for all text (open OFL licence, from Fontsource). VivinFont for big section headings only. | From Figma. Vivian made VivinFont herself and allows publishing it. It has no numbers. |
| 2026-12-31 | Contrast fixes to the Figma colours: text on MY CV and in form fields is full blue, thin blue borders are 70 %, tags are 15 % blue, Accent pink is never a text colour. | The Figma values were below WCAG AA. |
| 2026-12-31 | Buttons are plain squares as in Figma, without the diagonal corner stripe from the brief. | Vivian's choice. |
| 2026-12-31 | The interactive ink background stays exactly as it is, also in the new hero and with reduced motion on. | Vivian is happy with it; the still picture in Figma was only an example. |
| 2026-12-31 | Front page: a Publications section is added, "Need a website?" is removed. No Dribbble anywhere. The language switch stays EN and FI. | Vivian's choices. |
| 2026-12-31 | Open wheel, later step: 60 px gaps, Accent outline, slices shrink by angle only, 5 slices fading 100, 80, 60, 40, 20 %, only an x in the centre, selected slice on the right as in Figma, no filter. | Vivian's answers where `docs/WHEEL_SPEC.md`, CLAUDE.md and Figma differed. |
| 2026-12-31 | The contact form sends through Formspree. | GitHub Pages has no server. |
| 2026-12-31 | The header menu has a see-through, blurred surface behind it. The logo has none. | The ink moves, so dark ink can flow behind the menu and hide the text. Vivian said the logo may blend in. |
| 2026-12-31 | The current page and the chosen language have a pink underline instead of pink text. | Pink text is 2.0:1 against the page colour; AA needs 4.5:1. |
| 2026-12-31 | Publications are listed by the year Springer published them: 2024 (INTERACT 2023) and 2025 (HWID 2024). Small text in that list stays 14 px. | Vivian's correction, checked against the DOI records. The text size is her choice. |
| 2026-12-31 | The hero name is drawn with Vivian's own letter pictures, and the page also has a real `h1`. | Figma's colour fringe effect needs browser features most visitors do not have. |
| 2026-12-31 | The blue tint is part of the portrait file, not a live blend with the background. | Figma blends it with whatever is behind it. Over moving ink the face changed and disappeared. |
| 2026-12-31 | The hero is sized by the height of the view, not by its width. | Vivian's choice: both rows of the name show in full when the page opens, as wide as they fit. |
| 2026-12-31 | The CV is a public PDF, `public/Vivian-Stolt-CV.pdf`, linked from Home and About. | Vivian's updated CV has no phone number and no referees. A fixed file name keeps the link working when she updates it. |
| 2026-12-31 | The round button in the closed wheel goes to the Projects page for now. | Opening the wheel is a later step, and a button that does nothing would confuse visitors. |
| 2026-12-31 | The blue tint of the wheel's pictures is made in the browser, so covers are added as normal colour pictures. | The same cover is used on the Projects page in full colour. |
| 2026-12-31 | On touch screens wider than a phone the project names always show in the wheel. | There is no hover on a touch screen. |
| 2026-12-31 | Phones keep the project cards instead of the wheel for now. | Vivian decides the phone version later. |
| 2026-12-31 | Publications live in one file, `src/content/publications.ts`, used by Home and About. | The two pages had different details. Titles stay in their original language, also in Finnish. |
| 2026-12-31 | Form labels move above the field instead of shrinking inside it. | From the brief. The field keeps its Figma height and the text never overlaps the label. |
| 2026-12-31 | One new colour, a red `--color-error`, only for mistakes in the contact form. | Figma has no error state, and blue text would look like a normal hint. |
| 2026-12-31 | The form has a hidden field that catches spam robots (Formspree's `_gotcha`). | Less spam without a test that visitors must solve. |
