<script setup lang="ts">
import ArticleCard from './ArticleCard.vue'
import ArticleLead from './ArticleLead.vue'

const { t } = useI18n()
const { data: articles, error } = await useArticles()
if (error.value) throw error.value
const selected = ref('')
const topics = computed(() => [...new Set(articles.value?.map((article) => article.category))])
const visible = computed(() =>
  (articles.value ?? []).filter((article) => !selected.value || article.category === selected.value)
)
const lead = computed(() => visible.value[0])
const minimumArticleCount = 7
const upcoming = computed(() =>
  selected.value ? 0 : upcomingArticleCount(visible.value.length, minimumArticleCount)
)
</script>

<template>
  <section class="articles-directory site-container" aria-labelledby="articles-title">
    <div class="articles-directory__heading">
      <h1 id="articles-title" class="articles-directory__title">{{ t('articles.title') }}</h1>
      <p class="articles-directory__intro">{{ t('articles.description') }}</p>
    </div>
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
    <p v-else>{{ t('articles.empty') }}</p>
  </section>
</template>

<style scoped>
.articles-directory {
  display: grid;
  gap: clamp(1.25rem, 2vw, 2rem);
  padding-block-end: var(--section-gap);
}

.articles-directory__heading {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  align-items: end;
  justify-content: space-between;
}

.articles-directory__title {
  margin: 0;
  font-size: clamp(3.5rem, 6.5vw, 6.75rem);
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.articles-directory__intro {
  max-width: 34ch;
  margin: 0;
  font-size: clamp(1rem, 1.55vw, 1.4rem);
  line-height: 1.35;
  color: var(--muted);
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
  --article-placeholder-height: clamp(8rem, 15vw, 15rem);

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
  .articles-directory__heading {
    display: grid;
  }

  .articles-directory__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .articles-directory__grid--upcoming-only,
  .articles-directory__upcoming {
    display: none;
  }
}
</style>
