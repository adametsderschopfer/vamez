<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import HomeHeader from '@/components/home/HomeHeader.vue'
import HomeFooter from '@/components/home/HomeFooter.vue'

withDefaults(defineProps<{ backTo?: string; backLabel?: string; wide?: boolean }>(), {
  backTo: '/',
  backLabel: undefined
})
const { t } = useI18n()
</script>

<template>
  <div id="top" class="interior-page">
    <HomeHeader />
    <main
      id="main-content"
      class="interior-page__main"
      :class="{ 'interior-page__main--wide': wide }"
    >
      <div class="site-container interior-page__navigation">
        <NuxtLink class="interior-page__back" :to="backTo">
          <ArrowLeft :size="16" aria-hidden="true" />
          {{ backLabel ?? t('portfolio.back') }}
        </NuxtLink>
      </div>
      <slot />
    </main>
    <HomeFooter />
  </div>
</template>

<style scoped>
.interior-page {
  min-height: 100dvh;
}

.interior-page__main--wide {
  --content-width: 100%;
}

.interior-page__navigation {
  padding-block: clamp(1.25rem, 3vw, 2.25rem) 1rem;
}

.interior-page__back {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--muted);
  text-decoration: none;
}

.interior-page__back:hover {
  color: var(--accent);
}
</style>
