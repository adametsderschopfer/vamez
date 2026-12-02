<script setup lang="ts">
import illustration from '@/assets/images/cases-illustration.webp'
const { t } = useI18n()
</script>

<template>
  <header class="projects-intro">
    <div class="projects-intro__copy">
      <h1 class="projects-intro__title">{{ t('portfolio.title') }}</h1>
      <p class="projects-intro__description">{{ t('home.cases.notice') }}</p>
    </div>
    <img class="projects-intro__illustration" :src="illustration" width="960" height="640" alt="" />
  </header>
</template>

<style scoped>
.projects-intro {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: var(--grid-gap);
  align-items: center;
  padding: clamp(1.5rem, 4.2vw, 4rem);
  color: var(--ink);
  background: var(--accent-soft);
  border-radius: var(--card-radius);
}

.projects-intro__title {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(2.625rem, 6.5vw, 5.75rem);
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.065em;
}

.projects-intro__description {
  max-width: 38ch;
  margin: 1.25rem 0 0;
  font-size: clamp(1rem, 1.75vw, 1.3rem);
  line-height: 1.5;
  color: var(--muted);
}

.projects-intro__illustration {
  display: block;
  justify-self: center;
  width: min(100%, 20rem);
  height: auto;
}

@media (max-width: 600px) {
  .projects-intro {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }

  .projects-intro__illustration {
    width: min(55%, 11rem);
    margin-left: auto;
  }
}
</style>
