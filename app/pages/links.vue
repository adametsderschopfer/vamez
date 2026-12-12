<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import LinkDirectory from '@/components/links/LinkDirectory.vue'

definePageMeta({ seoPage: 'links' })
</script>

<template>
  <InteriorPageLayout>
    <LinkDirectory />
  </InteriorPageLayout>
</template>
