import type { Collections } from '@nuxt/content'

export type ArticleSummary = Pick<
  Collections['articles'],
  'path' | 'title' | 'description' | 'cover' | 'coverAlt' | 'category' | 'published'
>

export function upcomingArticleCount(publishedCount: number, minimumCount = 3) {
  return Math.max(0, minimumCount - Math.max(1, publishedCount))
}

export function useArticles(
  options: {
    limit?: number
    relatedTo?: Pick<ArticleSummary, 'category' | 'path'>
  } = {}
) {
  const { limit, relatedTo } = options
  const key = `article-summaries:${relatedTo?.path ?? 'all'}:${limit ?? 'all'}`
  return useAsyncData(key, () => {
    const query = queryCollection('articles')
      .select('path', 'title', 'description', 'cover', 'coverAlt', 'category', 'published')
      .order('published', 'DESC')
      .order('path', 'ASC')
    if (relatedTo)
      query.where('category', '=', relatedTo.category).where('path', '<>', relatedTo.path)
    if (limit !== undefined) query.limit(limit)
    return query.all()
  })
}
