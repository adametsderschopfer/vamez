<script setup lang="ts">
import type { ArticleSummary } from '@/composables/useArticles'
import ArticleMeta from './ArticleMeta.vue'
import ArticleCover from './ArticleCover.vue'

defineProps<{ article?: ArticleSummary }>()
const { t } = useI18n()
</script>

<template>
  <NuxtLink v-if="article" class="articles-card" :to="article.path" :aria-label="article.title">
    <div class="articles-card__frame">
      <ArticleCover class="articles-card__art" :cover="article.cover" />
    </div>
    <ArticleMeta :article="article" />
    <h3 class="articles-card__title">{{ article.title }}</h3>
    <p v-if="article.description" class="articles-card__description">{{ article.description }}</p>
  </NuxtLink>
  <div v-else class="articles-card articles-card--upcoming">
    {{ t('articles.upcoming') }}
  </div>
</template>

<style scoped>
.articles-card {
  display: grid;
  gap: 0.45rem;
  align-content: start;
  color: var(--ink);
  overflow-wrap: anywhere;
  text-decoration: none;
  border-radius: var(--control-radius);
}

.articles-card--upcoming {
  --placeholder-line: color-mix(in srgb, var(--line) 66%, var(--muted));

  display: grid;
  place-items: center;
  align-content: center;
  height: 100%;
  min-height: clamp(14rem, 23vw, 22rem);
  padding: 1rem;
  font-size: clamp(0.95rem, 1.6vw, 1.5rem);
  font-weight: 600;
  color: var(--muted);
  text-align: center;
  text-wrap: balance;
  background: color-mix(in srgb, var(--placeholder-line) 5%, transparent);
  border: 1.5px dashed var(--placeholder-line);
  border-radius: clamp(1.15rem, 2vw, 1.75rem);
}

.articles-card__frame {
  aspect-ratio: 1.85;
  margin-block-end: 0.55rem;
  overflow: clip;
  background: var(--surface-soft);
  border-radius: clamp(1.15rem, 2vw, 1.75rem);
}

.articles-card__art {
  transition: transform var(--motion-state) var(--ease-out);
}

.articles-card__title {
  margin: 0;
  font-size: clamp(1.35rem, 2vw, 2.1rem);
  font-weight: 690;
  line-height: 1.12;
  letter-spacing: -0.045em;
}

.articles-card__description {
  max-width: 52ch;
  margin: 0;
  font-size: clamp(0.9rem, 1.1vw, 1.05rem);
  line-height: 1.45;
  color: var(--muted);
}

.articles-card:focus-visible .articles-card__title {
  color: var(--accent);
}

@media (hover: hover) {
  .articles-card:hover .articles-card__title {
    color: var(--accent);
  }

  .articles-card:hover .articles-card__art {
    transform: scale(1.035);
  }
}

@media (max-width: 600px) {
  .articles-card__frame {
    aspect-ratio: auto;
  }

  .articles-card__art {
    height: auto;
  }
}
</style>
