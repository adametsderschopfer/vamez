<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import ProjectGallery from '@/components/projects/ProjectGallery.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeLegalSection from '@/components/home/HomeLegalSection.vue'
const { t } = useI18n()
definePageMeta({ seoPage: 'projects' })
</script>

<template>
  <InteriorPageLayout>
    <h1 class="projects-page__title">{{ t('portfolio.title') }}</h1>
    <p class="projects-page__description">{{ t('home.cases.notice') }}</p>
    <ProjectGallery />
    <HomeContactSection />
    <HomeLegalSection />
  </InteriorPageLayout>
</template>

<style scoped>
.projects-page__title {
  margin: 0;
  font-size: clamp(3rem, 7vw, 7rem);
  line-height: 1.1;
  letter-spacing: -0.05em;
}

.projects-page__description {
  max-width: 48ch;
  margin: 1.5rem 0 0;
  line-height: 1.6;
  color: var(--ink-muted);
}
</style>
