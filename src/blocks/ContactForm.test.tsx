import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { contact } from '../content/pages/contact.ts'
import { ContactForm } from './ContactForm.tsx'

const labels = contact.en.form
const URL = 'https://example.com/form'
const fetchMock = vi.fn()

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
  render(<ContactForm action={URL} labels={labels} />)
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const field = (name: string) => screen.getByRole<HTMLInputElement>('textbox', { name })
const write = (name: string, value: string) => fireEvent.input(field(name), { target: { value } })
const send = () => fireEvent.click(screen.getByRole('button'))

function fillIn() {
  write('Name', 'Test Visitor')
  write('Email', 'visitor@example.com')
  write('Message', 'Hello')
}

describe('ContactForm', () => {
  it('does not send an empty form, but says what is missing and goes to the first field', () => {
    send()
    expect(fetchMock).not.toHaveBeenCalled()
    for (const error of Object.values(labels.errors)) expect(screen.getByText(error)).toBeTruthy()
    expect(document.activeElement).toBe(field('Name'))
    expect(field('Company').getAttribute('aria-invalid')).toBeNull()
  })

  it('ties the error to its field and removes it when the visitor writes', () => {
    send()
    const describedBy = field('Name').getAttribute('aria-describedby')
    expect(document.getElementById(describedBy!)?.textContent).toBe(labels.errors.name)
    write('Name', 'T')
    expect(screen.queryByText(labels.errors.name)).toBeNull()
    expect(screen.getByText(labels.errors.message)).toBeTruthy()
  })

  it('checks that the email looks like an email', () => {
    fillIn()
    write('Email', 'visitor')
    send()
    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByText(labels.errors.email)).toBeTruthy()
  })

  it('sends the message once, thanks the visitor and empties the fields', async () => {
    let answer: (response: { ok: boolean }) => void = () => {}
    fetchMock.mockReturnValue(new Promise((resolve) => (answer = resolve)))
    fillIn()
    send()
    expect(screen.getByRole('button').textContent).toBe(labels.sending)
    send()
    answer({ ok: true })
    expect(await screen.findByText(labels.sent)).toBeTruthy()

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, options] = fetchMock.mock.calls[0]
    expect(url).toBe(URL)
    expect(options.method).toBe('POST')
    expect(field('Message').value).toBe('')
  })

  it.each([
    ['the service refuses', () => Promise.resolve({ ok: false, status: 500 })],
    ['there is no connection', () => Promise.reject(new Error('offline'))],
  ])('keeps the text when %s', async (_, answer) => {
    fetchMock.mockImplementation(answer)
    fillIn()
    send()
    expect(await screen.findByText(labels.failed)).toBeTruthy()
    expect(field('Message').value).toBe('Hello')
  })
})
