<script setup lang="ts">
defineProps<{ href?: string }>()
</script>

<template>
  <component
    :is="href ? 'a' : 'article'"
    v-bind="href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}"
  >
    <slot />
  </component>
</template>
