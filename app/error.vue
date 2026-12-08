<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { errorMessages as messages } from '@/data/errorMessages'

useThemeMode()

type NuxtError = {
  statusCode?: number
}

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error.statusCode ?? 500)
const isClientError = computed(() => statusCode.value >= 400 && statusCode.value < 500)
const contentMap = computed(() => (isClientError.value ? messages.client : messages.server))

useHead(() => ({
  title: `${statusCode.value} — ${contentMap.value.title}`,
  meta: [
    { name: 'robots', content: 'noindex, follow' },
    { name: 'description', content: contentMap.value.description }
  ]
}))
</script>

<template>
  <div class="error-screen">
    <main id="main-content" class="error-screen__main">
      <div class="error-screen__code">{{ statusCode }}</div>
      <div class="error-screen__content">
        <h1 class="error-screen__title">{{ contentMap.title }}</h1>
        <p class="error-screen__description">
          {{ contentMap.description }}
        </p>
        <NuxtLink class="error-screen__home-link" to="/" external>
          <ArrowLeft :size="18" aria-hidden="true" />
          {{ messages.actions.home }}
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<style scoped>
.error-screen {
  display: grid;
  place-items: center;
  min-height: 100dvh;
  padding: var(--page-gutter);
}

.error-screen__main {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  width: min(100%, 65rem);
  overflow: hidden;
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

.error-screen__code {
  display: grid;
  place-items: center;
  align-self: stretch;
  min-height: clamp(18rem, 38vw, 32rem);
  font-size: clamp(5rem, 13vw, 10rem);
  font-weight: 800;
  line-height: 1;
  color: var(--accent);
  letter-spacing: -0.08em;
  background: var(--accent-soft);
}

.error-screen__content {
  display: grid;
  gap: 1rem;
  justify-items: start;
  padding: clamp(1.5rem, 5vw, 4rem);
}

.error-screen__title {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.02;
  letter-spacing: -0.055em;
}

.error-screen__description {
  max-width: 32ch;
  margin: 0;
  font-size: 1.125rem;
  line-height: 1.5;
  color: var(--muted);
}

.error-screen__home-link {
  --selection-background: var(--on-accent);
  --selection-text: var(--accent);

  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 3.125rem;
  padding: 0.65rem 1.25rem;
  margin-top: 0.5rem;
  font-weight: 600;
  color: var(--on-accent);
  text-decoration: none;
  background: var(--accent);
  border-radius: 2rem;
}

.error-screen__home-link:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .error-screen__main {
    grid-template-columns: minmax(0, 1fr);
  }

  .error-screen__code {
    min-height: 11rem;
  }
}
</style>
