export const sitemapSections = [
  {
    title: 'sitemap.sections',
    links: [
      { to: '/', label: 'nav.home' },
      { to: '/projects', label: 'home.cases.navigation' },
      { to: '/personal-projects', label: 'sitemap.personalProjects' },
      { to: '/links', label: 'links.title' },
      { to: '/books', label: 'books.title' }
    ]
  },
  {
    title: 'articles.title',
    includeArticles: true,
    links: [{ to: '/articles', label: 'articles.allArticles' }]
  },
  {
    title: 'sitemap.documents',
    links: [
      { to: '/legal', label: 'home.legal.title' },
      { to: '/privacy', label: 'privacy.title' }
    ]
  }
] as const

export const sitemapPaths = [
  ...sitemapSections.flatMap(({ links }) => links.map(({ to }) => to)),
  '/sitemap'
]
