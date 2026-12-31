import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { projects as bundled } from '../data/project'
import type { Project } from '../types'
import { isProject, parseProjects } from './useProjects'

const remote: Project[] = [
  {
    title: 'Remote Project',
    description: 'Served by the BFF.',
    tech: ['Java'],
    type: 'Backend',
    link: 'https://github.com/wildfan46/remote',
  },
]

// The API address is read when the module loads, so each test imports it fresh.
async function renderProjects(apiUrl: string) {
  vi.resetModules()
  vi.stubEnv('VITE_API_URL', apiUrl)
  const { default: Projects } = await import('../components/Projects')
  return render(<Projects />)
}

const titles = () => screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)

describe('useProjects', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('shows the projects from the BFF once they load', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ projects: remote }) })
    vi.stubGlobal('fetch', fetchMock)

    await renderProjects('https://api.test')

    expect(titles()).toEqual(bundled.map(p => p.title))
    await waitFor(() => expect(titles()).toEqual(['Remote Project']))
    expect(fetchMock).toHaveBeenCalledWith('https://api.test?view=projects', expect.anything())
  })

  it.each([
    ['an error status', { ok: false, status: 502, json: async () => ({}) }],
    ['a bad body', { ok: true, json: async () => ({ projects: [{ title: 'Broken' }] }) }],
  ])('keeps the bundled projects after %s', async (_, response) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response))

    await renderProjects('https://api.test')

    await waitFor(() => expect(warn).toHaveBeenCalled())
    expect(titles()).toEqual(bundled.map(p => p.title))
  })

  it('keeps the bundled projects when the request fails', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))

    await renderProjects('https://api.test')

    await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.any(String), expect.any(TypeError)))
    expect(titles()).toEqual(bundled.map(p => p.title))
  })

  it('makes no call when the API is turned off', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await renderProjects('')

    expect(titles()).toEqual(bundled.map(p => p.title))
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('cancels the request quietly when the page goes away', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    let signal: AbortSignal | undefined
    vi.stubGlobal('fetch', vi.fn((_url: string, init: RequestInit) => {
      signal = init.signal!
      return new Promise((_, reject) => {
        signal!.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')))
      })
    }))

    const { unmount } = await renderProjects('https://api.test')
    unmount()

    expect(signal?.aborted).toBe(true)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(warn).not.toHaveBeenCalled()
  })
})

describe('parseProjects', () => {
  it('accepts a list of valid projects', () => {
    expect(parseProjects({ projects: remote })).toEqual(remote)
    expect(parseProjects({ projects: bundled })).toEqual(bundled)
  })

  it.each([
    ['null', null],
    ['a string', 'projects'],
    ['no projects key', {}],
    ['a non-list', { projects: 'nope' }],
    ['an empty list', { projects: [] }],
    ['an invalid item', { projects: [...remote, null] }],
  ])('rejects %s', (_, body) => {
    expect(parseProjects(body)).toBeNull()
  })
})

describe('isProject', () => {
  const valid = remote[0]

  it('accepts a project without a link', () => {
    const noLink: Partial<Project> = { ...valid }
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
    ['an empty link', { link: '' }],
  ])('rejects %s', (_, change) => {
    expect(isProject({ ...valid, ...change })).toBe(false)
  })
})
