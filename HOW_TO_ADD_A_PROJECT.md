# How to add a project

Every project is one folder in `src/content/projects/`. When the folder exists, the project shows up on the site by itself. You never need to touch the code.

```
src/content/projects/
  my-project/
    en.md        the English text (required)
    fi.md        the Finnish text (optional, see HOW_TO_ADD_A_TRANSLATION.md)
    images/      the pictures for this project
```

## On your computer

1. Copy the folder `src/content/projects/_template` and rename the copy, for example `my-project`. Use lowercase letters, numbers and dashes only.
2. Open `en.md` in the new folder and fill in the fields between the two `---` lines. The notes after `#` tell you what each field is.
   - `slug` must be the same as the folder name.
   - Keep `draft: true` while you write. Drafts show only on your own computer (`npm run dev`), not on the live site.
3. Write the text under the headings. Every `## ` heading becomes a link in the "On this page" list.
4. Run `npm run check`. If something is missing or wrong, the message says which file and which field.
5. When it is ready, set `draft: false`, commit on a new branch and open a pull request.

## In GitHub's web editor (no computer needed)

1. Open the repository on github.com and go to `src/content/projects/_template/en.md`.
2. Copy all of its text.
3. Go back to `src/content/projects/`, click **Add file → Create new file** and type the name `my-project/en.md`. Typing the `/` creates the folder.
4. Paste the text, fill in the fields, and set `slug: my-project`.
5. Click **Commit changes**, choose **Create a new branch**, and open a pull request. The checks on the pull request tell you if a field is wrong.
6. To add images, first make the folder: in `my-project`, click **Add file → Create new file**, type `images/.gitkeep` and commit it to your branch. Then open `images`, click **Add file → Upload files** and drag the pictures in. Uploads go into the folder you are in.

## Images

- **No image yet?** Write `TODO` as the path. The page shows a placeholder box with your description:
  `![Personas for each role](TODO)`
- **Have the image?** Put it in the project's `images/` folder and change the path:
  `![Personas for each role](./images/personas.png)`
- The text in the square brackets is the alt text that screen readers read. It is required: the check fails without it.
- To add a caption under the image, put it in quotes after the path:
  `![Personas for each role](./images/personas.png "Three of the seven personas")`
- **Cover image** (the picture on the project card): set `cover: ./images/cover.png` and describe it in `coverAlt`.
- Keep images small: export PNG or JPG at most 1600 px wide, or use WebP.
- **Confidential projects** (`confidential: true`, like Kongsberg): only diagrams you have approved. No designs, screenshots or data.

## Notes to yourself

Write `[TODO: what is missing]` anywhere in the text. It is highlighted on the page, so it is easy to find before you publish.

## All fields

| Field | Required | What it is |
| --- | --- | --- |
| `title` | yes | Project name shown on the card and page |
| `slug` | yes | Same as the folder name; used in the page address |
| `type` | yes | `design`, `code` or `both` (both shows under both filters) |
| `year` | yes | A number, e.g. `2026` |
| `role` | yes | What you did |
| `team` | yes | Who you worked with, or `Solo project` |
| `tools` | yes | A list, e.g. `[Figma, Go]`; may be empty `[]` |
| `summary` | yes | One sentence |
| `cover` | yes | `./images/cover.png` or `TODO` |
| `coverAlt` | when cover is an image | One sentence describing the cover |
| `featured` | yes | `true` puts it on the front page |
| `order` | yes | Smaller numbers come first |
| `timeline` | no | Longer time text, e.g. `Sep 2022 to May 2023` |
| `skills` | no | A list of design and tech skills, for filters later |
| `repo` | no | GitHub address; shows a "View on GitHub" button |
| `demo` | no | Demo or video address; shows a "Try the demo" button |
| `client` | no | Client name, only if the client allows it |
| `confidential` | no | `true` means no designs, screenshots or data |
| `draft` | no | `true` hides it from the live site |
