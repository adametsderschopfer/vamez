<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import ArticleCard from '@/components/articles/ArticleCard.vue'
import { vScrollReveal } from '@/directives/scrollReveal'

const { t } = useI18n()
const { data: latest } = await useArticles({ limit: 6 })
const track = useTemplateRef<HTMLUListElement>('track')
const requestedSlide = ref(0)
const articleCount = computed(() => latest.value?.length ?? 0)
const upcoming = computed(() => upcomingArticleCount(articleCount.value))
const cardCount = computed(() => articleCount.value + upcoming.value)
const visibleCards = shallowRef(cardCount.value)
const showUpcoming = shallowRef(true)
const slideCount = computed(() => (showUpcoming.value ? cardCount.value : articleCount.value))
const lastSlide = computed(() => Math.max(0, slideCount.value - visibleCards.value))
const firstSlide = computed(() => Math.min(requestedSlide.value, lastSlide.value))
const isOutsideViewport = (index: number) =>
  index < firstSlide.value || index >= firstSlide.value + visibleCards.value
let resize: ResizeObserver | undefined

onMounted(() => {
  const list = track.value
  if (!list) return

  const readLayout = () => {
    const style = getComputedStyle(list)
    visibleCards.value = Number(style.getPropertyValue('--visible-cards'))
    showUpcoming.value = style.getPropertyValue('--upcoming-display').trim() !== 'none'
  }
  readLayout()
  resize = new ResizeObserver(readLayout)
  resize.observe(list)
})
onBeforeUnmount(() => resize?.disconnect())
</script>

<template>
  <section
    v-if="latest?.length"
    id="articles"
    v-scroll-reveal
    class="home-articles"
    aria-labelledby="home-articles-title"
  >
    <div class="home-articles__heading site-container">
      <h2 id="home-articles-title" class="site-section-title">{{ t('articles.title') }}</h2>
      <div class="home-articles__actions">
        <NuxtLink class="home-articles__all" to="/articles">
          {{ t('articles.allArticles') }} <ArrowUpRight :size="17" aria-hidden="true" />
        </NuxtLink>
        <div v-if="lastSlide > 0" class="home-articles__controls">
          <button
            class="home-articles__button"
            type="button"
            aria-controls="home-articles-track"
            :aria-label="t('articles.previous')"
            :disabled="firstSlide === 0"
            @click="requestedSlide = firstSlide - 1"
          >
            <ArrowLeft :size="20" aria-hidden="true" />
          </button>
          <button
            class="home-articles__button"
            type="button"
            aria-controls="home-articles-track"
            :aria-label="t('articles.next')"
            :disabled="firstSlide === lastSlide"
            @click="requestedSlide = firstSlide + 1"
          >
            <ArrowRight :size="20" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
    <div class="home-articles__viewport">
      <ul
        id="home-articles-track"
        ref="track"
        class="home-articles__track site-container"
        :style="{ '--slide-offset': -firstSlide }"
        :aria-label="t('articles.title')"
      >
        <li
          v-for="(article, index) in latest"
          :key="article.path"
          class="home-articles__slide"
          :inert="isOutsideViewport(index)"
        >
          <ArticleCard :article="article" />
        </li>
        <li
          v-for="slot in upcoming"
          :key="`upcoming-${slot}`"
          class="home-articles__slide home-articles__slide--upcoming"
          :inert="isOutsideViewport(articleCount + slot - 1)"
        >
          <ArticleCard />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.home-articles {
  --slide-gap: clamp(0.875rem, 1.8vw, 2rem);
  --slide-duration: 460ms;

  padding-bottom: var(--section-gap);
}

.home-articles__heading,
.home-articles__actions,
.home-articles__controls {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.home-articles__heading {
  flex-wrap: wrap;
  justify-content: space-between;
  margin-block-end: clamp(1.1rem, 2.25vw, 2rem);
}

.home-articles__actions {
  gap: clamp(0.65rem, 1.5vw, 1.5rem);
}

.home-articles__all {
  display: inline-flex;
  gap: 0.4rem;
  align-items: center;
  min-height: 2.75rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}

.home-articles__all:hover {
  text-decoration: underline;
}

.home-articles__button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface-soft);
  border: 0;
  border-radius: 50%;
}

.home-articles__button:enabled:hover {
  color: var(--on-accent);
  background: var(--accent);
}

.home-articles__button:disabled {
  cursor: default;
  opacity: 0.4;
}

.home-articles__viewport {
  overflow: clip;
}

.home-articles__track {
  --visible-cards: 3;
  --upcoming-display: list-item;
  --slide-step: calc((100% + var(--slide-gap)) / var(--visible-cards));

  display: grid;
  grid-auto-columns: calc(var(--slide-step) - var(--slide-gap));
  grid-auto-flow: column;
  gap: var(--slide-gap);
  padding: 0;
  margin-block: 0;
  list-style: none;
  transform: translateX(calc(var(--slide-offset) * var(--slide-step)));
}

.home-articles__slide {
  min-width: 0;
}

.home-articles__slide--upcoming {
  display: var(--upcoming-display);
}

.home-articles__slide :deep(a:focus-visible) {
  outline-offset: -2px;
}

@media (scripting: none) {
  .home-articles__track {
    grid-template-columns: repeat(var(--visible-cards), minmax(0, 1fr));
    grid-auto-flow: row;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .home-articles__track {
    transition: transform var(--slide-duration) var(--ease-out);
  }
}

@media (max-width: 950px) {
  .home-articles__track {
    --visible-cards: 2;
  }
}

@media (max-width: 600px) {
  .home-articles__track {
    --visible-cards: 1;
    --upcoming-display: none;
  }

  .home-articles__heading {
    row-gap: 0.75rem;
  }
}
</style>
