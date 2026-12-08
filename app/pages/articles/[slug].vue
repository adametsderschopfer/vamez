<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import ArticleReading from '@/components/articles/ArticleReading.vue'

definePageMeta({ seoPage: 'article', key: (route) => route.path })
const { t } = useI18n()
const config = useRuntimeConfig()
const path = `/articles/${useRoute().params.slug}`
const { data, error } = await useAsyncData(`articles-entry:${path}`, () =>
  queryCollection('articles').path(path).first()
)
if (error.value) throw error.value
if (!data.value)
  throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })
const article = data.value
const url = new URL(config.app.baseURL + article.path.slice(1), config.public.siteUrl).href
const image = new URL(
  `${config.app.baseURL}images/articles/${article.cover}.webp`,
  config.public.siteUrl
).href
const title = `${article.title} — ${t('articles.seoTitle')}`
const imageAlt = article.coverAlt || article.title

useSeoMeta({
  title,
  description: article.description,
  ogType: 'article',
  ogTitle: article.title,
  ogDescription: article.description,
  ogImage: image,
  ogImageType: 'image/webp',
  ogImageWidth: 1200,
  ogImageHeight: 800,
  ogImageAlt: imageAlt,
  articlePublishedTime: article.published,
  articleSection: article.category,
  twitterTitle: article.title,
  twitterDescription: article.description,
  twitterImage: image,
  twitterImageAlt: imageAlt
})
useHead({
  script: [
    {
      key: 'articles-posting',
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        isPartOf: { '@id': `${config.public.siteUrl}/#website` },
        headline: article.title,
        description: article.description,
        articleSection: article.category,
        inLanguage: 'ru-RU',
        datePublished: article.published,
        image,
        author: { '@id': `${config.public.siteUrl}/#person` }
      })
    }
  ]
})
</script>

<template>
  <InteriorPageLayout wide back-to="/articles" :back-label="t('articles.back')">
    <ArticleReading :article="article" />
  </InteriorPageLayout>
</template>
