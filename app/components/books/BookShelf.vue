<script setup lang="ts">
import { BookOpen } from 'lucide-vue-next'
import type { Book } from '@/composables/useBookLibrary'

const { t } = useI18n()
const assetBase = useRuntimeConfig().app.baseURL
defineProps<{ name: string; books: Book[] }>()
const emit = defineEmits<{ open: [book: Book, origin: HTMLElement] }>()

function canOpen(book: Book) {
  return book.pages.length > 0
}

function openBook(book: Book, event: MouseEvent) {
  if (canOpen(book) && event.currentTarget instanceof HTMLElement) {
    emit('open', book, event.currentTarget)
  }
}
</script>

<template>
  <section class="shelf">
    <h2 class="shelf__title">
      {{ name }} <sup>{{ books.length }}</sup>
    </h2>
    <div class="shelf__grid">
      <component
        :is="canOpen(book) ? 'button' : 'div'"
        v-for="book in books"
        :key="book.cover"
        class="volume"
        :type="canOpen(book) ? 'button' : undefined"
        :aria-label="canOpen(book) ? t('books.open', book) : undefined"
        :aria-haspopup="canOpen(book) ? 'dialog' : undefined"
        @click="openBook(book, $event)"
      >
        <span class="volume__cover">
          <img :src="assetBase + book.cover" alt="" loading="lazy" draggable="false" />
        </span>
        <span class="volume__title">
          {{ book.title }}
          <BookOpen v-if="canOpen(book)" :size="17" aria-hidden="true" />
        </span>
        <span class="volume__author">{{ book.author }}</span>
      </component>
      <!-- Empty tracks collapse because only real books give a row its height. -->
      <span v-for="slot in 10" :key="slot" class="shelf__slot" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.shelf {
  --cover-ratio: 0.636;
  --cover-radius: 0.25rem 0.5rem 0.5rem 0.25rem;
  --shelf-gap: clamp(1rem, 2.1vw, 2.5rem);
  --cover-min: clamp(6.0625rem, 8.3vw, 10rem);

  min-width: 0;
}

.shelf__title {
  margin: 0;
  font-size: clamp(1.75rem, 2.75vw, 3.25rem);
  font-weight: 740;
  line-height: 1.1;
  letter-spacing: -0.045em;
}

.shelf__title sup {
  font-size: 0.52em;
  font-weight: 550;
  color: var(--muted);
}

.shelf__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--cover-min), 1fr));
  column-gap: var(--shelf-gap);
}

@media (max-width: 22.25rem) {
  .shelf__grid {
    grid-template-columns: repeat(2, 30.4%);
    justify-content: space-around;
  }
}

.shelf__slot {
  position: relative;
  overflow: clip;
}

.volume__cover,
.shelf__slot::before {
  width: 90%;
  aspect-ratio: var(--cover-ratio);
}

.shelf__slot::before {
  position: absolute;
  top: var(--shelf-gap);
  left: 0;
  content: '';
  background: color-mix(in srgb, var(--surface-soft) 36%, transparent);
  border: 2px dashed color-mix(in srgb, var(--line) 84%, var(--muted));
  border-radius: var(--cover-radius);
}

.volume {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
  padding: 0;
  margin-top: var(--shelf-gap);
  container-type: inline-size;
  color: var(--ink);
  text-align: left;
  background: none;
  border: none;
  border-radius: var(--cover-radius);
}

.volume__cover {
  position: relative;
  display: block;
  margin-bottom: 1.125rem;
  background: var(--surface-soft);
  border-radius: inherit;
  box-shadow:
    1px 2px #d8d3c8,
    2px 4px #fff9ee,
    3px 5px #9b9283,
    4px 6px #472719,
    0 0.875rem 1rem -0.5rem rgb(20 32 56 / 30%);
  transform-origin: left;
  transition: transform var(--motion-state) var(--ease-out);
}

.volume__cover img,
.volume__cover::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.volume__cover::after {
  content: '';
  background: linear-gradient(
    90deg,
    #0004,
    #fff4 2%,
    #fff1 4%,
    #0004 6%,
    #fff2 7%,
    transparent 10%
  );
  box-shadow:
    inset 0 1px 1px #fff6,
    inset -1px -1px 2px #0004;
}

.volume__title,
.volume__author {
  min-width: 6.625rem;
}

.volume__title {
  font-size: clamp(0.8125rem, 12cqw, 1.125rem);
  font-weight: 680;
  letter-spacing: -0.025em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.volume__title svg {
  display: inline;
  width: 1em;
  height: 1em;
  vertical-align: middle;
  color: var(--accent);
}

.volume__author {
  margin-top: 0.25rem;
  font-size: clamp(0.8125rem, 10cqw, 1rem);
  color: var(--muted);
  overflow-wrap: anywhere;
}

button.volume {
  cursor: pointer;
}

button.volume:is(:hover, :focus-visible) {
  color: var(--accent);
}

@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  button.volume:is(:hover, :focus-visible) .volume__cover {
    transform: perspective(60rem) translateY(-0.375rem) rotateY(-10deg);
  }
}
</style>
