<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import BookLibrary from '@/components/books/BookLibrary.vue'

definePageMeta({ seoPage: 'books' })
</script>

<template>
  <InteriorPageLayout>
    <BookLibrary />
  </InteriorPageLayout>
</template>
