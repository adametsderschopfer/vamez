<script setup lang="ts">
import { careerStops } from '@/data/career'

const { t } = useI18n()

function formatMonth(month: string) {
  const [year, number] = month.split('-')
  return `${number}.${year}`
}
</script>

<template>
  <section id="career" class="career-landscape" :aria-label="t('home.career.route')">
    <div
      class="career-landscape__range"
      tabindex="0"
      :aria-label="t('home.career.route')"
      role="group"
    >
      <div class="career-landscape__scene">
        <div class="career-landscape__art" aria-hidden="true">
          <span class="career-landscape__panorama" />
        </div>
        <ol class="career-landscape__stages" role="list">
          <li
            v-for="(stop, index) in careerStops"
            :key="stop.company"
            class="career-landscape__stage"
            :class="{ 'career-landscape__stage--below': [5, 7].includes(index) }"
            :style="{
              '--summit-x': stop.summit.x * 100 + '%',
              '--summit-y': stop.summit.y
            }"
          >
            <span class="career-landscape__summit" aria-hidden="true" />
            <div class="career-landscape__caption">
              <strong class="career-landscape__company">{{ stop.company }}</strong>
              <span class="career-landscape__role">{{ stop.role }}</span>
              <span v-if="stop.period" class="career-landscape__period">
                <time :datetime="stop.period.start">{{ formatMonth(stop.period.start) }}</time>
                —
                <time v-if="stop.period.end" :datetime="stop.period.end">{{
                  formatMonth(stop.period.end)
                }}</time>
                <template v-else>{{ t('home.career.present') }}</template>
              </span>
            </div>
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

.career-landscape__range:focus-visible {
  outline: none;
}

.career-landscape__range:focus-visible .career-landscape__caption {
  background: var(--accent-soft);
}

.career-landscape__scene {
  --label-width: clamp(7rem, 12cqw, 11.5rem);
  --label-edge: 0.55rem;
  --leader: 0.65rem;
  --view-top: 0;
  --view-height: 1;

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

.career-landscape__panorama {
  position: absolute;
  top: calc(-100% * var(--view-top) / var(--view-height));
  left: 0;
  display: block;
  width: 100%;
  height: calc(100% / var(--view-height));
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
  --align: -50%;
  --caption-y: calc(-100% - var(--leader));
  --summit-height: calc((var(--summit-y) - var(--view-top)) * 100cqh / var(--view-height));

  position: absolute;
  top: calc((var(--summit-y) - var(--view-top)) * 100% / var(--view-height));
  left: var(--summit-x);
}

.career-landscape__stage--below {
  --caption-y: var(--leader);
}

.career-landscape__stage:first-child {
  --align: -35%;
  --label-width: 8rem;
  --leader: 0.5rem;
}

.career-landscape__stage:nth-child(2) {
  --align: -96%;
  --leader: clamp(3.5rem, 22cqh, 4.5rem);
}

.career-landscape__stage:nth-child(3) {
  --label-width: clamp(6.8rem, 10cqw, 9rem);
  --align: -45%;
  --leader: 0.5rem;
}

.career-landscape__stage:nth-child(4) {
  --align: -60%;
}

.career-landscape__stage:last-child {
  --align: -65%;
}

.career-landscape__summit {
  position: absolute;
  width: 0.42rem;
  height: 0.42rem;
  background: var(--accent);
  border: 1px solid var(--page-bg);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.career-landscape__stage::before {
  position: absolute;
  bottom: 0;
  width: 1px;
  height: var(--leader);
  content: '';
  background: var(--accent);
}

.career-landscape__stage--below::before {
  top: 0;
  bottom: auto;
}

.career-landscape__caption {
  position: absolute;
  display: grid;
  gap: 0.08rem;
  width: max-content;
  max-width: var(--label-width);
  padding: 0.19rem 0.36rem;
  line-height: 1.22;
  color: var(--ink);
  text-align: center;
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  border-radius: 0.3rem;
  translate: var(--align)
    clamp(
      calc(var(--label-edge) - var(--summit-height)),
      var(--caption-y),
      calc(100cqh - var(--summit-height) - 100% - var(--label-edge))
    );
}

.career-landscape__company {
  font-size: clamp(0.875rem, 1.1vw, 1.075rem);
  font-weight: 660;
  text-wrap: balance;
}

.career-landscape__role,
.career-landscape__period {
  font-size: 0.78rem;
  color: color-mix(in srgb, var(--muted) 68%, var(--ink));
}

.career-landscape__period {
  font-variant-numeric: tabular-nums;
}

@container (max-width: 69rem) {
  .career-landscape__scene {
    --label-width: clamp(7rem, 13cqw, 9rem);
  }

  .career-landscape__company {
    font-size: 0.875rem;
  }

  .career-landscape__role,
  .career-landscape__period {
    font-size: 0.75rem;
  }
}

@container (60rem < width <= 69rem) {
  .career-landscape__stage:nth-child(4) {
    --label-width: 7rem;
    --align: -50%;
  }

  .career-landscape__stage:last-child {
    --align: -55%;
  }
}

@container (max-width: 60rem) {
  .career-landscape__range {
    overflow: auto hidden;
    overscroll-behavior-x: none;
    scrollbar-width: none;
    direction: rtl;
  }

  .career-landscape__range::-webkit-scrollbar {
    display: none;
  }

  .career-landscape__scene {
    --label-width: 11.75rem;
    --label-edge: 0.12rem;
    --view-top: 0.12;
    --view-height: 0.88;
    --route-width: max(78rem, 220cqw);
    --visible-side: 15cqw;

    width: calc(var(--route-width) + 2 * var(--visible-side));
  }

  .career-landscape__stages {
    inset-inline: var(--visible-side);
  }

  .career-landscape__stage:nth-child(2) {
    --align: -94%;
  }

  .career-landscape__stage:nth-child(3) {
    --label-width: 8rem;
  }

  .career-landscape__panorama {
    /* The wide artwork adds 320 pixels on each side of the original 2172-pixel route. */
    left: calc(var(--visible-side) - var(--route-width) * 320 / 2172);
    width: calc(var(--route-width) * 2812 / 2172);
    background-image: url('@/assets/images/career-mountain-panorama-wide.webp');
  }

  .career-landscape__stage:last-child {
    --caption-y: var(--leader);
    --align: -57%;
  }

  .career-landscape__stage:last-child::before {
    top: 0;
    bottom: auto;
  }
}

@container (max-width: 60rem) and (max-height: 10rem) {
  .career-landscape__scene {
    --route-width: 148rem;
    --label-width: 9rem;
  }

  .career-landscape__stage:nth-child(2) {
    --align: -55%;
    --leader: 0.75rem;
  }

  .career-landscape__stage:nth-child(5) {
    --align: -75%;
  }
}

@container (max-width: 18rem) and (max-height: 10rem) {
  .career-landscape__stage:last-child {
    --align: -15%;
  }
}

@container (max-height: 16rem) {
  .career-landscape__scene {
    --leader: 0.35rem;
    --view-top: 0.12;
    --view-height: 0.88;
  }

  .career-landscape__caption {
    gap: 0.07rem;
    padding: 0.12rem 0.32rem;
    line-height: 1.12;
  }
}
</style>
