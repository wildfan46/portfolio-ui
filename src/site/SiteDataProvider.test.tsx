import { render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { bundledSite } from './bundled'

// The API address is read when the module loads, so each test imports the app fresh.
async function renderApp(apiUrl: string) {
  vi.resetModules()
  vi.stubEnv('VITE_API_URL', apiUrl)
  const { default: App } = await import('../App')
  return render(<App />)
}

const projectTitles = () =>
  [...document.querySelectorAll('#projects h3')].map(h => h.textContent)

const remoteProject = {
  title: 'Remote Project', description: 'Served by the BFF.', tech: ['Java'], type: 'Backend',
  link: 'https://github.com/wildfan46/remote',
}

describe('SiteDataProvider', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('asks the BFF once and swaps in the sections it sends', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ projects: [remoteProject], offTheClock: [{ title: 'Remote hobby', description: 'From the BFF.' }] }),
    })
    vi.stubGlobal('fetch', fetchMock)

    await renderApp('https://api.test')

    expect(projectTitles()).toEqual(bundledSite.projects.map(p => p.title))
    await waitFor(() => expect(projectTitles()).toEqual(['Remote Project']))
    expect(screen.getByText('Remote hobby')).toBeInTheDocument()
    // Sections the BFF left out keep the bundled copy.
    expect(screen.getByText(bundledSite.skillGroups[0].label)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith('https://api.test?view=site', expect.anything())
  })

  it('warns about malformed sections and keeps their bundled copy', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true, json: async () => ({ projects: [{ title: 'Broken' }] }),
    }))

    await renderApp('https://api.test')

    await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.any(String), ['projects']))
    expect(projectTitles()).toEqual(bundledSite.projects.map(p => p.title))
  })

  it('keeps the bundled site when the BFF returns nothing it knows', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const json = vi.fn().mockResolvedValue({ completed: 1, open: 2 })
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json }))

    await renderApp('https://api.test')

    await waitFor(() => expect(json).toHaveBeenCalled())
    expect(warn).not.toHaveBeenCalled()
    expect(projectTitles()).toEqual(bundledSite.projects.map(p => p.title))
  })

  it.each([
    ['an error status', () => Promise.resolve({ ok: false, status: 404, json: async () => ({}) })],
    ['a network failure', () => Promise.reject(new TypeError('offline'))],
  ])('keeps the bundled site after %s', async (_, respond) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn(respond))

    await renderApp('https://api.test')

    await waitFor(() => expect(warn).toHaveBeenCalledWith(expect.stringContaining('bundled content'), expect.any(Error)))
    expect(projectTitles()).toEqual(bundledSite.projects.map(p => p.title))
  })

  it('makes no call when the API is turned off', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await renderApp('')

    expect(projectTitles()).toEqual(bundledSite.projects.map(p => p.title))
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

    const { unmount } = await renderApp('https://api.test')
    unmount()

    expect(signal?.aborted).toBe(true)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(warn).not.toHaveBeenCalled()
  })
})
