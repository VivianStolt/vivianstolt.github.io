/**
 * Text and images on the front page. Facts come from CLAUDE.md, Section 6.
 * Edit the words here; the layout lives in src/pages/Home.tsx.
 * Finnish: fill in the `fi` part (anything left out is shown in English).
 */
import photo from './images/vivian.webp'
import type { Localized } from './localized.ts'

export type HomeContent = {
  intro: string[]
  photoAlt: string
  primaryAction: string
  secondaryAction: string
  featuredLabel: string
  allProjects: string
  ctaTitle: string
  ctaText: string
  ctaAction: string
}

/** The CV photo; 615 x 820 px. */
export const homePhoto = { src: photo, width: 615, height: 820 }

export const home: Localized<HomeContent> = {
  en: {
    intro: [
      "I'm a UX/UI designer and web developer in Espoo, Finland. I work best between users and code.",
      'I have taken a system nobody had used yet from field interviews in Norwegian harbours to Figma UI, led design in a ten-person engineering team whose project ended in a patent, and delivered client websites from Figma to launch.',
      'I have an MA in Collaborative and Industrial Design from Aalto University, and I study software engineering at Hive Helsinki. Because I code every day, I design with implementation in mind and stay involved while things get built.',
    ],
    photoAlt: 'Vivian Stolt at her desk, smiling over her shoulder at the camera',
    primaryAction: 'See my projects',
    secondaryAction: 'About me',
    featuredLabel: 'Featured projects',
    allProjects: 'All projects',
    ctaTitle: 'Need a website?',
    ctaText: 'I design and build websites for small businesses and associations, from Figma to launch.',
    ctaAction: 'Get in touch',
  },
}
