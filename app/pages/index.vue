<script setup lang="ts">
import HomeHeader from '@/components/home/HomeHeader.vue'
import HomeHeroSection from '@/components/home/HomeHeroSection.vue'
import HomePersonalProjectsSection from '@/components/home/HomePersonalProjectsSection.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeAboutSection from '@/components/home/HomeAboutSection.vue'
import HomeArticleSlider from '@/components/home/HomeArticleSlider.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'
import { vScrollReveal } from '@/directives/scrollReveal'
</script>

<template>
  <div id="top" class="home-page">
    <HomeHeader />
    <main id="main-content">
      <HomeHeroSection />
      <HomePersonalProjectsSection />
      <HomeContactSection />
      <HomeAboutSection />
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

@media (max-height: 25rem) and (min-width: 35rem) {
  .home-page {
    --header-height: 3rem;
  }
}
</style>
