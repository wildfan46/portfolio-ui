import { describe, expect, it } from 'vitest'
import { bundledSite } from './bundled'
import {
  isExperience, isOffTheClockItem, isProject, isRemoteProfile, isRole, isSkillGroup, parseSiteContent,
} from './parse'

const project = {
  title: 'Remote Project', description: 'Served by the BFF.', tech: ['Java'], type: 'Backend',
  link: 'https://github.com/wildfan46/remote',
}
const role = { title: 'Engineer', team: '', date: '2020 - 2021', impact: 'Built things.', tags: ['Java'] }
const experience = { company: 'Acme', location: 'Remote', roles: [role] }
const profile = {
  name: 'Remote Name', location: 'Somewhere', summary: 'From the BFF.',
  links: { github: 'https://github.com/x', linkedin: 'https://linkedin.com/in/x', email: 'mailto:x@example.com' },
}

describe('parseSiteContent', () => {
  it('keeps the bundled site for a body that is not an object', () => {
    for (const body of [null, 'site', [project]]) {
      expect(parseSiteContent(body, bundledSite)).toEqual({ data: bundledSite, loaded: [], rejected: [] })
    }
  })

  it('swaps in only the sections the BFF sends', () => {
    const { data, loaded, rejected } = parseSiteContent({ projects: [project] }, bundledSite)
    expect(loaded).toEqual(['projects'])
    expect(rejected).toEqual([])
    expect(data).toEqual({ ...bundledSite, projects: [project] })
  })

  it('maps every section key and keeps the bundled avatar', () => {
    const body = {
      profile: { ...profile, avatar: 'https://evil.example/x.png' },
      experience: [experience],
      projects: [project],
      skills: [{ label: 'Backend', skills: ['Java'] }],
      offTheClock: [{ title: 'Outdoors', description: 'Yard work.' }],
    }
    const { data, loaded } = parseSiteContent(body, bundledSite)
    expect(loaded).toEqual(['profile', 'experiences', 'projects', 'skillGroups', 'offTheClock'])
    expect(data.profile).toEqual({ ...profile, avatar: bundledSite.profile.avatar, avatarFallback: bundledSite.profile.avatarFallback })
    expect(data.experiences).toEqual([experience])
    expect(data.skillGroups).toEqual(body.skills)
    expect(data.offTheClock).toEqual(body.offTheClock)
  })

  it('keeps the bundled copy of a malformed section and reports it', () => {
    const { data, loaded, rejected } = parseSiteContent(
      { projects: [{ title: 'Broken' }], skills: [], offTheClock: [{ title: 'Ok', description: 'Fine.' }] },
      bundledSite,
    )
    expect(rejected).toEqual(['projects', 'skillGroups'])
    expect(loaded).toEqual(['offTheClock'])
    expect(data.projects).toBe(bundledSite.projects)
    expect(data.skillGroups).toBe(bundledSite.skillGroups)
  })

  it('accepts the bundled content as if it came from the BFF', () => {
    const body = {
      profile: bundledSite.profile, experience: bundledSite.experiences, projects: bundledSite.projects,
      skills: bundledSite.skillGroups, offTheClock: bundledSite.offTheClock,
    }
    expect(parseSiteContent(body, bundledSite).rejected).toEqual([])
  })
})

describe('isProject', () => {
  it('accepts a project with or without a link', () => {
    expect(isProject(project)).toBe(true)
    const noLink: Partial<typeof project> = { ...project }
    delete noLink.link
    expect(isProject(noLink)).toBe(true)
  })

  it.each([
    ['a blank title', { title: ' ' }],
    ['a missing description', { description: undefined }],
    ['tech that is not a list', { tech: 'Java' }],
    ['a blank tech entry', { tech: ['Java', ''] }],
    ['an unknown type', { type: 'Mobile' }],
    ['a non-string type', { type: 3 }],
    ['a javascript: link', { link: 'javascript:alert(1)' }],
    ['an http link', { link: 'http://example.com' }],
  ])('rejects %s', (_, change) => {
    expect(isProject({ ...project, ...change })).toBe(false)
  })
})

describe('experience checks', () => {
  it('accepts roles with or without highlights', () => {
    expect(isRole(role)).toBe(true)
    expect(isRole({ ...role, highlights: ['Shipped it'] })).toBe(true)
    expect(isExperience(experience)).toBe(true)
  })

  it.each([
    ['a missing title', { title: undefined }],
    ['a non-string team', { team: null }],
    ['a blank date', { date: '' }],
    ['a missing impact', { impact: undefined }],
    ['bad highlights', { highlights: 'Shipped it' }],
    ['bad tags', { tags: [1] }],
  ])('rejects a role with %s', (_, change) => {
    expect(isRole({ ...role, ...change })).toBe(false)
  })

  it.each([
    ['an array', [experience]],
    ['a blank company', { ...experience, company: '' }],
    ['a missing location', { ...experience, location: undefined }],
    ['no roles', { ...experience, roles: [] }],
    ['roles that are not a list', { ...experience, roles: role }],
    ['a bad role', { ...experience, roles: [{ ...role, tags: 'Java' }] }],
  ])('rejects an experience that is %s', (_, value) => {
    expect(isExperience(value)).toBe(false)
  })
})

describe('skill and off the clock checks', () => {
  it('checks skill groups', () => {
    expect(isSkillGroup({ label: 'Backend', skills: ['Java'] })).toBe(true)
    expect(isSkillGroup({ label: '', skills: ['Java'] })).toBe(false)
    expect(isSkillGroup({ label: 'Backend', skills: 'Java' })).toBe(false)
  })

  it('checks off the clock items', () => {
    expect(isOffTheClockItem({ title: 'Outdoors', description: 'Yard work.' })).toBe(true)
    expect(isOffTheClockItem({ title: 'Outdoors' })).toBe(false)
    expect(isOffTheClockItem({ description: 'Yard work.' })).toBe(false)
  })
})

describe('isRemoteProfile', () => {
  it('accepts a profile without avatar fields', () => {
    expect(isRemoteProfile(profile)).toBe(true)
  })

  it.each([
    ['a blank name', { name: '' }],
    ['a missing location', { location: undefined }],
    ['a missing summary', { summary: undefined }],
    ['no links', { links: undefined }],
    ['an http github link', { links: { ...profile.links, github: 'http://github.com/x' } }],
    ['a javascript: linkedin link', { links: { ...profile.links, linkedin: 'javascript:alert(1)' } }],
    ['an email that is not mailto', { links: { ...profile.links, email: 'x@example.com' } }],
    ['a blank email', { links: { ...profile.links, email: '' } }],
  ])('rejects %s', (_, change) => {
    expect(isRemoteProfile({ ...profile, ...change })).toBe(false)
  })
})
