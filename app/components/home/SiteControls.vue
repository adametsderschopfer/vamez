<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { shallowRef } from 'vue'

const { t, locale } = useI18n()
const { themeMode, toggleTheme } = useThemeMode()
const switchLocalePath = useSwitchLocalePath()
const isMounted = shallowRef(false)

onMounted(() => {
  isMounted.value = true
})

const alternateLocale = computed(() => (locale.value === 'ru' ? 'en' : 'ru'))
const alternateLocalePath = computed(() => {
  const path = switchLocalePath(alternateLocale.value)
  // URL fragments are absent from the server request. Add them after hydration.
  return isMounted.value ? path : path.split('#')[0]
})
const themeActionLabel = computed(() =>
  themeMode.value === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')
)
</script>

<template>
  <div class="site-controls">
    <NuxtLink
      class="site-controls__button"
      :aria-label="t('controls.switchLanguage')"
      :title="t('controls.switchLanguage')"
      :to="alternateLocalePath"
    >
      {{ locale.toUpperCase() }}
    </NuxtLink>
    <span class="site-controls__divider" aria-hidden="true" />
    <button
      class="site-controls__button"
      type="button"
      :aria-label="themeActionLabel"
      :title="themeActionLabel"
      @click="toggleTheme"
    >
      <Sun v-if="themeMode === 'dark'" class="site-controls__icon" :size="19" :stroke-width="1.8" />
      <Moon v-else class="site-controls__icon" :size="19" :stroke-width="1.8" />
    </button>
  </div>
</template>

<style scoped>
.site-controls {
  --site-controls-size: 2.75rem;

  display: inline-flex;
  flex: none;
  gap: 0.125rem;
  align-items: center;
  color: var(--ink);
  background: var(--surface-soft);
  border-radius: var(--control-radius);
}

.site-controls__button {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--site-controls-size);
  height: var(--site-controls-size);
  padding: 0;
  font-size: var(--font-size-label);
  font-weight: var(--font-weight-label);
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: var(--control-radius);
  transition: transform var(--motion-fast) var(--ease-out);
}

.site-controls__button:focus-visible,
.site-controls__button:active {
  --selection-background: var(--on-accent);
  --selection-text: var(--accent);

  color: var(--ink-on-accent);
  background: var(--card-accent);
}

.site-controls__icon {
  transition: transform var(--motion-fast) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .site-controls__button:hover {
    --selection-background: var(--on-accent);
    --selection-text: var(--accent);

    color: var(--ink-on-accent);
    background: var(--card-accent);
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .site-controls__button:hover .site-controls__icon {
    transform: rotate(20deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .site-controls__button:active {
    transform: scale(0.94);
  }
}

.site-controls__divider {
  width: 1px;
  height: 1.125rem;
  background: var(--line);
}
</style>
