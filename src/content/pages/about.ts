/**
 * Text on the About page. Facts come from CLAUDE.md, Section 6.
 * Edit the words here; the layout lives in src/pages/About.tsx.
 * Finnish: fill in the `fi` part (anything left out is shown in English).
 */
import type { Localized } from './localized.ts'

export type TimelineItem = {
  when: string
  title: string
  place: string
  text: string
  /** Optional link to a project page, e.g. "/projects/kongsberg". */
  projectHref?: string
}

export type Publication = {
  title: string
  authors: string
  venue: string
  /** Address of the publication, when known. */
  url?: string
}

export type AboutContent = {
  title: string
  photoAlt: string
  story: string[]
  timelineLabel: string
  timeline: TimelineItem[]
  skillsLabel: string
  skillGroups: { label: string; skills: string[] }[]
  publicationsLabel: string
  publications: Publication[]
  publicationsTodo?: string
  languagesLabel: string
  languages: string[]
  cvLabel: string
  /** Link to a CV PDF without phone number and references. null until it exists. */
  cvUrl: string | null
  viewProject: string
}

export const about: Localized<AboutContent> = {
  en: {
    title: 'About me',
    photoAlt: 'Vivian Stolt at her desk, smiling over her shoulder at the camera',
    story: [
      'I started in industrial design. At Aalto University I did an MA in Collaborative and Industrial Design with a focus on UX/UI, and learned to design together with the people who will use the result: in workshops, interviews and field studies.',
      'For my master\'s thesis I designed a task-management concept for autonomous ships, a product nobody had used yet, and interviewed maritime professionals in Norwegian harbours. Before that I was the design lead in a ten-person engineering team for Wärtsilä Marine. That project ended in a patent.',
      'After graduating I spent about half a year backpacking alone through Australia and Asia, mostly by bus and train.',
      'Since 2025 I have designed and built websites for clients as a freelancer, from Figma to launch. In April 2026 I started software engineering at Hive Helsinki, where learning is project-based and peer-to-peer, with no teachers. I work best between users and code.',
    ],
    timelineLabel: 'From industrial design to code',
    timeline: [
      {
        when: '2021 to 2023',
        title: 'MA, Collaborative and Industrial Design',
        place: 'Aalto University',
        text: 'UX/UI focus.',
      },
      {
        when: 'Sep 2022 to May 2023',
        title: 'Design Lead',
        place: 'Aalto PdP / Wärtsilä Marine',
        text: 'Design lead in a ten-person international engineering team. The project ended in a Wärtsilä patent.',
        projectHref: '/projects/wartsila',
      },
      {
        when: '2023',
        title: 'UX Researcher, master\'s thesis',
        place: 'Aalto University / Kongsberg Maritime',
        text: 'A task-management concept for autonomous ship operations. The contract was extended from six to eight months.',
        projectHref: '/projects/kongsberg',
      },
      {
        when: 'After graduating',
        title: 'Career break',
        place: 'Australia and Asia',
        text: 'About half a year backpacking alone, from Sydney to Cairns, then Singapore, Malaysia, Thailand, Laos, Vietnam and Japan.',
      },
      {
        when: '2025 to now',
        title: 'Freelance UX/UI designer and web builder',
        place: 'Own business',
        text: 'Client websites from Figma to launch on Shopify, WordPress and Framer, with custom HTML and CSS.',
      },
      {
        when: 'April 2026 to now',
        title: 'Software engineering student',
        place: 'Hive Helsinki',
        text: 'Project-based and peer-to-peer, with no teachers. Projects in Go, JavaScript and SQL.',
      },
    ],
    skillsLabel: 'Skills',
    skillGroups: [
      {
        label: 'Design',
        skills: [
          'User research and usability testing',
          'Field studies and interviews',
          'User profiles and experience goals',
          'Journey mapping',
          'User flows and wireframes',
          'Figma prototyping',
          'Figma components, variants and design systems',
          'Specifications and requirements',
          'Workshops and design sprints',
          'Double Diamond',
        ],
      },
      {
        label: 'Code',
        skills: [
          'Go',
          'JavaScript',
          'TypeScript',
          'Node.js',
          'HTML and CSS',
          'SQL (SQLite)',
          'REST and JSON APIs',
          'Socket.IO',
          'Go unit tests',
          'Postman',
          'Docker',
          'Git',
          'Linux and the command line',
          'Database design (ERD)',
        ],
      },
    ],
    publicationsLabel: 'Publications',
    publications: [
      {
        title: 'Futures HCD: Human-Centred Design for Uncertain Future',
        authors: 'Joseph, A. W., Roto, V., Stolt, V.',
        venue: 'Human Work Interaction Design (HWID 2024)',
      },
      {
        title: 'Participatory Design Approach to Sustainable Voyage Planning: Case Maritime Autonomous Surface Ships',
        authors: 'Joseph, A. W., Stolt, V., Roto, V.',
        venue: 'INTERACT 2023',
      },
    ],
    publicationsTodo: '[TODO: links to the publications; confirm the Springer chapter and the paper on user experience goals for human-AI teaming in Industry 5.0]',
    languagesLabel: 'Languages',
    languages: ['Finnish (native)', 'English (excellent)'],
    cvLabel: 'Download my CV (PDF)',
    cvUrl: null,
    viewProject: 'Read the case study',
  },
}
