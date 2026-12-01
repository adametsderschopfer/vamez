<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import SiteControls from '@/components/home/SiteControls.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div id="top" class="interior-page">
    <header class="interior-page__header">
      <NuxtLink class="interior-page__back" :to="localePath('/')"
        ><ArrowLeft :size="20" />{{ t('portfolio.back') }}</NuxtLink
      ><SiteControls />
    </header>
    <main id="main-content" class="interior-page__main"><slot /></main>
    <HomeFooter />
  </div>
</template>

<style scoped>
.interior-page {
  width: min(100%, var(--content-width));
  min-height: 100dvh;
  padding: 0 var(--page-gutter);
  margin: 0 auto;
}

.interior-page__header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: var(--header-height);
  background: var(--page-background);
  border-bottom: 1px solid var(--line);
}

.interior-page__back {
  display: inline-flex;
  gap: 0.75rem;
  align-items: center;
  color: var(--ink);
  text-decoration: none;
}

.interior-page__main {
  padding: clamp(2rem, 5vw, 5rem) 0;
}
</style>
