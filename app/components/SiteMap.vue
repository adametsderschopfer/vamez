<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import { sitemapSections } from '#shared/sitemap'

const { t } = useI18n()
const { data: articles, error } = await useArticles()
if (error.value) throw error.value

const sections = computed(() =>
  sitemapSections.map((section) => ({
    title: t(section.title),
    links: [
      ...section.links.map(({ to, label }) => ({ to, label: t(label) })),
      ...('includeArticles' in section && section.includeArticles
        ? (articles.value ?? []).map(({ path, title }) => ({ to: path, label: title }))
        : [])
    ]
  }))
)
</script>

<template>
  <nav class="site-map site-container" aria-labelledby="site-map-title">
    <h1 id="site-map-title" class="site-map__title">{{ t('sitemap.title') }}</h1>
    <section v-for="section in sections" :key="section.title" class="site-map__section">
      <h2 class="site-map__heading">{{ section.title }}</h2>
      <ul class="site-map__list">
        <li v-for="link in section.links" :key="link.to">
          <NuxtLink class="site-map__link" :to="link.to">
            {{ link.label }}
            <ArrowUpRight :size="20" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </section>
  </nav>
</template>

<style scoped>
.site-map {
  --section-space: clamp(1.5rem, 4vw, 3.5rem);

  padding-bottom: var(--section-space);
}

.site-map__title {
  margin: 0 0 var(--section-space);
  font-size: clamp(2.5rem, 5.5vw, 5.5rem);
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.045em;
}

.site-map__section {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem;
  padding-block: var(--section-space);
  border-top: 1px solid var(--line);
}

.site-map__heading {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  letter-spacing: -0.035em;
}

.site-map__list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.site-map__link {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: center;
  min-height: 2.75rem;
  padding-block: 0.5rem;
  font-size: clamp(1rem, 1.6vw, 1.375rem);
  font-weight: 500;
  color: var(--ink);
  overflow-wrap: anywhere;
  text-decoration: none;
}

.site-map__link:hover,
.site-map__link:focus-visible {
  color: var(--accent);
  text-decoration: underline;
}

@media (max-width: 42rem) {
  .site-map__section {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
