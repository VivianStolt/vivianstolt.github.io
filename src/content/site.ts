/**
 * Site-wide facts about Vivian (name, role line, contact links).
 * Source: CLAUDE.md, Section 6. Change them here, never inside components.
 */
export const site = {
  name: 'Vivian Stolt',
  roleLine: 'UX/UI Web Developer',
  /** The file is public/Vivian-Stolt-CV.pdf. To update it, replace the file and keep the name.
      It must not have a phone number or references. */
  cvUrl: `${import.meta.env.BASE_URL}Vivian-Stolt-CV.pdf`,
  contact: {
    email: 'vivianstolt@outlook.com',
    linkedin: 'https://www.linkedin.com/in/vivianstolt',
    github: 'https://github.com/VivianStolt',
    /** The contact form sends messages here; Formspree forwards them to Vivian's email. */
    formUrl: 'https://formspree.io/f/mrpkdyzj',
  },
} as const
