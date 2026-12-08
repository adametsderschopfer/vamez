<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import type { ArticleSummary } from '@/composables/useArticles'
import ArticleMeta from './ArticleMeta.vue'
import ArticleCover from './ArticleCover.vue'

defineProps<{ article: ArticleSummary; detail?: boolean }>()
const { t } = useI18n()
</script>

<template>
  <div class="articles-lead" :data-cover="article.cover">
    <div class="articles-lead__copy">
      <ArticleMeta :article="article" />
      <component :is="detail ? 'h1' : 'h2'" class="articles-lead__title">
        {{ article.title }}
      </component>
      <p v-if="article.description" class="articles-lead__description">{{ article.description }}</p>
      <span v-if="!detail" class="articles-lead__action">
        {{ t('articles.read') }} <ArrowUpRight :size="18" aria-hidden="true" />
      </span>
    </div>
    <div class="articles-lead__media">
      <ArticleCover
        class="articles-lead__art"
        :cover="article.cover"
        :alt="detail ? article.coverAlt : ''"
        prominent
      />
    </div>
  </div>
</template>

<style scoped>
.articles-lead {
  --lead-paper: #c7b1f9;
  --lead-ink: #182238;
  --articles-meta-ink: #414559;

  display: grid;
  grid-template-columns: minmax(0, 1fr) 52%;
  align-items: center;
  min-height: clamp(21rem, 30vw, 32rem);
  overflow: hidden;
  color: var(--lead-ink);
  background: var(--lead-paper);
  border-radius: var(--card-radius);
}

.articles-lead[data-cover='release'] {
  --lead-paper: #a6d8fb;
}

.articles-lead[data-cover='focus'] {
  --lead-paper: #fcd16f;
}

.articles-lead[data-cover='interview'] {
  --lead-paper: #a0dac0;
}

.articles-lead[data-cover='route'] {
  --lead-paper: #fdbe97;
}

.articles-lead[data-cover='measure'] {
  --lead-paper: #fbb8cf;
}

.articles-lead[data-cover='regional-unavailability'] {
  --lead-paper: #f0e7d6;
  --lead-ink: #152640;
}

.articles-lead__copy {
  display: grid;
  gap: clamp(0.85rem, 1.35vw, 1.5rem);
  justify-items: start;
  min-width: 0;
  padding: clamp(1.6rem, 3.8vw, 4.75rem);
  padding-inline-end: clamp(1.5rem, 2vw, 2.5rem);
}

.articles-lead__title {
  max-width: 100%;
  margin: 0;
  font-size: clamp(1.875rem, 1.5rem + 1.5vw, 3.375rem);
  font-weight: 720;
  line-height: 1.08;
  letter-spacing: -0.04em;
  overflow-wrap: anywhere;
}

.articles-lead__description {
  max-width: 42ch;
  margin: 0;
  font-size: clamp(1rem, 1.35vw, 1.3rem);
  line-height: 1.45;
}

.articles-lead__action {
  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.65rem 1.15rem;
  margin-block-start: 0.3rem;
  font-size: 0.96rem;
  font-weight: 620;
  color: white;
  background: var(--lead-ink);
  border-radius: 10rem;
}

.articles-lead__media {
  position: relative;
  align-self: stretch;
}

.articles-lead__art {
  position: absolute;
  inset: 0;
  mask-image: linear-gradient(to right, transparent, black 6%);
}

@media (max-width: 740px) {
  .articles-lead {
    grid-template-columns: minmax(0, 1fr);
  }

  .articles-lead__copy {
    gap: 0.75rem;
    padding: clamp(1.35rem, 5vw, 2.25rem);
  }

  .articles-lead__media {
    height: clamp(11rem, 54vw, 21rem);
  }

  .articles-lead__art {
    mask-image: linear-gradient(to bottom, transparent, black 16%);
  }
}
</style>
