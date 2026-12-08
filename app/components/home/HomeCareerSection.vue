<script setup lang="ts">
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeCareerRoad from './HomeCareerRoad.vue'

const { t } = useI18n()
</script>

<template>
  <section id="career" class="career site-container" aria-labelledby="career-title">
    <div v-scroll-reveal class="career__panel">
      <h2 id="career-title" class="career__title">{{ t('home.career.title') }}</h2>
      <HomeCareerRoad />
    </div>
  </section>
</template>

<style scoped>
.career {
  --career-paper: light-dark(#f1f4fb, #1c2638);
  --career-line: light-dark(#5774ce, #9db6ff);
  --career-cloud: light-dark(#fff, #2d3b53);
  --career-inset: clamp(1.15rem, 2.5vw, 2.5rem);

  margin-block: var(--section-gap);
}

.career__panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  padding-block: clamp(1rem, 1.6vw, 1.6rem);
  overflow: clip;
  background: var(--career-paper);
  border-radius: var(--card-radius);
}

.career__title {
  padding-inline: var(--career-inset);
  margin: 0;
  font-size: clamp(2rem, 3vw, 3.25rem);
  font-weight: 740;
  line-height: 1;
  letter-spacing: -0.055em;
}

@media (max-width: 700px) {
  .career__panel {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
    padding-block: 0.875rem;
  }
}
</style>
