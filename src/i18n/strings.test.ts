import { describe, expect, it } from 'vitest'
import en from './en.json'
import fi from './fi.json'

describe('UI strings', () => {
  it('has no Finnish keys that are missing from English', () => {
    const extra = Object.keys(fi).filter((key) => !(key in en))
    expect(extra).toEqual([])
  })
})
