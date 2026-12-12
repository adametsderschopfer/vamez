import { defineEventHandler, setHeader } from 'h3'
import { queryCollection } from '@nuxt/content/server'

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig(event)
  const siteUrl = String(runtimeConfig.public.siteUrl || 'https://vamez.ru').replace(/\/$/, '')
  const articles = await queryCollection(event, 'articles')
    .select('path')
    .order('path', 'ASC')
    .all()
  const paths = [
    '/',
    '/projects',
    '/personal-projects',
    '/articles',
    ...articles.map(({ path }) => path),
    '/links',
    '/books',
    '/legal',
    '/privacy'
  ]

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((path) => `  <url><loc>${escapeXml(`${siteUrl}${path}`)}</loc></url>`).join('\n') +
    `\n</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=UTF-8')
  return xml
})
