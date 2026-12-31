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
- **Vivian changed or rejected:** nothing; she asked to push the branch.

## Step 3: Content model and project folders (2026-12-19)
- **Asked:** start step 3 (content model, schema, project folders, how-to).
- **Built:**
  - `src/content/schema.ts`: the front matter fields from CLAUDE.md, Section 4, as a typed schema.
  - `build/markdownContent.ts`: a Vite plugin that turns each `en.md` / `fi.md` into page data. The build stops with the file and field name when something is wrong, when an image has no alt text or its file is missing, or when the slug and folder differ.
  - Images with the path `TODO` become placeholder boxes with the description, so pages can go live before the images exist. `[TODO: ...]` notes are highlighted.
  - `src/content/projects.ts`: reads all folders automatically, merges `fi.md` over `en.md` (English fallback), sorts by `order`, and filters by type (`both` counts as design and code). Drafts are hidden on the live site.
  - 15 project folders from the drafts in CLAUDE.md, plus `_template`. Kongsberg, Racetrack, Literary Lions Forum and Wärtsilä are featured. Entries with no content yet are drafts.
  - `HOW_TO_ADD_A_PROJECT.md`, for both a computer and GitHub's web editor.
  - Tests for the schema, the plugin, the template and the real content.
- **Added to the schema:** `coverAlt`, `timeline` and `draft` (see `docs/DECISIONS.md`).
- **Not built yet:** pages that show the projects (step 4).
- **Caught by the new check while building:** a missing pair of quotes in the Racetrack front matter.
- **Vivian changed or rejected:** nothing; she asked to push the branch.

## Step 4: Projects page and case study template (2026-12-19)
- **Asked:** start step 4.
- **Built:**
  - **Projects page** (`/#/projects`): all projects as cards (cover or placeholder, year, type, title, summary, up to four tools). An All / Design / Code filter; "Design + code" projects show under both. The filter is kept in the address (`/#/projects?type=code`), so a filtered list can be shared. The number of shown projects is announced to screen readers.
  - **Case study page** (`/#/projects/<slug>`): header with role, team, timeline, client and tools; "View on GitHub" and "Try the demo" buttons only when `repo` / `demo` exist; notices for confidential projects, drafts and pages not yet in Finnish; an "On this page" list that stays beside the text on wide screens; previous / next project links.
  - New blocks: `ProjectCard`, `ProjectGrid`, `Cover`, `Tag`, `TypeFilter`.
  - Browser tab titles per page.
  - Tests for both pages.
- **Caught by the checks while building:** the grey "Image coming" text on the placeholder background was just under WCAG AA (4.49:1). The placeholder colour was made lighter.
- **Checked:** desktop and 360 px, filter, "On this page" links, previous / next, no console errors.
- **Vivian changed or rejected:** nothing; she asked to push the branch.

## Step 5: Front page (2026-12-19)
- **Asked:** start step 5.
- **Built:**
  - **Hero**: the CV photo on the left (as in the CV), "UX/UI Web Developer", her name and a three-paragraph intro, then "See my projects" and "About me" buttons. The intro is adapted from the CV summary and names both "UX/UI designer" and "web developer", so recruiters searching for either find it.
  - **Featured projects**: Kongsberg, Racetrack, Literary Lions Forum and Wärtsilä as a 2 × 2 grid, with an "All projects" link. The radial wheel is still a later step.
  - **"Need a website?"** band at the end, linking to Contact until a Services page exists.
  - The front page text lives in `src/content/pages/home.ts` (English now, Finnish can be added there).
  - The CV photo as a 27 kB WebP in `src/content/pages/images/`.
  - New blocks: `Hero`, `CtaBand`, `ButtonLink` (the case study buttons now use it too).
  - Tests for the front page.
- **Changed while checking:** the four cards sat in a 3 + 1 layout, so the featured grid became 2 × 2; the photo was made smaller on phones so the name shows on the first screen.
- **Vivian changed or rejected:** asked to remove all shadows and to show a blue border on hover instead. Done: shadow tokens removed; project cards and previous / next links get a 2 px blue border on hover. CLAUDE.md, Section 9 updated.

