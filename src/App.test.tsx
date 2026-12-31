import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { experiences } from './data/experience'
import { projects } from './data/project'

describe('App', () => {
  it('renders every section in order', () => {
    const { container } = render(<App />)
    const ids = [...container.querySelectorAll('section[id]')].map(s => s.id)
    expect(ids).toEqual(['top', 'experience', 'projects', 'skills', 'off-the-clock', 'contact'])
  })

  it('points every nav link at a section on the page', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation')
    for (const link of within(nav).getAllByRole('link')) {
      const id = link.getAttribute('href')!.slice(1)
      expect(container.querySelector(`#${id}`), id).not.toBeNull()
    }
  })

  it('shows the current role in the hero', () => {
    const { container } = render(<App />)
    const { company, roles } = experiences[0]
    const hero = container.querySelector('section#top')!
    expect(hero.textContent).toContain(`${roles[0].title} at ${company}`)
  })

  it('renders a card for every project, opening in a new tab', () => {
    render(<App />)
    for (const p of projects) {
      const link = screen.getByRole('link', { name: new RegExp(p.title) })
      expect(link).toHaveAttribute('href', p.link)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    }
  })

  it('shows the current year in the footer', () => {
    render(<App />)
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument()
  })
})
