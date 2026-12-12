<script setup lang="ts">
import { Volume2, VolumeX, X } from 'lucide-vue-next'
import BookPaper from './BookPaper.vue'
import BookPages from './BookPages.vue'
import type { Book } from '@/composables/useBookLibrary'

const { t } = useI18n()
const assetBase = useRuntimeConfig().app.baseURL
const dialog = useTemplateRef('dialog')
const spread = useTemplateRef('spread')
const book = shallowRef<Book>()
const pages = useTemplateRef('pages')
const phase = shallowRef<'closed' | 'open' | 'closing'>('closed')
const muted = useState('book-sounds-muted', () => false)
const openSound = useTemplateRef('openSound')
const closeSound = useTemplateRef('closeSound')
let cover: HTMLImageElement | null = null

function stopSounds() {
  openSound.value?.pause()
  closeSound.value?.pause()
}

function playSound(sound: HTMLAudioElement | null) {
  if (muted.value || !sound) return
  stopSounds()
  sound.currentTime = 0
  sound.volume = 0.55
  // Browsers can block media playback or interrupt it on a quick second click.
  void sound.play().catch(() => {})
}

function toggleSound() {
  muted.value = !muted.value
  if (muted.value) stopSounds()
}

onBeforeUnmount(stopSounds)

function alignCover(page: HTMLElement) {
  if (!cover) return
  const source = cover.getBoundingClientRect()
  const target = page.getBoundingClientRect()
  const offset = `translate(${source.left - target.left}px, ${source.top - target.top}px)`
  const scale = `scale(${source.width / target.width}, ${source.height / target.height})`
  page.style.setProperty('--origin', `${offset} ${scale}`)
}

async function open(selected: Book, origin: HTMLElement) {
  book.value = selected
  await nextTick()
  if (!dialog.value || !spread.value) return
  dialog.value.showModal()

  // Align the closed book with the cover on the shelf before turning the leaf.
  cover = origin.querySelector('img')
  alignCover(spread.value)
  spread.value.getBoundingClientRect()
  phase.value = 'open'
  playSound(openSound.value)
}

async function close() {
  if (phase.value !== 'open' || !spread.value) return
  alignCover(spread.value)
  phase.value = 'closing'
  playSound(closeSound.value)
  await nextTick()
  const animations = spread.value?.getAnimations({ subtree: true }) ?? []
  await Promise.allSettled(animations.map((animation) => animation.finished))
  dialog.value?.close()
  phase.value = 'closed'
  book.value = undefined
  cover = null
}

defineExpose({ open })
</script>

<template>
  <!-- CC0 recordings by The_Runner_01, https://freesound.org/people/The_Runner_01/sounds/554837/ -->
  <audio ref="openSound" :src="assetBase + 'sounds/book-open.mp3'" preload="auto" />
  <audio ref="closeSound" :src="assetBase + 'sounds/book-close.mp3'" preload="auto" />
  <dialog
    ref="dialog"
    class="reader"
    :class="`reader--${phase}`"
    aria-labelledby="book-title"
    @keydown.left.prevent="pages?.turn(-1)"
    @keydown.right.prevent="pages?.turn(1)"
    @cancel.prevent="close"
    @click.self="close"
  >
    <template v-if="book">
      <div ref="spread" class="reader__spread">
        <div class="reader__leaf" aria-hidden="true">
          <img class="reader__cover" :src="assetBase + book.cover" alt="" />
          <div class="reader__left">
            <BookPaper class="reader__paper-left" />
            <img :src="assetBase + book.cover" alt="" />
          </div>
        </div>
        <div class="reader__page">
          <BookPaper />
          <BookPages ref="pages" :book="book" />
        </div>
      </div>
      <div class="reader__controls">
        <button
          type="button"
          class="reader__control"
          :aria-label="t(muted ? 'books.unmute' : 'books.mute')"
          @click="toggleSound"
        >
          <component :is="muted ? VolumeX : Volume2" :size="20" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="reader__control"
          autofocus
          :aria-label="t('books.close')"
          @click="close"
        >
          <X :size="22" aria-hidden="true" />
        </button>
      </div>
    </template>
  </dialog>
</template>

<style>
html:has(.reader[open]) {
  overflow: hidden;
}
</style>

<style scoped>
.reader {
  --paper: #fff;
  --page-width: min(44vw, 30rem, 64dvh);
  --page-height: min(84dvh, calc(var(--page-width) * 1.36));
  --turn-time: 580ms;
  --lift-time: 400ms;
  --page-radius: 0 0.625rem 0.625rem 0;

  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  padding: 0;
  margin: 0;
  overflow: clip;
  color: var(--ink);
  background: transparent;
  border: 0;
}

.reader::backdrop {
  background: rgb(5 14 38 / 65%);
  backdrop-filter: blur(5px);
}

.reader__spread {
  --ink: #142038;
  --muted: #52627b;
  --accent: #2457ed;
  --accent-soft: #e9efff;
  --card-accent: var(--accent);

  position: absolute;
  top: calc(50% - var(--page-height) / 2);
  left: 50%;
  width: var(--page-width);
  height: var(--page-height);
  color: var(--ink);
  color-scheme: light;
  transform: var(--origin, none);
  transform-origin: top left;
  perspective: 2800px;
  transition: transform var(--lift-time) var(--ease-out) 250ms;
}

.reader--closed .reader__spread {
  transition: none;
}

.reader--open .reader__spread {
  transform: none;
  transition-delay: 0ms;
}

.reader__leaf,
.reader__cover,
.reader__left,
.reader__page {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--page-radius);
}

.reader__leaf {
  z-index: 1;
  transform-origin: left;
  transform-style: preserve-3d;
  transition: transform var(--turn-time) ease-in-out;
}

.reader--open .reader__leaf {
  transform: rotateY(-180deg);
  transition-delay: 95ms;
}

.reader__cover,
.reader__left {
  backface-visibility: hidden;
}

.reader__left,
.reader__page {
  filter: drop-shadow(0 1.25rem 1.75rem rgb(0 0 0 / 28%));
}

.reader__left {
  display: grid;
  place-items: center;
  transform: rotateY(180deg);
}

.reader__paper-left {
  transform: scaleX(-1);
}

.reader__left img {
  position: relative;
  width: 56%;
  max-height: 78%;
  margin-right: 4%;
  object-fit: contain;
  box-shadow: 0 0.5rem 1rem #0003;
}

.reader__controls {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  gap: 0.5rem;
}

.reader__control {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface);
  border: 0;
  border-radius: 50%;
}

@media (max-width: 46rem), (max-height: 32rem) {
  .reader {
    --page-width: min(calc(100vw - 2.5rem), 27rem);
    --page-height: min(100dvh - 6.5rem, 36rem);
  }

  .reader__spread {
    top: calc(50% - var(--page-height) / 2 + 1.5rem);
    left: calc(50% - var(--page-width) / 2);
  }

  .reader__leaf {
    pointer-events: none;
  }

  .reader__left img {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reader__spread,
  .reader__leaf {
    transition: none;
  }
}
</style>
