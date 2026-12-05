<script setup lang="ts">
import golosCyrillic from '@/assets/fonts/golos-text-cyrillic.woff2?url'
import golosLatin from '@/assets/fonts/golos-text-latin.woff2?url'

const { t, locale } = useI18n()
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const i18nHead = useLocaleHead({ seo: true })

const appBaseUrl = computed(() => String(runtimeConfig.app.baseURL || '/').replace(/\/?$/, '/'))
const baseUrl = computed(() =>
  String(runtimeConfig.public.siteUrl || 'https://vamez.ru').replace(/\/$/, '')
)
const canonicalUrl = computed(
  () =>
    i18nHead.value.link?.find((link) => link.rel === 'canonical')?.href ||
    `${baseUrl.value}${route.path}`
)
const socialImageUrl = computed(
  () => `${baseUrl.value}${appBaseUrl.value}social-${locale.value}.png`
)
const metrikaScriptUrl = computed(() => `${appBaseUrl.value}metrika.js`)
const analyticsReady = ref(false)
onNuxtReady(() => {
  analyticsReady.value = !import.meta.dev
})
const localeLanguage = computed(() => (locale.value === 'ru' ? 'ru-RU' : 'en-US'))
const pageMeta = computed(() => {
  switch (route.meta.seoPage) {
    case 'links':
      return { title: 'links.title', description: 'links.description', type: 'CollectionPage' }
    case 'legal':
      return { title: 'home.legal.title', description: 'home.legal.description', type: 'WebPage' }
    case 'privacy':
      return { title: 'privacy.title', description: 'privacy.description', type: 'WebPage' }
    case 'projects':
      return {
        title: 'portfolio.seo.title',
        description: 'portfolio.seo.description',
        type: 'CollectionPage'
      }
    default:
      return { title: 'seo.ogTitle', description: 'seo.description', type: 'ProfilePage' }
  }
})
const pageTitle = computed(() => t(pageMeta.value.title))
const pageDescription = computed(() => t(pageMeta.value.description))
const personId = computed(() => `${baseUrl.value}/#person`)
const personSchema = await usePersonSchema(baseUrl)
const structuredData = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    personSchema.value,
    {
      '@id': `${baseUrl.value}/#website`,
      '@type': 'WebSite',
      author: { '@id': personId.value },
      inLanguage: localeLanguage.value,
      name: 'Vamez',
      url: baseUrl.value
    },
    {
      '@id': `${canonicalUrl.value}#webpage`,
      '@type': pageMeta.value.type,
      about: { '@id': personId.value },
      ...(pageMeta.value.type === 'ProfilePage' ? { mainEntity: { '@id': personId.value } } : {}),
      description: pageDescription.value,
      inLanguage: localeLanguage.value,
      isPartOf: { '@id': `${baseUrl.value}/#website` },
      name: pageTitle.value,
      url: canonicalUrl.value
    }
  ]
}))

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  title: pageTitle.value,
  link: [
    ...[golosCyrillic, golosLatin].map((href) => ({
      rel: 'preload' as const,
      as: 'font' as const,
      type: 'font/woff2',
      crossorigin: 'anonymous' as const,
      href
    })),
    ...(i18nHead.value.link?.filter((link) => link.rel !== 'alternate') || [])
  ],
  noscript: [
    {
      key: 'yandex-metrika-fallback',
      tagPosition: 'bodyClose',
      innerHTML:
        '<div><img src="https://mc.yandex.ru/watch/108521187" style="position:absolute;left:-9999px" alt=""></div>'
    }
  ],
  script: [
    ...(analyticsReady.value
      ? [{ key: 'yandex-metrika', src: metrikaScriptUrl.value, defer: true }]
      : []),
    {
      key: 'website-structured-data',
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData.value)
    }
  ],
  meta: [
    ...(i18nHead.value.meta || []),
    { name: 'robots', content: locale.value === 'en' ? 'noindex, follow' : 'index, follow' },
    { name: 'description', content: pageDescription.value },
    { name: 'image', content: socialImageUrl.value },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Vamez' },
    { property: 'og:title', content: pageTitle.value },
    { property: 'og:description', content: pageDescription.value },
    { property: 'og:url', content: canonicalUrl.value },
    { property: 'og:image', content: socialImageUrl.value },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: pageTitle.value },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: pageTitle.value },
    { name: 'twitter:description', content: pageDescription.value },
    { name: 'twitter:image', content: socialImageUrl.value },
    { name: 'twitter:image:alt', content: pageTitle.value }
  ]
}))
</script>

<template>
  <div class="app-shell">
    <NuxtRouteAnnouncer />
    <NuxtPage />
    <ClientOnly>
      <InkCursor />
    </ClientOnly>
  </div>
</template>
