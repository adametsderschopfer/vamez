<script setup lang="ts">
import { Search } from 'lucide-vue-next'

defineProps<{ label: string; placeholder: string }>()
const query = defineModel<string>({ required: true })
const input = useTemplateRef('input')
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <label class="directory-search">
    <Search :size="20" aria-hidden="true" />
    <input
      ref="input"
      v-model="query"
      type="search"
      :aria-label="label"
      :placeholder="placeholder"
    />
  </label>
</template>

<style scoped>
.directory-search {
  display: flex;
  gap: 0.625rem;
  align-items: center;
  min-width: 0;
  min-height: var(--directory-control-height, 3rem);
  padding-inline: 0.875rem;
  color: var(--muted);
  background: var(--surface-soft);
  border-radius: var(--control-radius);
}

.directory-search:focus-within {
  color: var(--accent);
  background: var(--accent-soft);
}

.directory-search input {
  flex: 1;
  align-self: stretch;
  min-width: 0;
  padding: 0;
  font-size: 0.9375rem;
  color: var(--ink);
  background: transparent;
  border: 0;
}

.directory-search input::placeholder {
  color: var(--muted);
}
</style>
