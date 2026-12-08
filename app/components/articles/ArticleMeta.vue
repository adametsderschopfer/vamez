<script setup lang="ts">
import type { ArticleSummary } from '@/composables/useArticles'

const props = defineProps<{ article: ArticleSummary }>()
const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
})
const date = computed(() => dateFormat.format(new Date(props.article.published)))
</script>

<template>
  <div class="articles-meta">
    <span class="articles-meta__category">{{ article.category }}</span>
    <time class="articles-meta__date" :datetime="article.published">{{ date }}</time>
  </div>
</template>

<style scoped>
.articles-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.65rem;
  align-items: baseline;
  font-size: clamp(0.78rem, 1vw, 0.9rem);
  line-height: 1.5;
  color: var(--articles-meta-ink, var(--muted));
}

.articles-meta__category {
  font-weight: 650;
}

.articles-meta__date::before {
  display: inline-block;
  width: 0.22rem;
  height: 0.22rem;
  margin-inline-end: 0.65rem;
  vertical-align: 0.18em;
  content: '';
  background: currentcolor;
  border-radius: 50%;
}
</style>
