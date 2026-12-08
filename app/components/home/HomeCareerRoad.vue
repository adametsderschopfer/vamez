<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { careerStops } from '@/data/career'
import HomeCareerStop from './HomeCareerStop.vue'

const { t } = useI18n()
const viewport = useTemplateRef<HTMLDivElement>('viewport')
const stops = useTemplateRef<HTMLOListElement>('stops')
const available = reactive({ back: false, forward: false })
const directions = [
  { side: 'back', step: -1, icon: ArrowLeft },
  { side: 'forward', step: 1, icon: ArrowRight }
] as const
let resize: ResizeObserver | undefined
let target: number | undefined

function clearTarget() {
  target = undefined
}

function scrollToPosition(left: number) {
  const view = viewport.value
  if (!view) return
  target = Math.max(0, Math.min(left, view.scrollWidth - view.clientWidth))
  view.scrollTo({ left: target })
}

function updateEdges() {
  const view = viewport.value
  if (!view) return

  const limit = view.scrollWidth - view.clientWidth
  if (target !== undefined && Math.abs(view.scrollLeft - target) <= 1) clearTarget()
  available.back = limit > 1 && view.scrollLeft > 1
  available.forward = limit > 1 && view.scrollLeft < limit - 1
}

function move(direction: -1 | 1, event?: MouseEvent) {
  const view = viewport.value
  const stationWidth = stops.value?.firstElementChild?.getBoundingClientRect().width
  if (!view || !stationWidth) return

  // Keep one familiar station in view when paging through a wide route.
  const step = Math.max(1, Math.floor(view.clientWidth / stationWidth) - 1)
  const current = Math.round((target ?? view.scrollLeft) / stationWidth)
  if (event?.detail === 0) view.focus({ preventScroll: true })
  scrollToPosition((current + direction * step) * stationWidth)
}

onMounted(() => {
  if (!viewport.value || !stops.value) return
  updateEdges()
  resize = new ResizeObserver(() => {
    clearTarget()
    updateEdges()
  })
  resize.observe(viewport.value)
  resize.observe(stops.value)
})
onBeforeUnmount(() => resize?.disconnect())
</script>

<template>
  <div class="career-road">
    <div
      id="career-route"
      ref="viewport"
      class="career-road__viewport"
      role="region"
      :aria-label="t('home.career.route')"
      :tabindex="!viewport || available.back || available.forward ? 0 : undefined"
      @scroll.passive="updateEdges"
      @wheel.passive="clearTarget"
      @pointerdown.passive="clearTarget"
      @keydown.left.self.prevent="move(-1)"
      @keydown.right.self.prevent="move(1)"
      @keydown.home.self.prevent="scrollToPosition(0)"
      @keydown.end.self.prevent="scrollToPosition(viewport?.scrollWidth ?? 0)"
    >
      <ol ref="stops" class="career-road__stops" role="list">
        <HomeCareerStop
          v-for="(stop, index) in careerStops"
          :key="stop.company"
          :stop="stop"
          :index="index"
          :next="careerStops[index + 1]"
        />
      </ol>
    </div>
    <button
      v-for="direction in directions"
      :key="direction.side"
      class="career-road__edge"
      :class="`career-road__edge--${direction.side}`"
      type="button"
      aria-controls="career-route"
      :aria-label="t(`home.career.${direction.side}`)"
      :disabled="!available[direction.side]"
      @click="move(direction.step, $event)"
    >
      <span class="career-road__arrow" aria-hidden="true">
        <component :is="direction.icon" :size="21" :stroke-width="2" />
      </span>
    </button>
  </div>
</template>

<style scoped>
.career-road {
  --station-width: 11.75rem;
  --logo-height: 2rem;
  --route-height: 2.25rem;
  --route-padding: 0.35rem;
  --cloud-depth: clamp(3.5rem, 8vw, 7.5rem);
  --arrow-size: 2.75rem;

  position: relative;
  min-width: 0;
  isolation: isolate;
}

.career-road__viewport {
  padding-block: var(--route-padding);
  overflow: auto hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.career-road__viewport:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
  border-radius: var(--control-radius);
}

.career-road__stops {
  display: grid;
  grid-auto-columns: minmax(var(--station-width), 1fr);
  grid-auto-flow: column;
  width: max-content;
  min-width: 100%;
  padding: 0;
  margin: 0;
  list-style: none;
}

.career-road__edge {
  position: absolute;
  inset-block: 0;
  display: grid;
  align-items: center;
  width: var(--cloud-depth);
  padding: 0 clamp(0.35rem, 1.2vw, 1rem);
  color: var(--surface);
  cursor: pointer;
  background: transparent;
  border: 0;
}

.career-road__edge--back {
  inset-inline-start: 0;
  justify-items: start;
}

.career-road__edge--forward {
  inset-inline-end: 0;
  justify-items: end;
}

.career-road__edge::before {
  position: absolute;
  inset: 0;
  pointer-events: none;
  content: '';
  background:
    linear-gradient(90deg, transparent 68%, var(--career-paper) 100%),
    radial-gradient(ellipse 66% 40% at 98% 40%, var(--career-cloud) 28%, transparent 99%),
    radial-gradient(ellipse 54% 27% at 68% 58%, var(--career-cloud) 18%, transparent 99%),
    linear-gradient(90deg, transparent, var(--career-paper) 94%);
}

.career-road__edge--back::before {
  transform: scaleX(-1);
}

.career-road__edge:disabled {
  visibility: hidden;
}

.career-road__arrow {
  position: relative;
  display: grid;
  place-items: center;
  align-self: start;
  width: var(--arrow-size);
  height: var(--arrow-size);
  margin-block-start: calc(
    var(--route-padding) + var(--logo-height) + (var(--route-height) - var(--arrow-size)) / 2
  );
  background: var(--ink);
  border-radius: 50%;
  transition: opacity var(--motion-fast) ease;
}

.career-road__edge:focus-visible {
  outline: none;
}

.career-road__edge:focus-visible .career-road__arrow {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@media (hover: hover) and (pointer: fine) {
  .career-road__arrow {
    opacity: 0;
  }

  .career-road__edge:is(:hover, :focus-visible) .career-road__arrow {
    opacity: 1;
  }
}

@media (hover: none), (pointer: coarse) {
  .career-road__edge {
    pointer-events: none;
  }

  .career-road__arrow {
    pointer-events: auto;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .career-road__viewport {
    scroll-behavior: smooth;
  }
}
</style>
