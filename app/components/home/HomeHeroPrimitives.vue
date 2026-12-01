<script setup lang="ts">
import code from '@/assets/images/hero-primitives/code.webp'
import cube from '@/assets/images/hero-primitives/cube.webp'
import nut from '@/assets/images/hero-primitives/nut.webp'

const root = useTemplateRef<HTMLElement>('primitives')
useFloatingMotion(root, { selector: '.home-hero-primitives__item', driftDistance: 1.5 })

const primitives = [
  { name: 'code', image: code },
  { name: 'cube', image: cube },
  { name: 'nut', image: nut }
]
</script>

<template>
  <div ref="primitives" class="home-hero-primitives" aria-hidden="true">
    <span
      v-for="primitive in primitives"
      :key="primitive.name"
      class="home-hero-primitives__item"
      :class="`home-hero-primitives__item--${primitive.name}`"
      :style="{ '--primitive-image': `url(${primitive.image})` }"
      ><span class="home-hero-primitives__surface"
    /></span>
  </div>
</template>

<style scoped>
.home-hero-primitives {
  --primitive-size: 1.65rem;
  --primitive-color: var(--card-accent);
  --primitive-travel: 0.2rem;

  display: inline-flex;
  gap: 0.125rem;
  align-items: center;
  pointer-events: none;
}

.home-hero-primitives__item {
  position: relative;
  width: var(--primitive-size);
  aspect-ratio: 1;
}

.home-hero-primitives__surface {
  position: absolute;
  inset: 0;
  background: var(--primitive-color);
  mask: var(--primitive-image) center / contain no-repeat;
}

.home-hero-primitives__item--code {
  --primitive-delay: 0ms;

  rotate: -12deg;
}

.home-hero-primitives__item--cube {
  --primitive-delay: var(--motion-stagger);
  --primitive-color: color-mix(in srgb, var(--ink-muted) 55%, transparent);

  rotate: 8deg;
}

.home-hero-primitives__item--nut {
  --primitive-delay: calc(var(--motion-stagger) * 2);
  --primitive-size: 1.375rem;

  rotate: -10deg;
}

@media (prefers-reduced-motion: no-preference) {
  .home-hero-primitives__item {
    animation: primitive-assemble var(--motion-entrance) var(--ease-out) var(--primitive-delay) both;
  }
}

@keyframes primitive-assemble {
  from {
    opacity: 0;
    transform: translateY(var(--primitive-travel)) rotate(-20deg) scale(0.92);
  }

  to {
    opacity: 1;
    transform: translateY(0) rotate(0) scale(1);
  }
}
</style>
