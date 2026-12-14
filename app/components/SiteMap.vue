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
  --branch: clamp(2rem, 4vw, 4rem);
  --stem: 1.5rem;
  --wire: color-mix(in srgb, var(--accent) 44%, var(--page-bg));
  --stroke: 2px;
  --bend: 1rem;
  --link-gap: 0.75rem;
  --node: 0.75rem;

  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-block: 0.5rem var(--section-gap);
}

.site-map__title {
  position: relative;
  grid-column: 1 / -1;
  justify-self: center;
  margin: 0 0 var(--branch);
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  font-weight: 750;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.site-map__title::after {
  position: absolute;
  top: 100%;
  left: 50%;
  height: var(--branch);
  content: '';
  border-left: var(--stroke) solid var(--accent);
}

.site-map__section {
  position: relative;
  padding: var(--branch) var(--grid-gap) 0;
}

.site-map__section::before {
  position: absolute;
  inset: 0 0 auto;
  height: var(--branch);
  content: '';
  border-top: var(--stroke) solid var(--accent);
}

.site-map__section:first-of-type::before {
  left: 50%;
  border-left: var(--stroke) solid var(--accent);
  border-top-left-radius: var(--bend);
}

.site-map__section:last-of-type::before {
  right: 50%;
  border-right: var(--stroke) solid var(--accent);
  border-top-right-radius: var(--bend);
}

.site-map__section:not(:first-of-type, :last-of-type)::after {
  position: absolute;
  top: 0;
  left: 50%;
  height: var(--branch);
  content: '';
  border-left: var(--stroke) solid var(--accent);
}

.site-map__heading {
  padding: 0.65em 1em;
  margin: 0;
  font-size: clamp(1.25rem, 2vw, 2rem);
  font-weight: 650;
  color: var(--accent);
  letter-spacing: -0.035em;
  background: var(--accent-soft);
  border-radius: var(--control-radius);
}

.site-map__list {
  padding: 0;
  margin: 0 0 0 var(--stem);
  list-style: none;
}

.site-map__list > li {
  position: relative;
  padding: var(--link-gap) 0 0 var(--stem);
}

.site-map__list > li::before {
  position: absolute;
  inset: 0 auto 0 0;
  content: '';
  border-left: var(--stroke) solid var(--wire);
}

.site-map__list > li:last-child::before {
  display: none;
}

.site-map__link {
  --inlet: calc(50% + var(--link-gap) / 2);

  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.75rem;
  align-items: center;
  min-height: 2.75rem;
  padding-block: 0.625rem;
  padding-left: 1rem;
  font-size: clamp(1rem, 1.35vw, 1.375rem);
  font-weight: 500;
  line-height: 1.35;
  color: var(--ink);
  overflow-wrap: anywhere;
  text-decoration: none;
}

.site-map__link::before,
.site-map__link::after {
  position: absolute;
  content: '';
}

.site-map__link::before {
  top: 0;
  left: 0;
  width: var(--stem);
  height: var(--inlet);
  border-bottom: var(--stroke) solid var(--wire);
  border-left: var(--stroke) solid var(--wire);
  border-bottom-left-radius: var(--bend);
}

.site-map__link::after {
  top: var(--inlet);
  left: var(--stem);
  width: var(--node);
  height: var(--node);
  background: var(--page-bg);
  border: var(--stroke) solid var(--accent);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.site-map__link :deep(svg) {
  color: var(--muted);
}

.site-map__section:focus-within .site-map__heading,
.site-map__section:hover .site-map__heading {
  color: var(--on-accent);
  background: var(--accent);
}

.site-map__link:is(:hover, :focus-visible) {
  --wire: var(--accent);

  color: var(--accent);
}

.site-map__link:is(:hover, :focus-visible)::after {
  background: var(--accent);
  box-shadow: 0 0 0 0.3rem var(--accent-soft);
}

@media (max-width: 54rem) {
  .site-map {
    grid-template-columns: minmax(0, 1fr);
  }

  .site-map__title {
    justify-self: start;
    margin: 0;
  }

  .site-map__title::after,
  .site-map__section::before,
  .site-map__section::after {
    display: none;
  }

  .site-map__section {
    padding-inline: 0;
  }
}
</style>
