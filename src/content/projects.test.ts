import { describe, expect, it } from 'vitest'
import { getFeaturedProjects, getProject, getProjects, matchesType, mergeTranslation } from './projects.ts'

describe('project content', () => {
  const all = getProjects('en', { includeDrafts: true })

  it('loads every project folder except the template', () => {
    expect(all.length).toBeGreaterThanOrEqual(4)
    expect(all.some((p) => p.slug.startsWith('_'))).toBe(false)
  })

  it('has unique slugs', () => {
    const slugs = all.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('features Kongsberg, Racetrack, Literary Lions Forum and Wärtsilä, in that order', () => {
    expect(getFeaturedProjects('en', { includeDrafts: false }).map((p) => p.slug)).toEqual([
      'kongsberg',
      'racetrack',
      'literary-lions-forum',
      'wartsila',
    ])
  })

  it('hides drafts on the live site', () => {
    const live = getProjects('en', { includeDrafts: false })
    expect(live.some((p) => p.draft)).toBe(false)
    expect(live.length).toBeLessThan(all.length)
  })

  it('never shows Kongsberg as anything but confidential', () => {
    expect(getProject('kongsberg', 'en')?.confidential).toBe(true)
  })

  it('falls back to English when there is no Finnish file', () => {
    const fi = getProject('kongsberg', 'fi', { includeDrafts: true })
    expect(fi?.title).toBe(getProject('kongsberg', 'en')?.title)
    expect(fi?.contentLang).toBe('en')
  })
})

describe('matchesType', () => {
  it('shows "both" projects under Design and Code', () => {
    expect(matchesType({ type: 'both' }, 'design')).toBe(true)
    expect(matchesType({ type: 'both' }, 'code')).toBe(true)
    expect(matchesType({ type: 'design' }, 'code')).toBe(false)
    expect(matchesType({ type: 'code' }, 'all')).toBe(true)
  })
})

describe('mergeTranslation', () => {
  const base = {
    folder: 'x', lang: 'en', coverUrl: null, toc: [{ id: 'a', text: 'A' }], html: '<p>English</p>',
    meta: { title: 'English title', summary: 'English summary' },
  }

  it('uses Finnish fields and body where they exist', () => {
    const merged = mergeTranslation(base, {
      ...base, lang: 'fi', meta: { title: 'Suomeksi' }, html: '<p>Suomi</p>', toc: [],
    })
    expect(merged.title).toBe('Suomeksi')
    expect(merged.summary).toBe('English summary')
    expect(merged.html).toBe('<p>Suomi</p>')
    expect(merged.contentLang).toBe('fi')
  })

  it('keeps the English body when fi.md has only front matter', () => {
    const merged = mergeTranslation(base, { ...base, lang: 'fi', meta: { title: 'Suomeksi' }, html: '' })
    expect(merged.html).toBe('<p>English</p>')
    expect(merged.contentLang).toBe('en')
  })
})
