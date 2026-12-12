<script setup lang="ts">
import { careerStops } from '@/data/career'

// Work in the same normalized image coordinates as the summit markers.
const trail = careerStops
  .map(({ summit }, index) => {
    const previous = careerStops[index - 1]?.summit
    if (!previous) return `M ${summit.x} ${summit.y}`

    const dx = summit.x - previous.x
    const bend = Math.min(dx * 0.5, 0.065)
    return `C ${previous.x + dx * 0.36} ${previous.y + bend},
            ${summit.x - dx * 0.36} ${summit.y + bend},
            ${summit.x} ${summit.y}`
  })
  .join(' ')
</script>

<template>
  <svg class="career-trail" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
    <path :d="trail" class="career-trail__outline" />
    <path :d="trail" class="career-trail__line" />
  </svg>
</template>

<style scoped>
.career-trail {
  display: block;
  pointer-events: none;
  fill: none;
  stroke-linecap: round;
}

.career-trail path {
  vector-effect: non-scaling-stroke;
}

.career-trail__outline {
  opacity: 0.75;
  stroke: var(--page-bg);
  stroke-width: 4;
}

.career-trail__line {
  stroke: var(--accent);
  stroke-width: 2;
  stroke-dasharray: 5 5;
}

@media (prefers-reduced-motion: no-preference) {
  .career-trail {
    animation: trace-route 1.6s ease-in-out both;
  }
}

@keyframes trace-route {
  from {
    clip-path: inset(0 100% 0 0);
  }

  to {
    clip-path: inset(0);
  }
}
</style>
