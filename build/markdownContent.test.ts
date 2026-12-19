import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkAllProjects, ContentError, isProjectFile, parseProjectFile, slugify, toModule } from './markdownContent.ts'

const ROOT = path.resolve(__dirname, '..')
const fakePath = (folder: string, lang = 'en') =>
  path.join(ROOT, 'src', 'content', 'projects', folder, `${lang}.md`)

const valid = (extra = '', body = '## The problem\n\nText.') => `---
title: Test
slug: test-project
type: both
year: 2026
role: Developer
team: Solo project
tools: [Go]
summary: One sentence.
cover: TODO
featured: false
order: 1
${extra}
---

${body}
`

function errorOf(fn: () => unknown): string {
  try {
    fn()
  } catch (error) {
    expect(error).toBeInstanceOf(ContentError)
    return (error as Error).message
  }
  throw new Error('expected a ContentError')
}

describe('parseProjectFile', () => {
  it('accepts a valid file and builds a table of contents from ## headings', () => {
    const parsed = parseProjectFile(valid('', '## The problem\n\nA.\n\n### Step\n\n## What I did\n\nB.'), fakePath('test-project'))
    expect(parsed.meta.title).toBe('Test')
    expect(parsed.toc).toEqual([
      { id: 'the-problem', text: 'The problem' },
      { id: 'what-i-did', text: 'What I did' },
    ])
    expect(parsed.html).toContain('<h3 id="step">Step</h3>')
  })

  it('names every missing or wrong field', () => {
    const source = valid().replace('year: 2026\n', '').replace('type: both', 'type: website')
    const message = errorOf(() => parseProjectFile(source, fakePath('test-project')))
    expect(message).toContain('year')
    expect(message).toContain('type')
  })

  it('rejects unknown fields, to catch typos', () => {
    const message = errorOf(() => parseProjectFile(valid('feature: true'), fakePath('test-project')))
    expect(message).toContain('feature')
  })

  it('requires the folder name and slug to match', () => {
    const message = errorOf(() => parseProjectFile(valid(), fakePath('other-folder')))
    expect(message).toContain('folder')
  })

  it('turns TODO images into visible placeholders', () => {
    const parsed = parseProjectFile(valid('', '![Personas for each role](TODO)'), fakePath('test-project'))
    expect(parsed.html).toContain('class="image-placeholder"')
    expect(parsed.html).toContain('Personas for each role')
    expect(parsed.html).not.toContain('<p><figure')
  })

  it('requires alt text on every image', () => {
    const message = errorOf(() => parseProjectFile(valid('', '![](TODO)'), fakePath('test-project')))
    expect(message).toContain('alt text')
  })

  it('reports image files that do not exist', () => {
    const message = errorOf(() =>
      parseProjectFile(valid('', '![A photo](./images/missing.png)'), fakePath('test-project')),
    )
    expect(message).toContain('missing.png')
  })

  it('requires coverAlt when the cover is a real image', () => {
    const source = valid().replace('cover: TODO', 'cover: ./images/cover.png')
    const message = errorOf(() => parseProjectFile(source, fakePath('test-project')))
    expect(message).toContain('coverAlt')
  })

  it('highlights [TODO: ...] notes', () => {
    const parsed = parseProjectFile(valid('', 'Text [TODO: write this] more.'), fakePath('test-project'))
    expect(parsed.html).toContain('<mark class="todo">[TODO: write this]</mark>')
  })

  it('lets fi.md leave out fields, but still checks the ones it has', () => {
    const fi = '---\ntitle: Testi\n---\n\n## Ongelma\n'
    expect(parseProjectFile(fi, fakePath('test-project', 'fi')).meta).toEqual({ title: 'Testi' })
    const wrong = '---\nyear: "viime vuonna"\n---\n'
    expect(errorOf(() => parseProjectFile(wrong, fakePath('test-project', 'fi')))).toContain('year')
  })
})

describe('the project template', () => {
  it('is valid, so a copied folder only needs its own values', () => {
    const template = path.join(ROOT, 'src', 'content', 'projects', '_template', 'en.md')
    // Check it as if it had been copied to a folder called "my-project", the slug it ships with.
    const copy = path.join(ROOT, 'src', 'content', 'projects', 'my-project', 'en.md')
    expect(() => parseProjectFile(fs.readFileSync(template, 'utf8'), copy)).not.toThrow()
  })
})

describe('the Finnish project template', () => {
  it('is valid as a translation', () => {
    const template = path.join(ROOT, 'src', 'content', 'projects', '_template', 'fi.md')
    const copy = path.join(ROOT, 'src', 'content', 'projects', 'my-project', 'fi.md')
    expect(() => parseProjectFile(fs.readFileSync(template, 'utf8'), copy)).not.toThrow()
  })
})

describe('checkAllProjects', () => {
  it('finds no problems in the real project folders', () => {
    expect(checkAllProjects(path.join(ROOT, 'src', 'content', 'projects'))).toEqual([])
  })
})

describe('helpers', () => {
  it('makes readable ids, also from Finnish letters', () => {
    expect(slugify('Mitä tein: vaihe 1')).toBe('mita-tein-vaihe-1')
  })

  it('only handles project markdown files', () => {
    expect(isProjectFile('/x/src/content/projects/a/en.md')).toBe(true)
    expect(isProjectFile('C:\\x\\src\\content\\projects\\a\\fi.md')).toBe(true)
    expect(isProjectFile('/x/README.md')).toBe(false)
  })

  it('imports local images so Vite can bundle them', () => {
    const code = toModule({
      folder: 'a', lang: 'en', meta: {}, toc: [], cover: './images/cover.png',
      images: ['./images/one.png'], html: '<img src="__CONTENT_IMAGE_0__">',
    })
    expect(code).toContain('import __image0 from "./images/one.png"')
    expect(code).toContain('import __cover from "./images/cover.png"')
  })
})
