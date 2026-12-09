<script setup lang="ts">
import type { CareerStop } from '@/data/career'
import HomeCaseLogo from './HomeCaseLogo.vue'

const props = defineProps<{ stop: CareerStop; index: number; next?: CareerStop }>()
const { t } = useI18n()
const logoBase = useRuntimeConfig().app.baseURL + 'images/companies/'
const startYear = computed(() => props.stop.period?.start.slice(0, 4))
const endYear = computed(() => props.stop.period?.end?.slice(0, 4))

// Each connecting curve meets the following station with a horizontal tangent.
const elevations = [56, 23, 78, 44, 66, 29]
const elevationAt = (index: number) => elevations[index % elevations.length]!
const elevation = computed(() => elevationAt(props.index))
const connector = computed(() => {
  const next = elevationAt(props.index + 1)
  return `M0 ${elevation.value} H8 C38 ${elevation.value} 47 ${next} 78 ${next} H100`
})
</script>

<template>
  <li class="career-stop" :aria-current="index === 0 ? 'step' : undefined">
    <HomeCaseLogo
      v-if="'logo' in stop"
      class="career-stop__logo"
      :src="logoBase + stop.logo"
      :src-dark="logoBase + (stop.logoDark ?? stop.logo)"
      :name="stop.company"
      :monochrome="stop.monochrome"
      natural-size
    />
    <img
      v-else
      class="career-stop__illustration"
      :src="stop.illustration"
      :alt="stop.company"
      width="128"
      height="128"
      decoding="async"
    />
    <div class="career-stop__junction" aria-hidden="true">
      <svg
        v-if="next"
        class="career-stop__connector"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          :d="connector"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          :stroke-dasharray="!stop.period && !next.period ? '4 5' : undefined"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <span class="career-stop__pin" :style="{ top: elevation + '%' }" />
    </div>
    <p class="career-stop__role">{{ stop.role }}</p>
    <p v-if="stop.period" class="career-stop__period">
      <time :datetime="stop.period.start">{{ startYear }}</time>
      <template v-if="!stop.period.end"> — {{ t('home.career.present') }}</template>
      <template v-else-if="endYear !== startYear">
        — <time :datetime="stop.period.end">{{ endYear }}</time>
      </template>
    </p>
  </li>
</template>

<style scoped>
.career-stop {
  display: grid;
  grid-template-rows: var(--logo-height) var(--route-height) auto auto;
  align-content: start;
  justify-items: center;
  min-width: 0;
  text-align: center;
  scroll-snap-align: start;
  direction: ltr;
}

.career-stop__logo {
  width: 6.8rem;
  height: var(--logo-height);
}

.career-stop__logo :deep(img) {
  object-position: center;
}

.career-stop__illustration {
  width: var(--logo-height);
  height: var(--logo-height);
  object-fit: contain;
}

.career-stop__junction {
  position: relative;
  align-self: stretch;
  width: 100%;
  color: var(--career-line);
  pointer-events: none;
}

.career-stop__connector {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 50%;
  width: 100%;
  height: 100%;
  transform: scaleX(-1);
}

.career-stop__pin {
  position: absolute;
  left: 50%;
  width: 0.55rem;
  height: 0.55rem;
  background: var(--career-paper);
  border: 2px solid currentcolor;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.career-stop[aria-current='step'] .career-stop__pin {
  width: 0.75rem;
  height: 0.75rem;
  background: var(--career-line);
  border-color: var(--career-paper);
  box-shadow: 0 0 0 2px var(--career-line);
}

.career-stop__role,
.career-stop__period {
  margin: 0;
  line-height: 1.35;
}

.career-stop__role {
  padding-inline: 0.3rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: -0.018em;
}

.career-stop__period {
  margin-block-start: 0.2rem;
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}
</style>
