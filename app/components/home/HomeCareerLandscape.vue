<script setup lang="ts">
import { careerStops } from '@/data/career'
import HomeCareerTrail from './HomeCareerTrail.vue'

const { t } = useI18n()
const active = shallowRef<number>()
const range = useTemplateRef('range')

function dismiss() {
  active.value = undefined
}

function dismissOutside(event: PointerEvent) {
  if (active.value === undefined) return
  if (event.target instanceof Element && !event.target.closest('.career-landscape__caption'))
    dismiss()
}

function showDetails(index: number, event: Event) {
  active.value = index
  const viewport = range.value
  if (!viewport || viewport.scrollWidth <= viewport.clientWidth) return
  const button = event.currentTarget as HTMLButtonElement
  const panel = button.querySelector('.career-landscape__panel')
  if (!panel) return
  const frame = viewport.getBoundingClientRect()
  const box = panel.getBoundingClientRect()
  const gutter = 12
  const offset =
    Math.min(0, box.left - frame.left - gutter) || Math.max(0, box.right - frame.right + gutter)
  if (!offset) return
  viewport.scrollBy({
    left: offset,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}

function toggle(index: number, event: MouseEvent) {
  const mouse =
    'pointerType' in event ? event.pointerType === 'mouse' : matchMedia('(hover: hover)').matches
  if (event.detail && mouse) return
  if (active.value === index) dismiss()
  else showDetails(index, event)
}

onMounted(() => document.addEventListener('pointerdown', dismissOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', dismissOutside))

function formatMonth(month: string) {
  const [year, number] = month.split('-')
  return `${number}.${year}`
}
</script>

<template>
  <section id="career" class="career-landscape" :aria-label="t('home.career.route')">
    <div ref="range" class="career-landscape__range" @keydown.esc="dismiss">
      <div class="career-landscape__scene">
        <div class="career-landscape__art" aria-hidden="true">
          <span class="career-landscape__panorama" />
        </div>
        <HomeCareerTrail class="career-landscape__route" />
        <ol class="career-landscape__stages" role="list">
          <li
            v-for="(stop, index) in careerStops"
            :key="stop.company"
            class="career-landscape__stage"
            :class="{
              'career-landscape__stage--below': [3, 5, 7, 8].includes(index),
              'career-landscape__stage--active': active === index
            }"
            :style="{
              '--summit-x': stop.summit.x * 100 + '%',
              '--summit-y': stop.summit.y * 100 + '%'
            }"
          >
            <button
              class="career-landscape__caption"
              type="button"
              data-cursor="eye"
              :aria-expanded="active === index"
              @pointerenter="$event.pointerType === 'mouse' && (active = index)"
              @pointerleave="$event.pointerType === 'mouse' && dismiss()"
              @focus="
                ($event.target as HTMLElement).matches(':focus-visible') &&
                showDetails(index, $event)
              "
              @blur="active === index && dismiss()"
              @click="toggle(index, $event)"
            >
              <span class="career-landscape__summit" aria-hidden="true" />
              <span class="career-landscape__company">{{ stop.company }}</span>
              <span class="career-landscape__panel" :aria-hidden="active !== index">
                <span class="career-landscape__details">
                  <span>{{ stop.role }}</span>
                  <span v-if="stop.period" class="career-landscape__period">
                    <time :datetime="stop.period.start">{{ formatMonth(stop.period.start) }}</time>
                    —
                    <time v-if="stop.period.end" :datetime="stop.period.end">{{
                      formatMonth(stop.period.end)
                    }}</time>
                    <template v-else>{{ t('home.career.present') }}</template>
                  </span>
                </span>
              </span>
            </button>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.career-landscape {
  position: relative;
  min-width: 0;
  min-height: 0;
  container-type: size;
}

/* RTL starts a scrollable range at its most recent (rightmost) summit.
   The illustrated route itself always reads chronologically from left to right. */
.career-landscape__range {
  width: 100%;
  height: 100%;
  overflow: clip;
}

.career-landscape__scene {
  --leader: clamp(0.875rem, 6cqh, 1.5rem);
  --visible-side: 0px;

  position: relative;
  width: 100%;
  height: 100%;
  background-color: var(--page-bg);
  isolation: isolate;
  direction: ltr;
}

.career-landscape__art,
.career-landscape__stages {
  position: absolute;
  inset: 0;
}

.career-landscape__art {
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, transparent, black 10%, black 100%);
}

.career-landscape__route,
.career-landscape__panorama {
  position: absolute;
  top: 0;
  left: var(--visible-side);
  display: block;
  width: calc(100% - 2 * var(--visible-side));
  height: 100%;
}

.career-landscape__panorama {
  background: url('@/assets/images/career-mountain-panorama.webp') center / 100% 100% no-repeat;
}

[data-theme='dark'] .career-landscape__art {
  mix-blend-mode: screen;
}

[data-theme='dark'] .career-landscape__panorama {
  /* Map the off-white sky to black so screen blending reveals the page background. */
  filter: grayscale(1) contrast(1.06) invert(1) brightness(1.4);
}

.career-landscape__stages {
  padding: 0;
  margin: 0;
  list-style: none;
}

.career-landscape__stage {
  --anchor: 50%;
  --pivot: bottom;
  --radius: 0.75rem;
  --caption-y: calc(-100% - var(--leader));
  --point-y: calc(100% + var(--leader));

  position: absolute;
  top: var(--summit-y);
  left: var(--summit-x);
  width: max-content;
  max-width: 12rem;
  translate: calc(-1 * var(--anchor)) var(--caption-y);
}

.career-landscape__stage--below {
  --pivot: top;
  --caption-y: var(--leader);
  --point-y: calc(-1 * var(--leader));
  --leader: clamp(1.125rem, 9cqh, 2.25rem);
}

.career-landscape__stage--active {
  z-index: 1;
}

.career-landscape__stage:first-child {
  --anchor: 40%;
}

.career-landscape__stage:first-child .career-landscape__panel {
  --panel-offset: 0%;

  left: 0;
}

.career-landscape__stage:nth-child(2) {
  --leader: clamp(4.25rem, 26cqh, 6rem);
}

.career-landscape__stage:nth-child(5) {
  --anchor: 66%;
}

.career-landscape__stage:nth-child(7) {
  --anchor: 42%;
}

.career-landscape__stage:last-child {
  --leader: clamp(1rem, 7cqh, 2rem);
}

.career-landscape__caption {
  position: relative;
  display: grid;
  padding: 0.4375rem 0.625rem;
  font-size: clamp(0.875rem, 1.08vw, 1.0625rem);
  font-weight: 650;
  line-height: 1.15;
  color: var(--ink);
  text-align: center;
  letter-spacing: -0.025em;
  text-wrap: balance;
  cursor: pointer;
  background: var(--surface);
  border: 0;
  border-radius: var(--radius);
  box-shadow: 0 2px 10px rgb(13 39 84 / 10%);
  transition:
    background-color var(--motion-fast),
    color var(--motion-fast);
}

.career-landscape__stage--active .career-landscape__caption,
.career-landscape__stage:last-child .career-landscape__caption {
  color: var(--on-accent);
  background: var(--accent);
}

/* Keep the path from a summit to its caption inside the button hit area. */
.career-landscape__caption::before {
  position: absolute;
  top: 100%;
  left: var(--anchor);
  width: 1.25rem;
  height: var(--leader);
  content: '';
  background: linear-gradient(var(--accent), var(--accent)) center / 1px 100% no-repeat;
  opacity: 0.65;
  translate: -50% 0;
}

.career-landscape__stage--below .career-landscape__caption::before {
  top: auto;
  bottom: 100%;
}

.career-landscape__summit {
  position: absolute;
  top: var(--point-y);
  left: var(--anchor);
  width: 0.75rem;
  height: 0.75rem;
  background: var(--accent);
  border: 2px solid var(--page-bg);
  border-radius: 50%;
  translate: -50% -50%;
  transition: box-shadow var(--motion-fast) ease;
}

.career-landscape__stage--active .career-landscape__summit,
.career-landscape__stage:last-child .career-landscape__summit {
  box-shadow: 0 0 0 0.3125rem color-mix(in srgb, var(--accent) 20%, transparent);
}

.career-landscape__company {
  position: relative;
  z-index: 1;
}

/* The panel grows away from the route without moving the caption or its hit area. */
.career-landscape__panel {
  position: absolute;
  top: 0;
  left: 50%;
  display: flex;
  visibility: hidden;
  flex-direction: column;
  justify-content: flex-end;
  width: max-content;
  min-width: 100%;
  height: 100%;
  color: var(--on-accent);
  pointer-events: none;
  opacity: 0;
  transform: translateX(var(--panel-offset, -50%)) scale(var(--panel-scale, 0.94));
  transform-origin: center var(--pivot);
  transition:
    opacity var(--motion-fast) ease,
    transform var(--motion-state) var(--ease-out),
    visibility 0s var(--motion-fast);
}

.career-landscape__panel::after {
  flex: none;
  height: 100%;
  content: '';
  background: var(--accent);
  border-radius: 0 0 var(--radius) var(--radius);
}

.career-landscape__details {
  display: grid;
  flex: none;
  gap: 0.125rem;
  padding: 0.4375rem 0.625rem 0.0625rem;
  margin-bottom: -1px;
  font-size: 0.75rem;
  font-weight: 450;
  line-height: 1.25;
  letter-spacing: normal;
  background: var(--accent);
  border-radius: var(--radius) var(--radius) 0 0;
}

.career-landscape__stage--below .career-landscape__panel {
  flex-direction: column-reverse;
}

.career-landscape__stage--below .career-landscape__panel::after {
  border-radius: var(--radius) var(--radius) 0 0;
}

.career-landscape__stage--below .career-landscape__details {
  padding-block: 0.0625rem 0.4375rem;
  margin-block: -1px 0;
  border-radius: 0 0 var(--radius) var(--radius);
}

.career-landscape__stage--active .career-landscape__panel {
  --panel-scale: 1;

  visibility: visible;
  pointer-events: auto;
  opacity: 1;
  transition-delay: 0s;
}

.career-landscape__period {
  font-variant-numeric: tabular-nums;
}

@container (max-width: 60rem) {
  .career-landscape__range {
    overflow: auto hidden;
    overscroll-behavior-x: none;
    scrollbar-width: none;
    direction: rtl;
  }

  .career-landscape__scene {
    --visible-side: min(13cqw, 5rem);
    --route-width: clamp(60rem, 310cqw, 80rem);

    width: calc(var(--route-width) + 2 * var(--visible-side));
  }

  .career-landscape__stages {
    inset-inline: var(--visible-side);
  }

  .career-landscape__panorama {
    /* The wide artwork adds 320 pixels on each side of the original 2172-pixel route. */
    left: calc(var(--visible-side) - var(--route-width) * 320 / 2172);
    width: calc(var(--route-width) * 2812 / 2172);
    background-image: url('@/assets/images/career-mountain-panorama-wide.webp');
  }
}

@container (width > 60rem) and (width < 78rem) {
  .career-landscape__stage:last-child .career-landscape__panel {
    --panel-offset: 0%;

    right: 0;
    left: auto;
  }
}

@container (height < 13rem) {
  .career-landscape__scene {
    --leader: 0.75rem;
  }

  .career-landscape__stage:nth-child(2) {
    --leader: 3.625rem;
  }

  .career-landscape__stage--below {
    --leader: 0.875rem;
  }

  .career-landscape__caption {
    padding-block: 0.25rem;
  }
}

@container (height < 11rem) {
  .career-landscape__stage--below {
    --leader: 0.625rem;
  }

  .career-landscape__stage:nth-child(2) {
    --leader: 3.375rem;
  }

  .career-landscape__details {
    gap: 0;
    font-size: 0.6875rem;
    line-height: 1.15;
  }
}
</style>
