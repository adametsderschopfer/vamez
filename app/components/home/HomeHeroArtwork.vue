<script setup lang="ts">
import portrait from '@/assets/images/vladislav-illustration.webp'
</script>

<template>
  <img
    class="hero-portrait"
    :src="portrait"
    width="840"
    height="945"
    alt="Рисованный портрет Владислава Адамца"
    fetchpriority="high"
  />
</template>

<style scoped>
.hero-portrait {
  display: block;
  width: min(clamp(10.5rem, 22vw, 16rem), var(--portrait-width-limit, 28svh));
  max-width: 100%;
  height: auto;
}
</style>
