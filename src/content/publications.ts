/**
 * Vivian's publications, newest first. Shown on the front page and on the About page.
 * To add one, copy a block and change the texts. Titles stay in their original language.
 */
import type { PublicationItem } from '../blocks/PublicationList.tsx'

/** Written in bold in the author lists. */
export const VIVIAN_AS_AUTHOR = 'Stolt, V.'

export const publications: PublicationItem[] = [
  {
    year: 2026,
    title: 'User Experience Goals for Designing Human-AI Teaming in Industry 5.0',
    url: 'https://research.aalto.fi/en/publications/user-experience-goals-for-designing-human-ai-teaming-in-industry-/',
    venue: 'HWID 2026 · Human Work Interaction Design, London, UK · Conference paper',
    authors: ['Joseph, A. W.', 'Roto, V.', 'Stolt, V.'],
    citation:
      'Joseph, A., Roto, V., Stolt, V. User Experience Goals for Designing Human-AI Teaming in Industry 5.0. In: Human Work Interaction Design (HWID 2026): Harmonisation of Human and Machine Intelligence in the 5th Industrial Revolution (5IR) Workplace. University of West London, London, United Kingdom, 17–18 June 2026. 14 pages.',
  },
  {
    year: 2025,
    title: 'Futures HCD - Human-Centred Design for Uncertain Future',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-95334-7_2',
    venue: 'HWID 2024 · Human Work Interaction Design. Sustainable Workplaces by Design',
    authors: ['Joseph, A. W.', 'Roto, V.', 'Stolt, V.'],
    citation:
      'Joseph, A. W., Roto, V., Stolt, V. (2025). Futures HCD - Human-Centred Design for Uncertain Future. In: Barricelli, B. R., Valtolina, S., Bouzekri, E., Locoro, A., Mentler, T. (eds) Human Work Interaction Design. Sustainable Workplaces by Design. HWID 2024. Springer, pp. 20–38. https://doi.org/10.1007/978-3-031-95334-7_2',
  },
  {
    year: 2024,
    title:
      'Participatory Design Approach to Sustainable Voyage Planning – Case Maritime Autonomous Surface Ships',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-61688-4_38',
    venue: 'INTERACT 2023 · Design for Equality and Justice',
    authors: ['Joseph, A. W.', 'Stolt, V.', 'Roto, V.'],
    citation:
      'Joseph, A. W., Stolt, V., Roto, V. (2024). Participatory Design Approach to Sustainable Voyage Planning – Case Maritime Autonomous Surface Ships. In: Bramwell-Dicks, A., Evans, A., Winckler, M., Petrie, H., Abdelnour-Nocera, J. (eds) Design for Equality and Justice. INTERACT 2023. Springer, pp. 388–393. https://doi.org/10.1007/978-3-031-61688-4_38',
  },
]
