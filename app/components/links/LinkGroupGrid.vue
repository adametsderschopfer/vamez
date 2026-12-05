<script setup lang="ts">
import type { LinkGroup } from '@/composables/useLinkDirectory'
import LinkGroupCard from './LinkGroupCard.vue'

const props = defineProps<{ groups: LinkGroup[]; language: 'ru' | 'en' }>()

// On a two-column screen, columns 0 and 2 share the left stack, 1 and 3 the right.
const columnPairs = computed(() => {
  const columnCount = 4
  const items = props.groups.map((group, order) => ({ group, order }))
  const columns = Array.from({ length: Math.min(columnCount, items.length) }, (_, index) => ({
    index,
    items: items.filter((item) => item.order % columnCount === index)
  }))
  return [0, 1]
    .map((parity) => columns.filter((column) => column.index % 2 === parity))
    .filter((pair) => pair.length)
})
</script>

<template>
  <div class="link-grid">
    <div v-for="(pair, index) in columnPairs" :key="index" class="link-grid__pair">
      <div
        v-for="column in pair"
        :key="column.index"
        class="link-grid__column"
        :style="{ order: column.index }"
      >
        <LinkGroupCard
          v-for="{ group, order } in column.items"
          :key="group.key"
          :style="{ order }"
          :group="group"
          :language="language"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.link-grid,
.link-grid__pair,
.link-grid__column {
  display: flex;
  flex-direction: column;
  gap: var(--directory-gap);
  min-width: 0;
  reading-flow: flex-visual;
}

.link-grid__pair,
.link-grid__column {
  display: contents;
}

@media (min-width: 48rem) {
  .link-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    reading-flow: grid-rows;
    align-items: flex-start;
  }

  .link-grid__pair {
    display: flex;
  }
}

@media (min-width: 80rem) {
  .link-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .link-grid__pair {
    display: contents;
  }

  .link-grid__column {
    display: flex;
  }
}
</style>
