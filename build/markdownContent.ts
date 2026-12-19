/**
 * Vite plugin: turns project markdown files (src/content/projects/<slug>/en.md, fi.md)
 * into JavaScript modules the app can import.
 *
 * It also guards the content. The build fails with a clear message when:
 * - the front matter is missing a field or has a wrong value (see src/content/schema.ts)
 * - the folder name and the slug do not match
 * - an image has no alt text, or its file does not exist
 *
 * Images whose path is TODO become visible placeholders, so pages can ship before the images.
 */
import fs from 'node:fs'
import path from 'node:path'
import { Marked, type Tokens } from 'marked'
import type { Plugin } from 'vite'
import { parse as parseYaml } from 'yaml'
import { IMAGE_TODO, projectSchema, translationSchema, type TocEntry } from '../src/content/schema.ts'

const PROJECT_FILE = /\/src\/content\/projects\/([^/]+)\/(en|fi)\.md$/
const LANGUAGES_WITH_FULL_SCHEMA = new Set(['en'])

export class ContentError extends Error {
  constructor(file: string, problems: string[]) {
    super(
      `\nProject content error in ${file}:\n${problems.map((p) => `  - ${p}`).join('\n')}\n`,
    )
    this.name = 'ContentError'
  }
}

export type ParsedProjectFile = {
  folder: string
  lang: string
  meta: Record<string, unknown>
  /** HTML with placeholders like __CONTENT_IMAGE_0__ where image URLs go. */
  html: string
  toc: TocEntry[]
  /** Relative image paths, in the order of their placeholders. */
  images: string[]
  /** Relative path of the cover image, or null when the cover is TODO or missing. */
  cover: string | null
}

const toPosix = (p: string) => p.replace(/\\/g, '/')

