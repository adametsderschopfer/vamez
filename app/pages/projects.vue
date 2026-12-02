<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import ProjectsIntro from '@/components/projects/ProjectsIntro.vue'
import ProjectGallery from '@/components/projects/ProjectGallery.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeLegalSection from '@/components/home/HomeLegalSection.vue'
definePageMeta({ seoPage: 'projects' })
</script>

<template>
  <InteriorPageLayout>
    <div class="site-container">
      <ProjectsIntro />
      <ProjectGallery />
    </div>
    <HomeContactSection />
    <HomeLegalSection />
  </InteriorPageLayout>
</template>
