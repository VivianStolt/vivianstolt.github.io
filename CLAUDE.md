# CLAUDE.md: Vivian Stolt portfolio site

You are helping Vivian Stolt build her portfolio website. Read this whole file before writing any code.

## 1. Goal and deadline

Build a **fast first version** of Vivian's portfolio at **vivianstolt.github.io**. Its first job is a job application to **Slush (UX/UI Designer, fixed term Mar–Dec 2027)**. The application needs **at least two case studies, ideally software or mobile design**. Ship those two case studies first; everything else can come later.

**Positioning (decided 2026-12-19):** Vivian presents herself as a **UX/UI Web Developer**: someone who does both the design and the code. The site must work for the Slush UX/UI application *and* for broader roles where both skills count (front-end, UX engineering, design-minded developer roles). Do not frame her as only a designer or only a developer.

**This is a placeholder version.** Vivian will later design her own look in Figma and replace this one. So the structure, content and components must outlive the styling: keep all visual decisions in design tokens (Section 9) and keep content out of components (Section 4).

The site has two audiences, in this order:
1. **Recruiters and design or development leads** (priority): who Vivian is, how she works, proof in case studies.
2. **Clients** (later): Vivian sells website design and building under her own name. A short services section links from the end of the front page; no booking or payments in v1.

## 2. How we work together

- **Vivian steers, you code.** She reviews every step. This site is also her practice project for working with AI, so keep her in control.
- **Plan before you build.** Start by proposing the folder structure, components and content model in a short plan. Wait for her OK before writing code.
- **One feature per step.** Small commits with clear messages. After each step, tell her what changed and how to check it.
- **Keep a `BUILD_NOTES.md`.** One short entry per step: what she asked, what you built, what she changed or rejected.
- **Never invent facts.** All content about Vivian comes from Section 6. If something is missing, write `[TODO: ...]` and ask her. Do not add metrics, clients, quotes or skills that are not listed.
- **Writing style for site copy:** plain, warm, specific English. Short sentences. No buzzwords ("passionate", "rockstar", "synergy"). No em dashes.

### The working harness (set this up in the first steps)
Vivian wants a repeatable way of working with AI that she can show and reuse. Build it as part of the project:

| Part | What it does |
| --- | --- |
| `CLAUDE.md` (this file) | Project rules. Update it when Vivian changes a decision, and tell her what you changed. |
| `docs/DECISIONS.md` | Decision log: date, decision, why. One line each. |
| `BUILD_NOTES.md` | Step log (see above). |
| TypeScript types for content | The project front matter (Section 4) is a typed schema. The build fails on a missing or wrong field. |
| Automatic checks | Lint (oxlint), `tsc -b`, tests (Vitest) and `vite build` run locally with `npm run check` and in GitHub Actions on every pull request. |
| Workflow | One feature per branch, then a pull request. Vivian reviews it like a school peer review, then merges. Never push straight to `main`. The only exception was step 1, the first commit of the empty repo. |
| Repeatable tasks | Write short how-tos for tasks that repeat: `HOW_TO_ADD_A_PROJECT.md` and `HOW_TO_ADD_A_TRANSLATION.md`. |

The `gh` CLI is not installed on Vivian's machine, so pull requests are opened on github.com unless she installs it.

Later the site gets its own case study, "How I built this site with AI", based on `BUILD_NOTES.md` and `docs/DECISIONS.md`. Keep those logs honest and readable.

## 3. Tech stack (Vivian's choice)

