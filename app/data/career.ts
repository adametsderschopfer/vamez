import newbornIcon from '@/assets/images/career-newborn.webp'

export type CareerStop = {
  company: string
  role: string
  period?: { start: string; end?: string }
} & ({ logo: string; logoDark?: string; monochrome?: boolean } | { illustration: string })

// Dated positions are archived in 4d01e64:content/experience/ru.json.
export const careerStops: readonly CareerStop[] = [
  {
    company: 'Mozen',
    role: 'Fullstack-разработчик',
    period: { start: '2024-06' },
    logo: 'mozen.svg',
    logoDark: 'mozen-light.svg'
  },
  {
    company: 'CodePoint',
    role: 'Fullstack-разработчик',
    logo: 'codepoint.svg'
  },
  {
    company: 'Legacy Agency',
    role: 'Fullstack-разработчик',
    logo: 'legacy-agency.svg',
    logoDark: 'legacy-agency-dark.svg'
  },
  {
    company: 'ЭЛМ Технологии',
    role: 'Senior Frontend Developer',
    logo: 'elm-tech.svg',
    logoDark: 'elm-tech-dark.svg'
  },
  {
    company: 'Открытая мобильная платформа',
    role: 'Lead Developer',
    period: { start: '2024-04', end: '2024-07' },
    logo: 'omp.svg',
    logoDark: 'omp-dark.svg'
  },
  {
    company: 'Гептоп · Getarent',
    role: 'Tech Lead / Developer',
    period: { start: '2023-07', end: '2024-04' },
    logo: 'geptop.svg',
    monochrome: true
  },
  {
    company: 'АйТи Спейшл',
    role: 'Senior Frontend Developer',
    period: { start: '2022-12', end: '2023-07' },
    logo: 'itspecial.svg'
  },
  {
    company: 'Consult Info',
    role: 'Middle Frontend Developer',
    period: { start: '2021-01', end: '2022-12' },
    logo: 'consult.svg',
    logoDark: 'consult-dark.svg'
  },
  {
    company: 'ADD.Orange',
    role: 'Web Developer',
    period: { start: '2018-02', end: '2020-09' },
    illustration: newbornIcon
  }
]
