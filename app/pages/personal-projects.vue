<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import PersonalProjectDirectory from '@/components/projects/PersonalProjectDirectory.vue'

definePageMeta({ seoPage: 'personalProjects' })
</script>

<template>
  <InteriorPageLayout back-to="/#personal-projects">
    <PersonalProjectDirectory />
  </InteriorPageLayout>
</template>