- **React + TypeScript + Vite**, deployed to **GitHub Pages** with a GitHub Actions workflow. Node 24 in CI (`.nvmrc`); Node 22.22 or newer locally.
- Static site only in v1. Vivian has used Node.js and Express, but GitHub Pages cannot run a server, so no backend now. Hosting may move to AWS later, so keep the build portable.
- The existing private repo will be **rebuilt from scratch**. Do not reuse its code unless she asks.
- **Repo setup:** on GitHub Free, Pages only works from a public repo. Plan: rename the old private repo (for example `portfolio-old`) and keep it private, then create a new public `vivianstolt.github.io`. Vivian does the rename herself; never delete, rename or change visibility of a repo without her explicit OK.
- No database and no backend in v1. Project content lives in Markdown files in the repo, not in SQLite.
- Routing: hash router or a 404 redirect, so deep links work on GitHub Pages.
- **Bilingual from the start (EN + FI).** English is the default and is written first. `npm run translations` lists what is not yet in Finnish; `HOW_TO_ADD_A_TRANSLATION.md` explains where each kind of text lives. Put all UI strings and content in per-language files, plus a language switch. Finnish content may be filled in later: fall back to English where Finnish is missing.

## 4. Content model: adding projects without code

Vivian must be able to add a new project page without touching components.

- One folder per project: `src/content/projects/<slug>/`, with `en.md`, optional `fi.md`, and an `images/` folder.
- Front matter per project: `title`, `slug`, `type` (`design` | `code` | `both`), `year`, `role`, `team`, `tools` (list), `summary` (one sentence), `cover`, `featured` (bool), `order`.
- Added in step 3: `coverAlt` (required when `cover` is an image, for alt text), `timeline` (optional, e.g. "Sep 2022 to May 2023") and `draft` (optional; drafts show in `npm run dev` but not on the live site).
- Optional fields (add them to the schema now, even if empty): `skills` (list of design and tech skills used, for filtering and a later skills chart), `repo` (GitHub URL), `demo` (URL or video), `client` (name, only if Vivian allows it), `confidential` (bool: when true, the page must not show designs, screenshots or data).
- `type: both` projects appear under both the Design and the Code filter.
- A project appears in the list automatically when its folder exists. Write a short `HOW_TO_ADD_A_PROJECT.md` explaining this in plain words. Adding a project must also work from GitHub's web editor (copy a template folder, fill in, upload images, commit).
- **Validation:** `build/markdownContent.ts` checks every project file against `src/content/schema.ts` at build start and fails with the file and field name. It also fails on a missing alt text, a missing image file, a slug that does not match its folder, and `# ` headings in the body.
- **Image placeholders:** images are still missing. A missing image (path `TODO`) renders a visible placeholder frame that says what image is expected, so Vivian can add it later by dropping a file into `images/` and changing the path.
- **Blocks, not pages.** Build pages from small, reusable content blocks (hero, text section, image or image grid, project card, call-to-action band). Pages and case studies choose and order blocks; blocks never contain Vivian's copy. This keeps the door open for a later no-code editor (Section 5, Later) and for reusing the blocks on client sites.

## 5. Pages and v1 scope

**v1 (ship first):**
1. **Home** (redesign decided 2026-12-31, follows the Figma frame "Front page"), top to bottom:
   - Hero: the outlined letters VIVIAN STOLT with her blue portrait between them (`src/assets/hero/`), over the ink background. It fills the first view: the name is as wide as possible while both rows show in full. The name is also a real `h1`.
   - About: short intro, READ MORE (to About) and MY CV.
   - Projects: the project wheel with the **4 featured projects** (Kongsberg, Racetrack, Literary Lions Forum, Wärtsilä) and OPEN MORE PROJECTS (to Projects). Project names show on hover and focus, and always for screen readers.
   - Publications: year, linked title, venue, authors, "Show full citation". The list lives in `src/content/publications.ts` and is shared with About.
   - Contact: links and a contact form sent through Formspree (`https://formspree.io/f/mrpkdyzj`).
   - No "Need a website?" band and no footer on this page.
   - **Project wheel:** the closed state is built (`src/blocks/ProjectWheel.tsx`); its round button goes to Projects until the wheel can open. Opening and turning come later as their own step, following `docs/WHEEL_SPEC.md` and the Figma frame "Wheel-Pressed". Where they differ, Figma wins (see `docs/DECISIONS.md`). The mouse wheel must never trap normal page scrolling.
   - Mobile (under about 768 px): a swipeable horizontal carousel instead of the wheel. Ask Vivian before designing the phone version of the hero and the wheel.
