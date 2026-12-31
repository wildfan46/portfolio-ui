import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Contact reads VITE_API_URL when the module loads, so each test imports it fresh.
async function renderContact(apiUrl?: string) {
  vi.resetModules()
  if (apiUrl !== undefined) vi.stubEnv('VITE_API_URL', apiUrl)
  const { default: Contact } = await import('./Contact')
  render(<Contact />)
  return userEvent.setup()
}

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Your email'), 'recruiter@example.com')
  await user.type(screen.getByLabelText('Your message'), 'Hi Austin')
}

describe('Contact', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
    fetchMock.mockReset()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('posts the email and message to the API and thanks the sender', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 })
    const user = await renderContact('https://api.test')
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(fetchMock).toHaveBeenCalledWith('https://api.test', expect.objectContaining({
      method: 'POST',
      body: JSON.stringify({ email: 'recruiter@example.com', description: 'Hi Austin' }),
    }))
    expect(await screen.findByText(/thanks! i'll get back to you soon/i)).toBeInTheDocument()
  })

  it('shows an error and keeps the message when the API fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockResolvedValue({ ok: false, status: 500 })
    const user = await renderContact('https://api.test')
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/that didn't send/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Your message')).toHaveValue('Hi Austin')
  })

  it('shows an error when the network request throws', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
    const user = await renderContact('https://api.test')
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/that didn't send/i)).toBeInTheDocument()
  })

  it('disables the form when the API URL is empty', async () => {
    const user = await renderContact('')
    expect(screen.getByText(/form is off/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeDisabled()
    await fillForm(user)
    await user.click(screen.getByRole('button', { name: /send message/i }))
    fireEvent.submit(screen.getByRole('button', { name: /send message/i }).closest('form')!)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('counts characters and caps the message at 1000', async () => {
    const user = await renderContact('https://api.test')
    const box = screen.getByLabelText('Your message')
    expect(box).toHaveAttribute('maxLength', '1000')
    await user.type(box, 'Hello')
    expect(screen.getByText('5/1000')).toBeInTheDocument()
  })
})
