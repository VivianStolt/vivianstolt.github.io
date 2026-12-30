# How to add a translation

The site is in English and Finnish. English is always complete. Finnish can be added bit by bit: anything not translated yet is shown in English, so nothing ever breaks.

To see what is still missing, run:

```sh
npm run translations
```

There are three kinds of text. Each lives in its own place.

## 1. Buttons, menus and labels

File: `src/i18n/fi.json` (English: `src/i18n/en.json`)

Each line is a key and its text:

```json
"nav.projects": "Projektit",
```

- Copy the key from `en.json` exactly; change only the text after the colon.
- A key that is missing from `fi.json` is shown in English.
- `{count}` inside a text is replaced with a number. Keep it as it is.
- A test fails if `fi.json` has a key that `en.json` does not (usually a typo).

## 2. Front page, About and Contact

Files: `src/content/pages/home.ts`, `about.ts` and `contact.ts`

Each file has an `en:` part and a `fi:` part. Write the Finnish under `fi:` with the same field names. You can leave fields out; they come from English.

```ts
fi: {
  title: 'Minusta',
  story: ['Ensimmäinen kappale.', 'Toinen kappale.'],
},
```

- Lists (in `[ ]`) are replaced as a whole: if you translate `story`, write every paragraph.
- Keep the quotes and commas. `npm run check` tells you if something is off.
- An apostrophe inside a text needs a backslash: `'Vivian\'s'`, or use double quotes around the whole text.

## 3. Projects

File: `src/content/projects/<project>/fi.md`, next to `en.md`

1. Copy `src/content/projects/_template/fi.md` into the project's folder.
2. Write only the fields you want in Finnish (usually `title`, `summary`, `role`, `team`, maybe `timeline`). Everything else, like year, tools and cover, comes from `en.md`. `slug` cannot be changed.
3. Write the whole text in Finnish under the front matter. Use the same images: `![Kuvaus suomeksi](./images/personas.png)`.
4. If you leave the text empty and write only front matter, the page uses the Finnish title and summary with the English text.

While a project has no Finnish text, Finnish visitors see a note that the page is shown in English.

In GitHub's web editor: open the project folder, click **Add file → Create new file**, name it `fi.md`, paste the template, and commit on a new branch.

## Checking

1. `npm run check`: the build stops and names the file and field if a Finnish field has a wrong value.
2. `npm run dev`, then click **FI** in the header.

## Adding a third language later

That needs small code changes (the language list, the language switch, the page files and the project file check). Ask Claude to do it as its own step.
