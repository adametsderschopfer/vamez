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
    <div class="articles-card__frame articles-card__frame--upcoming">
      <span>{{ t('articles.upcoming') }}</span>
    </div>
    <div class="articles-card__meta-outline" aria-hidden="true">
      <span class="articles-card__line" />
      <span class="articles-card__line" />
    </div>
    <div class="articles-card__title articles-card__title--upcoming" aria-hidden="true">
      <span class="articles-card__line" />
      <span class="articles-card__line articles-card__line--short" />
    </div>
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
}

.articles-card__frame {
  aspect-ratio: 1.85;
  margin-block-end: 0.55rem;
  overflow: clip;
  background: var(--surface-soft);
  border-radius: clamp(1.15rem, 2vw, 1.75rem);
}

.articles-card__frame--upcoming {
  display: grid;
  place-items: center;
  width: 100%;
  max-height: var(--article-placeholder-height, none);
  padding: 1rem;
  font-size: clamp(0.95rem, 1.6vw, 1.5rem);
  font-weight: 600;
  color: var(--muted);
  text-align: center;
  text-wrap: balance;
}

.articles-card__frame--upcoming,
.articles-card__line {
  background: color-mix(in srgb, var(--placeholder-line) 5%, transparent);
  border: 1.5px dashed var(--placeholder-line);
}

.articles-card__line {
  height: 0.8em;
  border-radius: 0.25rem;
}

.articles-card__line--short {
  width: 70%;
}

.articles-card__meta-outline {
  display: grid;
  grid-template-columns: 7.5ch 12ch;
  gap: 0.65rem;
  align-items: center;
  min-height: 1.5em;
  font-size: clamp(0.78rem, 1vw, 0.9rem);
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

.articles-card__title--upcoming {
  display: grid;
  gap: 0.35em;
  width: 86%;
  padding-block: 0.15em;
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
  .articles-card__frame:not(.articles-card__frame--upcoming) {
    aspect-ratio: auto;
  }

  .articles-card__art {
    height: auto;
  }
}
</style>