export function isProjectFile(id: string): boolean {
  return PROJECT_FILE.test(toPosix(id).split('?')[0])
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function slugify(text: string): string {
  return (
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  )
}

function splitFrontMatter(source: string): { data: string; body: string } | null {
  const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
  if (!match) return null
  return { data: match[1], body: source.slice(match[0].length) }
}

function isLocalPath(href: string): boolean {
  return !/^[a-z]+:/i.test(href) && !href.startsWith('/')
}

/** Parse and check one project markdown file. Throws ContentError when something is wrong. */
export function parseProjectFile(source: string, filePath: string): ParsedProjectFile {
  const posixPath = toPosix(filePath)
  const match = posixPath.match(PROJECT_FILE)
  const shortPath = posixPath.slice(posixPath.indexOf('src/content/'))
  if (!match) throw new ContentError(shortPath, ['not a project file (expected projects/<slug>/en.md or fi.md)'])
  const [, folder, lang] = match
  const dir = path.dirname(filePath)
  const problems: string[] = []

  // 1. Front matter
  const parts = splitFrontMatter(source)
  if (!parts) {
    throw new ContentError(shortPath, ['the file must start with front matter between two --- lines'])
  }
  let data: unknown
  try {
    data = parseYaml(parts.data) ?? {}
  } catch (error) {
    throw new ContentError(shortPath, [`the front matter is not valid YAML: ${(error as Error).message}`])
  }

  const schema = LANGUAGES_WITH_FULL_SCHEMA.has(lang) ? projectSchema : translationSchema
  const result = schema.safeParse(data)
  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path.join('.') || '(front matter)'
      problems.push(`${field}: ${issue.message}`)
    }
    throw new ContentError(shortPath, problems)
  }
  const meta = result.data as Record<string, unknown>

  if (lang === 'en' && meta.slug !== folder) {
    problems.push(`slug is "${String(meta.slug)}" but the folder is "${folder}"; they must be the same`)
  }

  // 2. Cover
  let cover: string | null = null
  if (typeof meta.cover === 'string' && meta.cover !== IMAGE_TODO) {
    if (!isLocalPath(meta.cover)) {
      problems.push(`cover: use a path inside the project folder, e.g. ./images/cover.png`)
    } else if (!fs.existsSync(path.resolve(dir, meta.cover))) {
      problems.push(`cover: file "${meta.cover}" not found next to ${lang}.md`)
    } else {
      cover = meta.cover
    }
  }

  // 3. Body
  const images: string[] = []
  const toc: TocEntry[] = []
  const usedIds = new Map<string, number>()
  const uniqueId = (text: string) => {
    const base = slugify(text)
    const count = usedIds.get(base) ?? 0
    usedIds.set(base, count + 1)
    return count === 0 ? base : `${base}-${count + 1}`
  }

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens)
        if (depth === 1) {
          problems.push('do not use "# " headings in the body; the title comes from the front matter. Start sections with "## "')
        }
        if (depth === 2 || depth === 3) {
          const plain = inner.replace(/<[^>]+>/g, '')
          const id = uniqueId(plain)
          if (depth === 2) toc.push({ id, text: plain })
          return `<h${depth} id="${id}">${inner}</h${depth}>\n`
        }
        return `<h${depth}>${inner}</h${depth}>\n`
      },
      // An image on its own line becomes a <figure>, not a <p>.
      paragraph({ tokens }) {
        const meaningful = tokens.filter((t) => !(t.type === 'text' && !t.raw.trim()))
        if (meaningful.length === 1 && meaningful[0].type === 'image') {
          return this.parser.parseInline(meaningful) + '\n'
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`
      },
      image({ href, title, text }: Tokens.Image) {
        const alt = text.trim()
        const caption = title ? `<figcaption>${escapeHtml(title)}</figcaption>` : ''
        if (!alt) {
          problems.push(`image "${href}" has no alt text: write it inside the brackets, ![like this](${href})`)
        }
        if (href === IMAGE_TODO) {
          return (
            `<figure class="image-placeholder">` +
            `<div class="image-placeholder__box" aria-hidden="true">Image coming</div>` +
            `<figcaption>${escapeHtml(alt)}</figcaption></figure>`
          )
        }
        let src = escapeHtml(href)
        if (isLocalPath(href)) {
          if (!fs.existsSync(path.resolve(dir, href))) {
            problems.push(`image file "${href}" not found next to ${lang}.md`)
          }
          src = `__CONTENT_IMAGE_${images.length}__`
          images.push(href)
        }
        return `<figure><img src="${src}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async">${caption}</figure>`
      },
    },
  })

  let html = marked.parse(parts.body, { async: false })
  // Make [TODO: ...] notes easy to spot on the page while drafting.
  html = html.replace(/\[TODO:([^\]]*)\]/g, '<mark class="todo">[TODO:$1]</mark>')

  if (problems.length > 0) throw new ContentError(shortPath, problems)
  return { folder, lang, meta, html, toc, images, cover }
}

function importPath(relative: string): string {
  const p = toPosix(relative)
  return p.startsWith('.') ? p : `./${p}`
}

/** Turn a parsed file into the JavaScript module the app imports. */
export function toModule(parsed: ParsedProjectFile): string {
  const lines: string[] = []
  parsed.images.forEach((img, i) => lines.push(`import __image${i} from ${JSON.stringify(importPath(img))}`))
  if (parsed.cover) lines.push(`import __cover from ${JSON.stringify(importPath(parsed.cover))}`)

  let htmlExpr = JSON.stringify(parsed.html)
  parsed.images.forEach((_, i) => {
    htmlExpr += `.replace(${JSON.stringify(`__CONTENT_IMAGE_${i}__`)}, __image${i})`
  })

  lines.push(
    `export default {`,
    `  folder: ${JSON.stringify(parsed.folder)},`,
    `  lang: ${JSON.stringify(parsed.lang)},`,
    `  meta: ${JSON.stringify(parsed.meta)},`,
    `  coverUrl: ${parsed.cover ? '__cover' : 'null'},`,
    `  html: ${htmlExpr},`,
    `  toc: ${JSON.stringify(parsed.toc)},`,
    `}`,
  )
  return lines.join('\n')
}

/** Check every project file, also ones no page imports yet. Returns all problems at once. */
export function checkAllProjects(projectsDir: string): string[] {
  const messages: string[] = []
  for (const folder of fs.readdirSync(projectsDir)) {
    if (folder.startsWith('_')) continue
    for (const lang of ['en', 'fi']) {
      const file = path.join(projectsDir, folder, `${lang}.md`)
      if (!fs.existsSync(file)) {
        if (lang === 'en' && fs.statSync(path.join(projectsDir, folder)).isDirectory()) {
          messages.push(`\nProject content error in src/content/projects/${folder}:\n  - en.md is missing\n`)
        }
        continue
      }
      try {
        parseProjectFile(fs.readFileSync(file, 'utf8'), file)
      } catch (error) {
        messages.push((error as Error).message)
      }
    }
  }
  return messages
}

export function markdownContent(): Plugin {
  let root = process.cwd()
  return {
    name: 'portfolio-markdown-content',
    enforce: 'pre',
    configResolved(config) {
      root = config.root
    },
    buildStart() {
      const projectsDir = path.join(root, 'src', 'content', 'projects')
      if (!fs.existsSync(projectsDir)) return
      const messages = checkAllProjects(projectsDir)
      if (messages.length > 0) this.error(messages.join(''))
    },
    transform(source, id) {
      if (!isProjectFile(id)) return null
      const filePath = id.split('?')[0]
      const parsed = parseProjectFile(source, filePath)
      return { code: toModule(parsed), map: null }
    },
  }
}
