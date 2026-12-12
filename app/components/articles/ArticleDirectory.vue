<script setup lang="ts">
import DirectoryHeader from '@/components/DirectoryHeader.vue'
import DirectoryNoMatches from '@/components/DirectoryNoMatches.vue'
import { createSearchIndex, indexField, searchTerms } from '@/utils/search'
import ArticleCard from './ArticleCard.vue'
import ArticleLead from './ArticleLead.vue'

const { t } = useI18n()
const { data: articles, error } = await useArticles()
if (error.value) throw error.value
const selected = ref('')
const topics = computed(() => [...new Set(articles.value?.map((article) => article.category))])
const query = shallowRef('')
const header = useTemplateRef('header')
const search = computed(() =>
  createSearchIndex(articles.value ?? [], (article) => [
    indexField(article.title, 0),
    indexField(article.category, 1),
    indexField(article.description ?? '', 2)
  ])
)
const terms = computed(() => searchTerms(query.value))
const visible = computed(() =>
  search
    .value(terms.value)
    .filter((article) => !selected.value || article.category === selected.value)
)
const lead = computed(() => visible.value[0])
const minimumArticleCount = 4
const upcoming = computed(() =>
  selected.value || terms.value.length
    ? 0
    : upcomingArticleCount(visible.value.length, minimumArticleCount)
)
</script>

<template>
  <section class="articles-directory site-container" aria-labelledby="articles-title">
    <DirectoryHeader ref="header" v-model="query" section="articles" />
    <div
      v-if="topics.length > 1"
      class="articles-directory__topics"
      role="group"
      :aria-label="t('articles.topics')"
    >
      <button
        v-for="topic in ['', ...topics]"
        :key="topic"
        type="button"
        class="articles-directory__topic"
        :aria-pressed="selected === topic"
        @click="selected = topic"
      >
        {{ topic || t('articles.allTopics') }}
      </button>
    </div>
    <template v-if="lead">
      <NuxtLink class="articles-directory__lead" :to="lead.path" :aria-label="lead.title">
        <ArticleLead :article="lead" />
      </NuxtLink>
      <ul
        v-if="visible.length > 1 || upcoming"
        class="articles-directory__grid"
        :class="{
          'articles-directory__grid--pair': visible.length - 1 + upcoming === 2,
          'articles-directory__grid--upcoming-only': visible.length === 1
        }"
      >
        <li v-for="article in visible.slice(1)" :key="article.path">
          <ArticleCard :article="article" />
        </li>
        <li v-for="slot in upcoming" :key="`upcoming-${slot}`" class="articles-directory__upcoming">
          <ArticleCard />
        </li>
      </ul>
    </template>
    <DirectoryNoMatches
      v-else-if="terms.length"
      :message="t('articles.noMatches')"
      @reset="header?.resetSearch()"
    />
    <p v-else>{{ t('articles.empty') }}</p>
  </section>
</template>

<style scoped>
.articles-directory {
  display: grid;
  gap: var(--directory-spacing);
  padding-block-end: var(--section-gap);
}

.articles-directory__topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.articles-directory__topic {
  min-height: 2.75rem;
  padding: 0.55rem clamp(0.8rem, 1.5vw, 1.3rem);
  font-size: 0.95rem;
  font-weight: 550;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface-soft);
  border: 0;
  border-radius: 10rem;
}

.articles-directory__topic:hover {
  background: var(--accent-soft);
}

.articles-directory__topic[aria-pressed='true'] {
  color: var(--surface);
  background: var(--ink);
}

.articles-directory__lead {
  display: block;
  color: inherit;
  text-decoration: none;
  border-radius: var(--card-radius);
}

.articles-directory__lead:is(:hover, :focus-visible) :deep(.articles-lead__action) {
  background: #254ad2;
}

.articles-directory__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(2rem, 3.5vw, 3.75rem) var(--grid-gap);
  padding: 0;
  margin: 0.5rem 0 0;
  list-style: none;
}

.articles-directory__grid--pair {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 950px) {
  .articles-directory__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .articles-directory__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .articles-directory__grid--upcoming-only,
  .articles-directory__upcoming {
    display: none;
  }
}
</style>
