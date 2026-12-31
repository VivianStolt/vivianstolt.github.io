import { useState, type SubmitEvent } from 'react'
import { Button } from './Button.tsx'
import { FloatingField } from './FloatingField.tsx'
import styles from './ContactForm.module.css'

/** Fields that must be filled in, in the order they are checked. */
const REQUIRED = ['name', 'email', 'message'] as const
type RequiredField = (typeof REQUIRED)[number]

export type ContactFormLabels = {
  name: string
  company: string
  email: string
  message: string
  send: string
  sending: string
  sent: string
  failed: string
  privacy: string
  errors: Record<RequiredField, string>
}

type ContactFormProps = {
  /** Address of the form service that receives the message. */
  action: string
  labels: ContactFormLabels
}

/** Sends a message through a form service, without leaving the page. */
export function ContactForm({ action, labels }: ContactFormProps) {
  const [invalid, setInvalid] = useState<RequiredField[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const field = (name: RequiredField) => form.elements.namedItem(name) as HTMLInputElement
    const wrong = REQUIRED.filter((name) => !field(name).value.trim() || !field(name).validity.valid)
    setInvalid(wrong)
    if (wrong.length > 0) {
      setStatus('idle')
      field(wrong[0]).focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error(`The form service answered ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      // The text stays in the fields, so the visitor can try again.
      setStatus('failed')
    }
  }

  const required = (name: RequiredField) => ({
    name,
    label: labels[name],
    required: true,
    error: invalid.includes(name) ? labels.errors[name] : undefined,
    onInput: () => setInvalid((names) => names.filter((other) => other !== name)),
  })

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <FloatingField {...required('name')} autoComplete="name" />
        <FloatingField name="company" label={labels.company} autoComplete="organization" />
        <FloatingField {...required('email')} type="email" autoComplete="email" />
      </div>
      <FloatingField {...required('message')} multiline />
      {/* Hidden from people. Robots fill it in, and Formspree then drops the message as spam. */}
      <input type="text" name="_gotcha" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={styles.send}>
        <Button type="submit" aria-disabled={status === 'sending' || undefined}>
          {status === 'sending' ? labels.sending : labels.send}
        </Button>
        <p role="status" className={status === 'failed' ? styles.failed : styles.status}>
          {status === 'sent' && labels.sent}
          {status === 'failed' && labels.failed}
        </p>
      </div>
      <p className={styles.privacy}>{labels.privacy}</p>
    </form>
  )
}
