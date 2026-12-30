/**
 * Text on the Contact page. The addresses themselves live in src/content/site.ts.
 * Finnish: fill in the `fi` part (anything left out is shown in English).
 */
import type { Localized } from './localized.ts'

export type ContactContent = {
  title: string
  intro: string[]
  emailLabel: string
  elsewhereLabel: string
  linkedinText: string
  githubText: string
  dribbbleText: string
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
    dribbbleText: 'Design shots',
  },
  fi: {
    title: 'Yhteystiedot',
    intro: ['Helpoiten tavoitat minut sähköpostilla.', 'Asun Espoossa.'],
    emailLabel: 'Sähköposti',
    elsewhereLabel: 'Muualla',
    linkedinText: 'Työhistoria',
    githubText: 'Koodia projekteistani',
    dribbbleText: 'Design-töitä',
  },
}
