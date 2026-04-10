import { describe, it, expect } from 'vitest'
import { PROJECTS, getProject } from '@/lib/projects'

describe('projects', () => {
  it('every project has a non-empty slug, title, tagline', () => {
    for (const p of PROJECTS) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/)
      expect(p.title.length).toBeGreaterThan(0)
      expect(p.tagline.length).toBeGreaterThan(0)
      expect(p.tech.length).toBeGreaterThan(0)
      expect(p.highlights.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('slugs are unique', () => {
    const slugs = PROJECTS.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('getProject returns undefined for unknown slug', () => {
    expect(getProject('nope')).toBeUndefined()
  })

  it('getProject returns the matching project', () => {
    const p = getProject('knowledge-base')
    expect(p?.title).toBe('Knowledge Base')
  })
})
