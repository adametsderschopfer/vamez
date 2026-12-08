<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import ArticleDirectory from '@/components/articles/ArticleDirectory.vue'

definePageMeta({ seoPage: 'articles' })
</script>

<template>
  <InteriorPageLayout><ArticleDirectory /></InteriorPageLayout>
</template>