## Step 6: About and Contact (2026-12-19)
- **Asked:** start step 6.
- **Built:**
  - **About** (`/#/about`), laid out like the CV: the photo, skills (Design and Code) and languages in a side column; the story, the timeline "From industrial design to code" and publications in the main column. On phones the panels stack in reading order: photo, story, timeline, skills, publications, languages.
  - The timeline links Wärtsilä and Kongsberg to their case studies.
  - **Contact** (`/#/contact`): the email as a large mailto link, and cards for LinkedIn, GitHub and Dribbble with a blue border on hover.
  - The text lives in `src/content/pages/about.ts` and `contact.ts`. The photo moved to `src/content/pages/photo.ts` so both pages share it.
  - New blocks: `Timeline`, `TagGroup`, `PublicationList`. `Panel` now passes on attributes such as `aria-labelledby`, so screen readers get section names.
  - The temporary placeholder page is gone: every page in the menu now has real content.
  - Tests for both pages, including one that checks the phone number never appears.
- **Left out on purpose:** the "Download my CV" button stays hidden until there is a CV PDF without the phone number and references (both stay off the site).
- **Vivian changed or rejected:** gave a new, square photo for the About page and asked to take the photo off the front page. Done: the new photo is an 800 × 800 WebP (33 kB); the front page hero is text only.

## Step 7: Finnish version (2026-12-19)
- **Asked:** start step 7 (Finnish skeleton and translation how-to).
- **Built:**
  - Every UI string now has a Finnish version in `src/i18n/fi.json` (brand names such as GitHub stay as they are). The footer place name is now a string too ("Espoo, Finland" / "Espoo").
  - Finnish drafts of the front page, About and Contact texts, in the `fi` part of each file in `src/content/pages/`.
  - `src/content/projects/_template/fi.md`: a Finnish project template that only needs the fields that change.
  - `npm run translations`: lists what is not yet in Finnish (UI strings, page texts, projects). It only reports and never fails.
  - `HOW_TO_ADD_A_TRANSLATION.md`.
  - Tests: the Finnish pages render in Finnish, every UI string is translated, and the Finnish template is valid.
- **Not translated yet:** the case studies. Finnish visitors see them in English with a note; adding `fi.md` to a project folder translates it.
- **Please check:** the Finnish texts are Claude's translation of the English; read them in your own voice.
- **Vivian changed or rejected:** _(fill in after review)_

## Step 8: Ink background (2026-12-30)
- **Asked:** a fluid simulation that starts as the background picture, is stirred with the mouse like ink in water, and slowly heals back.
- **Built:** a small WebGL2 simulation in `src/background/`, with no new library. Touch screens and browsers without WebGL2 keep the still picture.
- **Vivian changed or rejected:** wanted it also for visitors with reduced motion on; tuned the strength and brush size herself (`--ink-strength`, `--ink-radius`). She made the pull request and merged it.

## Step 9: Figma tokens, fonts, buttons and headings (2026-12-31)
- **Asked:** rebuild the front page from her Figma file, plan first. She approved the plan with changes (see `docs/DECISIONS.md`).
- **Built:**
  - `tokens.css` now has the Figma colours, type sizes and button measures. The `--ink-*` tokens and `src/background/` are untouched.
  - Karla replaces DM Sans and Roboto. VivinFont is in `src/assets/fonts/`.
  - New blocks: `StencilHeading` (big section headings) and `Button` (for the form and the wheel). `ButtonLink` and `Tag` are now square, as in Figma.
  - The contrast test also handles see-through colours, and checks borders (3:1).
- **Checked:** `npm run check`, 1440 px and 360 px, English and Finnish, button hover, the ink effect, no console errors.
- **Where to see it:** every page has the new colours and fonts. The front page heading "Featured projects" uses VivinFont. The layout follows in steps 10 to 15.
- **Vivian changed or rejected:** nothing; she asked to commit it.

