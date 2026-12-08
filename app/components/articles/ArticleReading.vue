<script setup lang="ts">
import type { Collections } from '@nuxt/content'
import ArticleCard from './ArticleCard.vue'
import ArticleLead from './ArticleLead.vue'

const props = defineProps<{ article: Collections['articles'] }>()
const { t } = useI18n()
const { data: related } = await useArticles({ limit: 2, relatedTo: props.article })
const headings = computed(() => props.article.body.toc?.links ?? [])
</script>

<template>
  <div class="articles-reading site-container">
    <article>
      <ArticleLead :article="article" detail />
      <div v-if="article.body.value.length" class="articles-reading__body">
        <nav v-if="headings.length" class="articles-reading__toc" :aria-label="t('articles.toc')">
          <p class="articles-reading__label">{{ t('articles.toc') }}</p>
          <ul class="articles-reading__links">
            <li v-for="heading in headings" :key="heading.id">
              <a :href="`#${heading.id}`">{{ heading.text }}</a>
            </li>
          </ul>
        </nav>
        <ContentRenderer :value="article" class="articles-reading__prose" />
      </div>
    </article>
    <section
      v-if="related?.length"
      class="articles-reading__related"
      aria-labelledby="related-title"
    >
      <h2 id="related-title" class="articles-reading__heading">{{ t('articles.related') }}</h2>
      <div class="articles-reading__cards">
        <ArticleCard v-for="item in related" :key="item.path" :article="item" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.articles-reading {
  padding-block-end: var(--section-gap);
}

.articles-reading__body {
  display: grid;
  grid-template-columns: minmax(11rem, 16rem) minmax(0, 66ch);
  gap: clamp(2rem, 6vw, 7rem);
  align-items: start;
  justify-content: center;
  margin-block: clamp(2rem, 5.5vw, 6rem);
}

.articles-reading__toc {
  position: sticky;
  top: calc(var(--header-height) + 1.5rem);
  padding-inline-start: 1rem;
  border-inline-start: 2px solid var(--line);
}

.articles-reading__label {
  margin: 0 0 0.7rem;
  font-weight: 680;
}

.articles-reading__links {
  display: grid;
  gap: 0.6rem;
  padding: 0;
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.45;
  list-style: none;
}

.articles-reading__links a {
  color: var(--muted);
  text-decoration: none;
}

.articles-reading__links a:hover {
  color: var(--accent);
  text-decoration: underline;
}

.articles-reading__prose {
  grid-column: 2;
  font-size: clamp(1.05rem, 1.45vw, 1.3rem);
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.articles-reading__prose :deep(h2) {
  margin: 1.7em 0 0.55em;
  font-size: clamp(1.6rem, 2.6vw, 2.65rem);
  font-weight: 710;
  line-height: 1.12;
  letter-spacing: -0.045em;
}

.articles-reading__prose :deep(p),
.articles-reading__prose :deep(ul),
.articles-reading__prose :deep(ol) {
  margin: 0 0 1em;
}

.articles-reading__prose :deep(li + li) {
  margin-block-start: 0.35em;
}

.articles-reading__prose :deep(blockquote) {
  padding: 1em 1.3em;
  margin: 1.5em 0;
  background: var(--surface-soft);
  border-inline-start: 0.2rem solid var(--accent);
  border-radius: 0 var(--control-radius) var(--control-radius) 0;
}

.articles-reading__prose :deep(a) {
  color: var(--accent);
}

.articles-reading__prose :deep(h2 a) {
  color: inherit;
  text-decoration: none;
}

.articles-reading__prose :deep(> :first-child) {
  margin-block-start: 0;
}

.articles-reading__prose :deep(:last-child) {
  margin-block-end: 0;
}

.articles-reading__related {
  padding-block-start: clamp(1.6rem, 3vw, 3rem);
  border-top: 1px solid var(--line);
}

.articles-reading__heading {
  margin: 0 0 1.25rem;
  font-size: clamp(2rem, 3.5vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.articles-reading__cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--grid-gap);
  max-width: 72rem;
}

@media (max-width: 760px) {
  .articles-reading__body {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }

  .articles-reading__toc {
    position: static;
  }

  .articles-reading__prose {
    grid-column: 1;
  }
}

@media (max-width: 560px) {
  .articles-reading__cards {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
  }
}
</style>
