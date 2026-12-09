<script setup lang="ts">
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeCareerRoad from './HomeCareerRoad.vue'

const { t } = useI18n()
</script>

<template>
  <section id="career" class="career site-container" aria-labelledby="career-title">
    <h2 id="career-title" v-scroll-reveal class="career__title site-section-title">
      {{ t('home.career.title') }}
    </h2>
    <div v-scroll-reveal class="career__panel">
      <HomeCareerRoad />
    </div>
  </section>
</template>

<style scoped>
.career {
  --career-paper: light-dark(#f1f4fb, #1c2638);
  --career-line: light-dark(#5774ce, #9db6ff);

  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.1rem, 2.25vw, 2rem);
  margin-block: var(--section-gap);
}

.career__panel {
  padding-block: clamp(1rem, 1.6vw, 1.6rem);
  overflow: clip;
  background: var(--career-paper);
  border-radius: var(--card-radius);
}

.career__title {
  text-align: center;
}

@media (max-width: 700px) {
  .career__panel {
    padding-block: 0.875rem;
  }
}
</style>
