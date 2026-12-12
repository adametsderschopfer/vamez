<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import ProjectGallery from '@/components/projects/ProjectGallery.vue'
import HomeContactSection from '@/components/home/HomeContactSection.vue'
import HomeSocialLinks from '@/components/home/HomeSocialLinks.vue'

definePageMeta({ seoPage: 'projects' })
</script>

<template>
  <InteriorPageLayout>
    <ProjectGallery />
    <HomeContactSection>
      <HomeSocialLinks />
    </HomeContactSection>
  </InteriorPageLayout>
</template>
