<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'

const { t } = useI18n()
const { themeMode, toggleTheme } = useThemeMode()
const themeActionLabel = computed(() =>
  themeMode.value === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark')
)
</script>

<template>
  <button
    class="site-controls"
    type="button"
    :aria-label="themeActionLabel"
    :title="themeActionLabel"
    @click="toggleTheme"
  >
    <Sun v-if="themeMode === 'dark'" class="site-controls__icon" :size="19" :stroke-width="1.8" />
    <Moon v-else class="site-controls__icon" :size="19" :stroke-width="1.8" />
  </button>
</template>

<style scoped>
.site-controls {
  --site-controls-size: 2.75rem;

  display: grid;
  flex: none;
  place-items: center;
  width: var(--site-controls-size);
  height: var(--site-controls-size);
  padding: 0;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface-soft);
  border: 0;
  border-radius: var(--control-radius);
  transition: transform var(--motion-fast) var(--ease-out);
}

.site-controls:focus-visible,
.site-controls:active {
  --selection-background: var(--on-accent);
  --selection-text: var(--accent);

  color: var(--ink-on-accent);
  background: var(--card-accent);
}

.site-controls__icon {
  transition: transform var(--motion-fast) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .site-controls:hover {
    --selection-background: var(--on-accent);
    --selection-text: var(--accent);

    color: var(--ink-on-accent);
    background: var(--card-accent);
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .site-controls:hover .site-controls__icon {
    transform: rotate(20deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .site-controls:active {
    transform: scale(0.94);
  }
}
</style>
