import { describe, expect, it } from 'vitest'
import { experiences } from './experience'
import { projects } from './project'
import { skillGroups } from './skills'
import { offTheClock } from './offTheClock'
import { profile } from './profile'

// Years in a role date like "2020 - 2022" or "2026 - Present".
const startYear = (date: string) => Number(date.split('-')[0].trim())

describe('experience data', () => {
  it('lists the current role first', () => {
    expect(experiences[0].roles[0].date).toMatch(/Present$/)
  })

  it('lists companies newest first', () => {
    const starts = experiences.map(e => Math.max(...e.roles.map(r => startYear(r.date))))
    expect(starts).toEqual([...starts].sort((a, b) => b - a))
  })

  it('lists roles within each company newest first', () => {
    for (const company of experiences) {
      const starts = company.roles.map(r => startYear(r.date))
      expect(starts, company.company).toEqual([...starts].sort((a, b) => b - a))
    }
  })

  it('gives every role a title, a date and a full-sentence impact line', () => {
    for (const role of experiences.flatMap(e => e.roles)) {
      expect(role.title).not.toBe('')
      expect(role.date).toMatch(/^\d{4}( - (\d{4}|Present))?$/)
      expect(role.impact, role.title).toMatch(/\.$/)
    }
  })
})

describe('project data', () => {
  it('has unique titles', () => {
    const titles = projects.map(p => p.title)
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('links every project to one of my GitHub repos', () => {
    for (const p of projects) {
      expect(p.link, p.title).toMatch(/^https:\/\/github\.com\/wildfan46\/[\w.-]+$/)
    }
  })

  it('has no duplicate tech tags on a project', () => {
    for (const p of projects) {
      expect(new Set(p.tech).size, p.title).toBe(p.tech.length)
    }
  })
})

describe('skills and profile data', () => {
  it('leads with Java', () => {
    expect(skillGroups[0].skills[0]).toBe('Java')
  })

  it('has no empty skill groups', () => {
    for (const g of skillGroups) expect(g.skills.length, g.label).toBeGreaterThan(0)
  })

  it('has three off-the-clock items', () => {
    expect(offTheClock).toHaveLength(3)
  })

  it('uses https or mailto for every profile link', () => {
    for (const link of Object.values(profile.links)) {
      expect(link).toMatch(/^(https:\/\/|mailto:)/)
    }
  })
})
