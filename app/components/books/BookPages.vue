<script setup lang="ts">
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import type { Book } from '@/composables/useBookLibrary'

const { book } = defineProps<{ book: Book }>()
const { t } = useI18n()
const assetBase = useRuntimeConfig().app.baseURL
const scroll = useTemplateRef('scroll')
const index = shallowRef(0)
const page = computed(() => book.pages[index.value])
const groups = computed(() =>
  (['links', 'materials'] as const).flatMap((key) => {
    const links = page.value?.[key]
    return links?.length ? [{ key, links }] : []
  })
)

function turn(step: -1 | 1) {
  const next = index.value + step
  if (!book.pages[next]) return
  if (scroll.value) {
    if (scroll.value.contains(document.activeElement)) scroll.value.focus({ preventScroll: true })
    scroll.value.scrollTop = 0
  }
  index.value = next
}

defineExpose({ turn })
</script>

<template>
  <div class="book-pages" :class="{ 'book-pages--multiple': book.pages.length > 1 }">
    <div ref="scroll" class="book-pages__scroll" tabindex="-1">
      <div class="book-pages__body">
        <img class="book-pages__thumbnail" :src="assetBase + book.cover" alt="" />
        <p class="book-pages__author">{{ book.author }}</p>
        <h2 id="book-title" class="book-pages__title">{{ book.title }}</h2>
        <p v-if="page?.note" class="book-pages__note">{{ page?.note }}</p>
        <section v-for="group in groups" :key="group.key" class="book-pages__group">
          <h3 class="book-pages__heading">{{ t(`books.${group.key}`) }}</h3>
          <a
            v-for="link in group.links"
            :key="link.url"
            class="book-pages__link"
            data-cursor-size="small"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.title }}
            <ArrowUpRight :size="18" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>

    <div v-if="book.pages.length > 1" class="book-pages__controls">
      <button
        class="book-pages__arrow"
        type="button"
        data-cursor-size="small"
        :aria-label="t('books.previousPage')"
        :aria-disabled="index === 0"
        @click="turn(-1)"
      >
        <ArrowLeft :size="20" aria-hidden="true" />
      </button>
      <span role="status" aria-atomic="true">{{
        t('books.page', { current: index + 1, total: book.pages.length })
      }}</span>
      <button
        class="book-pages__arrow"
        type="button"
        data-cursor-size="small"
        :aria-label="t('books.nextPage')"
        :aria-disabled="index === book.pages.length - 1"
        @click="turn(1)"
      >
        <ArrowRight :size="20" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.book-pages {
  --controls-height: 0rem;
}

.book-pages--multiple {
  --controls-height: 2.75rem;
}

.book-pages__scroll {
  position: absolute;
  inset: 5% 4% calc(6% + var(--controls-height)) 0;
  overflow: auto;
  overscroll-behavior: contain;
}

.book-pages__body {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: 1.5rem 8% 1.5rem 12%;
  overflow-wrap: anywhere;
}

.book-pages__thumbnail {
  display: none;
}

.book-pages__title {
  margin: 0 0 1rem;
  font-size: clamp(1.5rem, 3vw, 2.625rem);
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.book-pages__author,
.book-pages__note {
  margin: 0;
  line-height: 1.5;
  white-space: pre-line;
}

.book-pages__author {
  color: var(--muted);
}

.book-pages__heading {
  margin: 0;
  font-size: clamp(1.125rem, 1.6vw, 1.375rem);
  letter-spacing: -0.035em;
}

.book-pages__link {
  display: flex;
  gap: 0.5rem;
  align-items: baseline;
  justify-content: space-between;
  padding-block: 0.625rem;
  line-height: 1.45;
  color: var(--accent);
  text-decoration-color: color-mix(in srgb, currentcolor 35%, transparent);
}

.book-pages__link:hover {
  text-decoration-color: currentcolor;
}

.book-pages__link svg {
  flex-shrink: 0;
  align-self: flex-start;
  margin-top: 0.125rem;
}

.book-pages__controls {
  position: absolute;
  inset: auto 4% 6% 0;
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  height: var(--controls-height);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}

.book-pages__arrow {
  display: grid;
  place-items: center;
  width: var(--controls-height);
  height: var(--controls-height);
  padding: 0;
  color: var(--ink);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 50%;
}

.book-pages__arrow[aria-disabled='false']:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.book-pages__arrow[aria-disabled='true'] {
  cursor: default;
  opacity: 0.25;
}

@media (max-width: 46rem) and (min-height: 40rem) {
  .book-pages__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .book-pages__note,
  .book-pages__group {
    grid-column: 1 / -1;
  }

  .book-pages__thumbnail {
    display: block;
    grid-area: 1 / 2 / 3;
    width: clamp(2.25rem, 12vw, 3.5rem);
    border-radius: 0.25rem;
    box-shadow: 0 0.5rem 1rem #0002;
  }
}
</style>