2. **Projects**: full list with a filter (All / Design / Code). Grid of cards: cover, title, year, type, a few tags. Later filters (skill, technology, year, search) should be easy to add.
3. **Case study page**: one template rendering the markdown (Section 7). Include a short "On this page" link list and previous/next project links at the bottom.
4. **About**: story, photo, skills, timeline, publications, languages, CV download link (`public/Vivian-Stolt-CV.pdf`; to update it, replace the file and keep the name).
   - Timeline "From industrial design to code": Aalto MA (2021–2023), Wärtsilä design lead (2022–2023), Kongsberg thesis (2023), backpacking career break in Australia and Asia, freelancer (2025–), Hive Helsinki (2026–).
5. **Contact**: email, LinkedIn, GitHub. Also as a footer on every page except Home. No Dribbble (decided 2026-12-31).

**Header** on every page, straight on the ink background: logo with name and role line (links home), Projects, About, Contact, EN | FI switch. The current page and language have a pink underline. Services joins the menu when that page exists.

**Wireframes:** Vivian has low-fidelity wireframes of Home (desktop, wheel open, mobile), Projects, the case study page and Services. If she adds PNG exports to `docs/wireframes/`, follow their layout; the look comes from tokens, not from the grey wireframes.

**Later (do not build unless asked).** Recorded here so v1 does not block them:
- **Services page:** website design and building for small businesses and associations; what she offers (new website, redesign, UX review, Figma prototype); a 4-step process; references (turvavalmennus.fi, Kauppojen Kajaani made at Niocell, Finnhouse); price `[TODO: hourly rate]`; a free 30 min Google Meet booked through a Google Calendar booking page (embed or link); a contact form through a form service such as Formspree, so no backend is needed.
- **Skills chart "Used in my projects":** code languages pulled from the GitHub API at build time by a scheduled GitHub Action (daily) into a JSON file, never from the browser. Design skills counted from each project's `skills` field. Label it as use in projects, not as skill level. Clicking a bar opens Projects filtered by that skill.
- **Live demos:** Go CLI projects (Itinerary Prettifier, Stations Pathfinder, Art Decoder) compiled to WebAssembly and run in the browser; short videos or GIFs of every coding project; maybe one hosted server demo (Literary Lions Forum) with demo data that resets. Team projects only with the team's OK.
- **No-code editor:** a Git-based CMS (Decap or Sveltia) at `/admin`. It needs a small OAuth proxy (for example a Cloudflare Worker), not Netlify.
- **Payments:** Stripe is practised first as a separate project in Stripe's test mode, not in this site.
- **AWS hosting:** static site on S3 behind CloudFront; forms and Stripe webhooks as Lambda functions; Express only if a long-running server is needed (for example demos). Keep the build output a plain static folder so this move is easy.
- **Gitea to GitHub:** school projects live on gitea.kood.tech and the Gitea profile will be removed when school ends. Vivian wants them mirrored to GitHub (check whether the school's Gitea allows push mirrors). Not a site task, but case study `repo` links must point to GitHub.

**Quality bar:** responsive from 360 px up; WCAG AA contrast; real `<button>`/`<a>`; alt text on every image; keyboard navigation; Lighthouse 90+ on performance and accessibility; images compressed and lazy-loaded.

## 6. Facts about Vivian (the only source of truth)

**Identity**
- Vivian Stolt, Espoo, Finland. Email: vivianstolt@outlook.com. LinkedIn: linkedin.com/in/vivianstolt. GitHub: github.com/VivianStolt. (Dribbble is not shown on the site.)
- Role line: **UX/UI Web Developer**. MA in Collaborative and Industrial Design (UX/UI focus), Aalto University, 2021–2023. Software engineering student at Hive Helsinki since April 2026 (project-based, peer-to-peer; no teachers).
- Languages: Finnish (native), English (excellent).
- **Photo:** her square photo (`src/content/pages/images/vivian.webp`) is used on the About page only. The front page has the blue profile portrait from Figma (2026-12-31).
- **Not on the site:** her phone number and her CV references (names and contact details of referees).

**UX skills she has practised:** user research (on-site interviews, field studies, usability testing with real users), user profiles and experience goals, journey mapping, user flows and wireframes, writing specifications and requirements, Figma prototyping, Figma components, variants and design systems, Double Diamond, facilitating workshops, brainstorming sessions and design sprints.

**Technical skills:** Go, JavaScript, TypeScript, Node.js, HTML and CSS, SQL (SQLite), REST/JSON APIs, Socket.IO, Go unit tests, API testing with Postman, Docker, Git, Linux and the command line, database design with ERDs. Hardware: Arduino basics only.

**Publications** (with A. W. Joseph and V. Roto):
- 2024: "Participatory Design Approach to Sustainable Voyage Planning – Case Maritime Autonomous Surface Ships", INTERACT 2023 (Design for Equality and Justice), pp. 388–393. https://link.springer.com/chapter/10.1007/978-3-031-61688-4_38
- 2025: "Futures HCD - Human-Centred Design for Uncertain Future", HWID 2024 (Human Work Interaction Design. Sustainable Workplaces by Design), pp. 20–38. https://link.springer.com/chapter/10.1007/978-3-031-95334-7_2
- 2026: "User Experience Goals for Designing Human-AI Teaming in Industry 5.0", HWID 2026, London (conference paper). https://research.aalto.fi/en/publications/user-experience-goals-for-designing-human-ai-teaming-in-industry-/ Full citation from Vivian: Joseph, A., Roto, V., Stolt, V. User Experience Goals for Designing Human-AI Teaming in Industry 5.0. In: Human Work Interaction Design (HWID 2026): Harmonisation of Human and Machine Intelligence in the 5th Industrial Revolution (5IR) Workplace. University of West London, London, United Kingdom, 17–18 June 2026. 14 pages.

**Work and projects**
- **Freelance UX/UI designer and web builder, own business, 2025–present.** Client websites from Figma to launch on Shopify, WordPress and Framer, with custom HTML/CSS. Long-term client Suomen Turvavalmennus: website (turvavalmennus.fi, OK to show as a reference), brand materials, email campaigns, Google Ads.
- **Niocell (web agency), 2025.** Designed the Kauppojen Kajaani website.
- **Other design work:** Jylhäsauma brand guidelines (client work); Finnhouse website design (volunteer, Finnish League of Legends organisers, 2025); BUBA remote paediatric diagnostics toolkit (Aalto Emerging Designs course, 2021); flower shop website and sport app designed in Figma (2024–2025).
- **UX Researcher, Aalto University / Kongsberg Maritime, 2023** (master's thesis; contract extended from 6 to 8 months).
- **Design Lead, Aalto PdP / Wärtsilä Marine, 2022–2023.**
- **Hive Helsinki coding projects (all completed):** Racetrack Info-Screens, Literary Lions Forum, Movies API, Stations Pathfinder, Itinerary Prettifier, Art Decoder and Art Interface, Wordle (CLI).
- **Career break:** after graduating from Aalto, about half a year backpacking alone through Australia and Asia (Sydney to Cairns, Singapore, Malaysia, Thailand, Laos, Vietnam, Japan), mostly by bus and train.
- **AI use:** the flower shop website and sport app were built with heavy AI help during a web coding course; say so honestly. Their designs are hers.

**Public-facing limits (strict):**
- **Kongsberg:** show the UX process and already-published writing only. **No data, no Figma designs, no screenshots of the system.** Use process descriptions, simple diagrams Vivian approves, and links to the publications.
- **Wärtsilä:** can be shown.
- **turvavalmennus.fi:** can be used as a reference.

## 7. Case study template

Every case study uses the same structure. Keep each section short; recruiters skim.

1. **Header**: title, one-line summary, role, team, timeline, tools.
2. **The problem**: 2–3 sentences.
3. **What I did**: the process as 3–5 steps, each with one image or diagram.
4. **Key insight or decision**: one moment where research changed the design.
5. **Outcome**: what happened, only with facts from Section 6.
6. **What I learned**: 1–2 sentences in Vivian's voice. `[TODO: Vivian writes this]`

**Code projects** use the same template, with these parts in "What I did": what it does, tools and languages, her part in the team, a demo (video, GIF or link, when one exists) and buttons "View on GitHub" and "Try the demo" (only when `repo` / `demo` are set). Hybrid projects (`type: both`) show the design steps and the code parts.

## 8. Case study drafts (use these, mark gaps as TODO)

### A. Kongsberg Maritime: designing for users who don't exist yet (FIRST PRIORITY)
- **Summary:** A task-management concept for autonomous ship operations, a product with no existing users.
- **Role:** UX Researcher (master's thesis). **Team:** Vivian, her supervisor and one colleague, with Kongsberg experts. **Timeline:** 2023, 8 months. **Tools:** Futures Wheel, interviews, Miro, Figma.
- **Problem:** Autonomous ships were still being developed, so nobody had used the planning system yet. The design had to be based on the people who would one day operate it.
- **Process:**
  1. Designed and facilitated a Futures Wheel workshop for Kongsberg experts in Finland and Norway to imagine future situations and problems.
  2. Interviewed maritime professionals in Norwegian harbours about what motivates them, what frustrates them and what makes them feel like heroes at work.
  3. Researched autonomy in other fields, human-automation interaction and the standards the system would need to meet.
  4. Combined both stakeholder groups' insights into user profiles, experience goals, scenarios and user flows, and validated them in a smaller follow-up workshop.
  5. Moved on to wireframes and UI layouts (not shown, confidential).
- **Key decision:** Research suggested gamification to fight boredom during long monitoring shifts. The interviews showed it would not fit these users, at least not fully, so it was not taken as the main approach.
- **Outcome:** Kongsberg extended the contract by two months. Research related to the project was published at INTERACT 2023 and HWID 2024.
- **Images:** `[TODO: approved process diagrams only, e.g. Futures Wheel structure, research synthesis map, journey diagram]`

### B. Racetrack Info-Screens: real-time screens for every role at a racetrack (SECOND PRIORITY)
- **Summary:** A real-time system that lets a racetrack prepare races, control them and keep spectators informed.
- **Role:** UX lead in a Hive Helsinki team project; also coded and reviewed code. **Timeline:** 2026. **Tools:** Figma, Node.js, Socket.IO.
- **Problem:** Races were run with paper lists, radios, stopwatches and flag bearers. The brief asked for an MVP that replaces these with screens for each role.
- **Process:** Vivian defined the personas, user flows and experience goals for seven interfaces with very different users and devices: front desk (desktop), race control (phone, on the move), lap-line tracker (tablet, huge tap targets), and public displays for the leader board, next race, countdown and flags (40–75 inch screens). `[TODO: Vivian confirms the details of the team's process and her part in the code]`
- **Key decision:** `[TODO: one design decision, e.g. lap-line buttons sized for fast tapping]`
- **Outcome:** Completed and passed peer review. Everything updates in real time without polling, and staff screens are protected with access keys.
- **Why it matters for Slush:** it is an event experience for staff and attendees: schedules, live information and screens around a venue. Use this framing only in the summary; do not claim anything not listed.
- **Images:** `[TODO: personas, user flow, Figma screens, photos or GIFs of the working app]`. Vivian has two text-free showcase images of the app (dark "Night race" and light "Beach day", 1600 × 1200) to export as PNG; use one as the cover. The app's own colours are lime green, dark green and near-black, but the portfolio keeps its own tokens.

### C. Wärtsilä Marine: design lead in an engineering team
- **Summary:** Design lead in a ten-person international engineering team; the solution reduced tunnel-thruster drag and led to a Wärtsilä patent.
- **Role:** Design Lead. **Timeline:** Sep 2022 – May 2023 (Aalto PdP course, sponsored by Wärtsilä Marine).
- **Problem:** Tunnel-thruster openings add about 8% resistance to a ship, raising energy use and CO2 emissions. The team developed a way to keep the tunnel partly closed unless it was needed.
- **Vivian's part:** When team dynamics faltered mid-project, she talked with everyone one by one, ran anonymous retrospectives on Miro and organised collaborative workshops and social gatherings.
- **Outcome:** The project ended in a Wärtsilä patent, and Wärtsilä and the team credited her facilitation for keeping the team together.
- **Images:** `[TODO]`

### D. Literary Lions Forum: a full web forum in Go
- **Summary:** A book club forum with accounts, posts, categories, likes and filters.
- **Role:** Developer (Hive Helsinki). **Tools:** Go, SQLite, Docker.
- **What she built:** database designed from an ERD; registration and login; bcrypt-hashed passwords; expiring cookie sessions with UUIDs; posts, comments, categories, likes and dislikes; filtering; Docker image and container.
- **Images:** `[TODO: ERD, screenshots]`
- **Code:** link to the GitHub repo `[TODO: URL]`

### Short entries for the Projects list (no full case study yet)
- **Movies API**: REST API in Go and SQLite with layered architecture, tested with Go unit tests and Postman.
- **Stations Pathfinder**: moves several trains across networks of up to 10,000 stations in as few turns as possible.
- **Itinerary Prettifier**: CLI that turns flight itineraries into customer-friendly text, with strict error handling.
- **Art Decoder and Art Interface**: a text-art encoder/decoder and its Go web interface.
- **turvavalmennus.fi**: website design and build for a long-term client.
- Others from Section 6 as `[TODO]` cards until Vivian adds content.

## 9. Visual design

**Vivian's Figma file "Vivin_Portfolio" is the source of truth for the look (decided 2026-12-31).** It covers the front page. She designs the other pages later; until then they use the new colours and fonts in their current layout. If Figma and this file disagree, ask her.
- **Background:** the ink background below, on every page. **No shadows.** Clickable cards show a blue border on hover.
- **Ink effect (decided 2026-12-30):** moving the mouse stirs the background image like ink in water, and it heals back to the original (`src/background/`). Touch screens and browsers without WebGL2 keep the still image. The effect also runs for visitors who have reduced motion on (her choice). The feel is set with the `--ink-*` tokens. **Vivian is happy with it as it is: do not change it** (2026-12-31).
- **Type:** **Karla** for all text (body 18 px, line height 1.5, letter-spacing 7 %). **VivinFont**, a stencil font Vivian made herself, for big section headings only (`StencilHeading`). It has no numbers and no "&".
- **Colours:** Primary `#0D62B2`, Accent `#F392DE` (highlights only, never text), surfaces `#F9F9F9` (70 % see-through over the ink background), text black. Lighter blues are Primary at 70, 40 and 15 %. Check WCAG AA when combining them.
- **Buttons:** square, 4 px blue frame, capitals. They fill with blue on hover and keyboard focus (250 ms).
- All of this lives in **design tokens** (colors, type scale, spacing, radius, borders) in one file, so the look can change without touching components.
- Match her Figma design exactly, except where contrast must be fixed for WCAG AA.

## 10. Definition of done for v1
- [x] Home, Projects, Case study template, About, Contact work in EN, with FI fallback.
- [ ] Kongsberg and Racetrack case studies complete, with Vivian's approved text and images.
- [x] Adding a project means adding a folder only, and `HOW_TO_ADD_A_PROJECT.md` explains it.
- [ ] New public repo `vivianstolt.github.io`; deployed through GitHub Actions; checks run on every pull request.
- [x] `BUILD_NOTES.md`, `docs/DECISIONS.md`, `HOW_TO_ADD_A_PROJECT.md` and `HOW_TO_ADD_A_TRANSLATION.md` exist and are up to date.
- [ ] Responsive, accessible, Lighthouse 90+.
- [ ] No Kongsberg data or designs anywhere on the site.
