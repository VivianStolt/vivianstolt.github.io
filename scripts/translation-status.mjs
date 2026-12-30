/**
 * Shows what is not yet translated into Finnish.
 * Run: npm run translations
 *
 * It only reports; it never fails. Missing Finnish falls back to English on the site.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8')
const ok = (text) => `  ✓ ${text}`
const missing = (text) => `  ✗ ${text}`

// 1. UI strings (buttons, menus, labels)
const en = JSON.parse(read('src/i18n/en.json'))
const fi = JSON.parse(read('src/i18n/fi.json'))
const missingKeys = Object.keys(en).filter((key) => !(key in fi))
console.log(`\nUI strings (src/i18n/fi.json): ${Object.keys(en).length - missingKeys.length} of ${Object.keys(en).length}`)
for (const key of missingKeys) console.log(missing(`${key}  (English: "${en[key]}")`))

// 2. Page texts (front page, About, Contact)
console.log('\nPage texts (src/content/pages/*.ts):')
const pagesDir = path.join(root, 'src/content/pages')
for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.ts'))) {
  const source = read('src/content/pages', file)
  if (!/export const \w+: Localized</.test(source)) continue
  console.log(/^\s{2}fi: \{/m.test(source) ? ok(file) : missing(`${file}  (no fi part yet)`))
}

// 3. Projects
console.log('\nProjects (src/content/projects/<slug>/fi.md):')
const projectsDir = path.join(root, 'src/content/projects')
for (const slug of fs.readdirSync(projectsDir).sort()) {
  if (slug.startsWith('_') || !fs.existsSync(path.join(projectsDir, slug, 'en.md'))) continue
  const isDraft = /^draft:\s*true/m.test(read('src/content/projects', slug, 'en.md'))
  const label = `${slug}${isDraft ? '  (draft)' : ''}`
  console.log(fs.existsSync(path.join(projectsDir, slug, 'fi.md')) ? ok(label) : missing(label))
}
console.log('\nSee HOW_TO_ADD_A_TRANSLATION.md for how to add the missing ones.\n')
