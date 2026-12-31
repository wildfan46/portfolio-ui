import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Experience from './Experience'
import { experiences } from '../data/experience'

describe('Experience', () => {
  it('renders every role with its impact line', () => {
    render(<Experience />)
    for (const role of experiences.flatMap(e => e.roles)) {
      expect(screen.getByText(role.impact)).toBeInTheDocument()
    }
  })

  it('skips the team line when a role has no team, and shows highlights', async () => {
    vi.resetModules()
    vi.doMock('../data/experience', () => ({
      experiences: [{
        company: 'Acme',
        location: 'Remote',
        roles: [{
          title: 'Engineer',
          team: '',
          date: '2020 - 2021',
          impact: 'Built things.',
          highlights: ['Shipped the first thing'],
          tags: ['Java'],
        }],
      }],
    }))
    const { default: Mocked } = await import('./Experience')
    const { container } = render(<Mocked />)
    expect(screen.getByText('Shipped the first thing')).toBeInTheDocument()
    expect(container.querySelectorAll('p.text-sm.text-sage')).toHaveLength(0)
    vi.doUnmock('../data/experience')
  })
})
