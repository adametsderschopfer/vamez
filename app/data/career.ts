export type CareerStop = {
  company: string
  role: string
  period?: { start: string; end?: string }
  // Coordinates on the illustrated panorama, measured from its top left.
  summit: { x: number; y: number }
}

// Dated positions are archived in 4d01e64:content/experience/ru.json.
export const careerStops: readonly CareerStop[] = [
  {
    company: 'ADD.Orange',
    summit: { x: 0.05, y: 0.86 },
    role: 'Web Developer',
    period: { start: '2018-02', end: '2020-09' }
  },
  {
    company: 'Consult Info',
    summit: { x: 0.131, y: 0.8 },
    role: 'Middle Frontend Developer',
    period: { start: '2021-01', end: '2022-12' }
  },
  {
    company: 'АйТи Спейшл',
    summit: { x: 0.194, y: 0.738 },
    role: 'Senior Frontend Developer',
    period: { start: '2022-12', end: '2023-07' }
  },
  {
    company: 'Гептоп · Getarent',
    role: 'Tech Lead / Developer',
    summit: { x: 0.328, y: 0.537 },
    period: { start: '2023-07', end: '2024-04' }
  },
  {
    company: 'Открытая мобильная платформа',
    summit: { x: 0.454, y: 0.617 },
    role: 'Lead Developer',
    period: { start: '2024-04', end: '2024-07' }
  },
  {
    company: 'ЭЛМ Технологии',
    summit: { x: 0.502, y: 0.603 },
    role: 'Senior Frontend Developer'
  },
  {
    company: 'Legacy Agency',
    summit: { x: 0.593, y: 0.5 },
    role: 'Fullstack-разработчик'
  },
  {
    company: 'CodePoint',
    summit: { x: 0.791, y: 0.317 },
    role: 'Fullstack-разработчик'
  },
  {
    company: 'Mozen',
    summit: { x: 0.935, y: 0.234 },
    role: 'Fullstack-разработчик',
    period: { start: '2024-06' }
  }
]
