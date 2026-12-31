/**
 * Text on the Contact page and in the contact form on the front page. The addresses themselves live in src/content/site.ts.
 * Finnish: fill in the `fi` part (anything left out is shown in English).
 */
import type { ContactFormLabels } from '../../blocks/ContactForm.tsx'
import type { Localized } from './localized.ts'

export type ContactContent = {
  title: string
  intro: string[]
  emailLabel: string
  elsewhereLabel: string
  linkedinText: string
  githubText: string
  /** Keep the error texts short: there is room for one line under each field. */
  form: ContactFormLabels
}

export const contact: Localized<ContactContent> = {
  en: {
    title: 'Contact',
    intro: [
      'The easiest way to reach me is by email.',
      'I am based in Espoo, Finland.',
    ],
    emailLabel: 'Email',
    elsewhereLabel: 'Elsewhere',
    linkedinText: 'Work history',
    githubText: 'Code from my projects',
    form: {
      name: 'Name',
      company: 'Company',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending...',
      sent: "Thanks, I'll get back to you soon.",
      failed: 'Your message was not sent. Please try again or send me an email.',
      privacy: 'Your message comes to my email through Formspree. I only use your details to reply to you.',
      errors: {
        name: 'Please write your name.',
        email: 'Please write a valid email.',
        message: 'Please write a message.',
      },
    },
  },
  fi: {
    title: 'Yhteystiedot',
    intro: ['Helpoiten tavoitat minut sähköpostilla.', 'Asun Espoossa.'],
    emailLabel: 'Sähköposti',
    elsewhereLabel: 'Muualla',
    linkedinText: 'Työhistoria',
    githubText: 'Koodia projekteistani',
    form: {
      name: 'Nimi',
      company: 'Yritys',
      email: 'Sähköposti',
      message: 'Viesti',
      send: 'Lähetä viesti',
      sending: 'Lähetetään...',
      sent: 'Kiitos, palaan asiaan pian.',
      failed: 'Viestiä ei voitu lähettää. Yritä uudelleen tai lähetä minulle sähköpostia.',
      privacy: 'Viestisi tulee sähköpostiini Formspree-palvelun kautta. Käytän tietojasi vain vastaamiseen.',
      errors: {
        name: 'Kirjoita nimesi.',
        email: 'Tarkista sähköpostiosoite.',
        message: 'Kirjoita viesti.',
      },
    },
  },
}
