/**
 * Text and images on the front page. Facts come from CLAUDE.md, Section 6.
 * Edit the words here; the layout lives in src/pages/Home.tsx.
 * Finnish: fill in the `fi` part (anything left out is shown in English).
 */
import type { Localized } from './localized.ts'

export type HomeContent = {
  portraitAlt: string
  intro: string[]
  primaryAction: string
  secondaryAction: string
  featuredLabel: string
  allProjects: string
  ctaTitle: string
  ctaText: string
  ctaAction: string
}

export const home: Localized<HomeContent> = {
  en: {
    portraitAlt: 'Vivian in profile, wearing glasses and looking up, tinted blue',
    intro: [
      "I'm a UX/UI designer and web developer in Espoo, Finland. I work best between users and code.",
      'I have taken a system nobody had used yet from field interviews in Norwegian harbours to Figma UI, led design in a ten-person engineering team whose project ended in a patent, and delivered client websites from Figma to launch.',
      'I have an MA in Collaborative and Industrial Design from Aalto University, and I study software engineering at Hive Helsinki. Because I code every day, I design with implementation in mind and stay involved while things get built.',
    ],
    primaryAction: 'See my projects',
    secondaryAction: 'About me',
    featuredLabel: 'Featured projects',
    allProjects: 'All projects',
    ctaTitle: 'Need a website?',
    ctaText: 'I design and build websites for small businesses and associations, from Figma to launch.',
    ctaAction: 'Get in touch',
  },
  fi: {
    portraitAlt: 'Vivian sivusta kuvattuna, silmälasit päässä ja katse ylöspäin, sinisävyisenä',
    intro: [
      'Olen UX/UI-suunnittelija ja web-kehittäjä Espoosta. Olen parhaimmillani käyttäjien ja koodin välissä.',
      'Olen vienyt järjestelmän, jota kukaan ei ollut vielä käyttänyt, kenttähaastatteluista Norjan satamissa Figma-käyttöliittymään. Olen johtanut suunnittelua kymmenen hengen insinööritiimissä, jonka projekti päättyi patenttiin, ja toteuttanut asiakkaille verkkosivuja Figmasta julkaisuun asti.',
      'Olen valmistunut Aalto-yliopistosta muotoilun maisteriksi (Collaborative and Industrial Design) ja opiskelen ohjelmistokehitystä Hive Helsingissä. Koska koodaan joka päivä, suunnittelen toteutus mielessä ja pysyn mukana, kun asioita rakennetaan.',
    ],
    primaryAction: 'Katso projektini',
    secondaryAction: 'Minusta',
    featuredLabel: 'Nostetut projektit',
    allProjects: 'Kaikki projektit',
    ctaTitle: 'Tarvitsetko verkkosivut?',
    ctaText: 'Suunnittelen ja rakennan verkkosivuja pienyrityksille ja yhdistyksille, Figmasta julkaisuun asti.',
    ctaAction: 'Ota yhteyttä',
  },
}
