<script setup lang="ts">
import HomeHeader from '@/components/home/HomeHeader.vue'
import HomeHeroSection from '@/components/home/HomeHeroSection.vue'
import HomeCompanyMarquee from '@/components/home/HomeCompanyMarquee.vue'
import HomePersonalProjectsSection from '@/components/home/HomePersonalProjectsSection.vue'
import HomeCareerSection from '@/components/home/HomeCareerSection.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeArticleSlider from '@/components/home/HomeArticleSlider.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'
import { vScrollReveal } from '@/directives/scrollReveal'
</script>

<template>
  <div id="top" class="home-page">
    <HomeHeader />
    <main id="main-content">
      <div class="home-page__intro">
        <HomeHeroSection />
        <HomeCompanyMarquee />
      </div>
      <HomePersonalProjectsSection />
      <HomeCareerSection />
      <HomeContactSection />
      <HomeArticleSlider />
    </main>
    <HomeFooter v-scroll-reveal />
  </div>
</template>

<style scoped>
.home-page {
  --section-gap: clamp(2.5rem, 4vw, 4rem);

  min-height: 100dvh;
  container-type: inline-size;
  background: var(--page-background);
}

.home-page__intro {
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: calc(100dvh - var(--header-height));
  padding-block-end: max(clamp(1rem, 2vw, 1.75rem), env(safe-area-inset-bottom));
}

@media (max-height: 25rem) and (min-width: 35rem) {
  .home-page {
    --header-height: 3rem;
  }
}
</style>