## Step 10: Header (2026-12-31)
- **Asked:** the header from Figma. She also sent the right years and links for the publications.
- **Built:**
  - The header lies straight on the ink background, over the full width: `Logo` (triangle mark, name, line, role), menu and language switch. It has the Figma sizes at 1792 px and shrinks with the screen.
  - The menu has a light, blurred surface behind it, so it stays readable when dark ink flows under it.
  - Pink underline for the current page and language.
  - Dribbble is gone from the footer, the Contact page and the content files.
  - Narrow screens (under 1024 px): logo and language on the first row, menu on the second. Only until Vivian designs the phone version.
- **Vivian changed or rejected:** nothing; she asked to commit it.

## Step 11: Hero (2026-12-31)
- **Asked:** the hero from Figma, with her own letter pictures and the running ink background.
- **Built:**
  - New block `NameHero`: the letters and the portrait over the ink, across the full width. It fills the first view and scales as one picture. The ink is blurred inside the letters, as in Figma.
  - A real `h1` for screen readers and search engines, and an alt text for the portrait in English and Finnish.
  - Pictures as WebP in `src/assets/hero/`, about 270 kB in total.
  - The old `Hero` block is gone. Its text waits in a white panel under the hero until step 12.
- **Changed while checking:** the live colour blend from Figma hid the face when ink flowed behind it, so the finished colours are now in the picture itself.
- **Vivian changed or rejected:** the hero first followed the width of the page, so the second row was cut off on her screen. She asked for it to follow the height of the view.

## Step 12: About section on Home (2026-12-31)
- **Asked:** the About section from Figma, with READ MORE and MY CV.
- **Built:**
  - New block `IntroSection`: stencil heading, text column and buttons, on a see-through sheet over the ink.
  - READ MORE opens the About page. MY CV opens the CV in a new tab. The About page now has its CV button too.
  - The "Need a website?" band is gone, with its texts and block.
- **Checked:** the CV has no phone number, address or referees.
- **Vivian changed or rejected:** _(fill in after review)_

## Step 13: Project wheel, closed (2026-12-31)
- **Asked:** the closed 2 x 2 wheel from Figma with the 4 featured projects, a round button in the middle and OPEN MORE PROJECTS.
- **Built:**
  - New blocks `ProjectWheel`, `WheelTile` and `WheelCentre`. Sizes, gaps and the round cut are the same as in Figma, and scale with the page.
  - Pictures turn blue by themselves, stay upright and are never mirrored. The project name shows on hover and keyboard focus.
  - Pointing at the round button makes the wheel swing a little, as a hint that it turns. Not with reduced motion on.
- **Waiting for Vivian:** the four cover pictures. Until then the tiles say "Image coming".
- **Vivian changed or rejected:** _(fill in after review)_

## Step 14: Publications (2026-12-31)
- **Asked:** the Publications section from Figma, with Vivian's corrected years, titles and links.
- **Built:**
  - Section on Home: year, linked title, venue, authors with her name in bold, and "Show full citation", which opens the full reference.
  - The About page uses the same list, so its old details without links are gone.
  - On a phone the year is above the title.
- **From Vivian:** the full citation of the 2026 paper. Its author order (Joseph, Roto, Stolt) replaced the order in Figma.
- **Vivian changed or rejected:** _(fill in after review)_

## Step 15: Contact section and form (2026-12-31)
- **Asked:** the Contact section from Figma: links, a form with moving labels sent through Formspree, and a short privacy text.
- **Built:**
  - New blocks `LinkTags`, `FloatingField` and `ContactForm`. Company is optional, the rest must be filled in.
  - Mistakes are explained under the field. While sending, the button says so. After sending, a thank you. If sending fails, the text stays in the fields.
  - The front page has no footer any more. The other pages still have it.
- **Checked with a pretend form service:** no real message was sent. Vivian sends the first one herself.
- **Vivian changed or rejected:** the line around a focused field must not get thicker, and the form must not jump when an error appears. Each field now has an empty line ready for its error.
