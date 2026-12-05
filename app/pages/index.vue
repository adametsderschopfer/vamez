<script setup lang="ts">
import HomeHeader from '@/components/home/HomeHeader.vue'
import HomeHeroSection from '@/components/home/HomeHeroSection.vue'
import HomeCompanyMarquee from '@/components/home/HomeCompanyMarquee.vue'
import HomePersonalProjectsSection from '@/components/home/HomePersonalProjectsSection.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'
</script>

<template>
  <div id="top" class="home-page">
    <HomeHeader />
    <main id="main-content">
      <HomeHeroSection />
      <HomeCompanyMarquee />
      <HomePersonalProjectsSection />
      <HomeContactSection />
    </main>
    <HomeFooter />
  </div>
</template>

<style scoped>
.home-page {
  --section-gap: clamp(2.5rem, 4vw, 4rem);

  min-height: 100dvh;
  container-type: inline-size;
  background: var(--page-background);
}
</style>
