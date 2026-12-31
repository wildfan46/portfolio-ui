import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import EasterEgg from './EasterEgg'

const KONAMI = '{ArrowUp}{ArrowUp}{ArrowDown}{ArrowDown}{ArrowLeft}{ArrowRight}{ArrowLeft}{ArrowRight}ba'

describe('EasterEgg', () => {
  it('stays hidden until the Konami code is entered', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<EasterEgg />)
    expect(screen.queryByRole('status')).toBeNull()

    await user.keyboard('{ArrowUp}{ArrowDown}ba')
    expect(screen.queryByRole('status')).toBeNull()

    await user.keyboard(KONAMI)
    expect(screen.getByRole('status')).toHaveTextContent('Achievement unlocked')
  })

  it('accepts an uppercase B and A', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<EasterEgg />)
    await user.keyboard(KONAMI.replace('ba', 'BA'))
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('recovers when a wrong key restarts the sequence', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<EasterEgg />)
    await user.keyboard('{ArrowUp}{ArrowUp}x' + KONAMI)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('still works with an extra ArrowUp at the start', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<EasterEgg />)
    await user.keyboard('{ArrowUp}' + KONAMI)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('hides the toast after six seconds', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {})
    vi.useFakeTimers({ shouldAdvanceTime: true })
    try {
      const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
      render(<EasterEgg />)
      await user.keyboard(KONAMI)
      expect(screen.getByRole('status')).toBeInTheDocument()
      act(() => { vi.advanceTimersByTime(6000) })
      expect(screen.queryByRole('status')).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })
})
