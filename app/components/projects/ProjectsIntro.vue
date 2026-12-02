<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <header class="projects-intro">
    <h1 class="projects-intro__title">{{ t('portfolio.title') }}</h1>
    <p class="projects-intro__description">{{ t('home.cases.notice') }}</p>
  </header>
</template>

<style scoped>
.projects-intro {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 0.85fr);
  gap: var(--grid-gap);
  align-items: end;
  padding-block: clamp(0.5rem, 1.5vw, 1.25rem) clamp(1.5rem, 3.5vw, 2.75rem);
}

.projects-intro__title {
  margin: 0;
  font-size: clamp(2.375rem, 5.2vw, 4.5rem);
  font-weight: 730;
  line-height: 1.03;
  letter-spacing: -0.05em;
}

.projects-intro__description {
  max-width: 37ch;
  margin: 0;
  font-size: clamp(1rem, 1.3vw, 1.125rem);
  line-height: 1.5;
  color: var(--muted);
  text-wrap: pretty;
}

@media (max-width: 799px) {
  .projects-intro {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }
}
</style>
