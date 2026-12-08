<script setup lang="ts">
withDefaults(defineProps<{ cover: string; prominent?: boolean; alt?: string }>(), { alt: '' })
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <img
    class="articles-cover"
    :src="`${base}images/articles/${cover}.webp`"
    :srcset="`${base}images/articles/${cover}-small.webp 600w, ${base}images/articles/${cover}.webp 1200w`"
    :sizes="
      prominent
        ? '(max-width: 740px) 100vw, 52vw'
        : '(max-width: 600px) 95vw, (max-width: 950px) 48vw, 33vw'
    "
    :alt="alt"
    width="1200"
    height="800"
    :loading="prominent ? 'eager' : 'lazy'"
    :fetchpriority="prominent ? 'high' : undefined"
    decoding="async"
  />
</template>

<style scoped>
.articles-cover {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
