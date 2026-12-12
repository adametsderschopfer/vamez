<script setup lang="ts">
import type { LinkGroup } from '@/composables/useLinkDirectory'
import LinkBlueprintDrawing from './LinkBlueprintDrawing.vue'
import LinkGroupCard from './LinkGroupCard.vue'

const props = defineProps<{ groups: LinkGroup[] }>()
const grid = useTemplateRef<HTMLElement>('grid')
const columnCount = ref(4)
const previewLimit = computed(() => (columnCount.value <= 2 ? 4 : undefined))
let observer: ResizeObserver | undefined

onMounted(() => {
  if (!grid.value) return
  const style = getComputedStyle(grid.value)
  observer = new ResizeObserver(() => {
    columnCount.value = Number(style.getPropertyValue('--columns')) || 1
  })
  observer.observe(grid.value)
})
onUnmounted(() => observer?.disconnect())

const columns = computed(() => {
  const stacks = Array.from({ length: columnCount.value }, () => ({
    weight: 0,
    groups: [] as LinkGroup[]
  }))
  // Estimate one row per heading, link and additional description.
  const items = props.groups.map((group) => {
    const links = group.links.slice(0, previewLimit.value)
    const more = links.length < group.links.length
    return {
      group,
      weight: 1 + links.length + links.filter((link) => link.description).length + Number(more)
    }
  })
  if (columnCount.value > 1) items.sort((a, b) => b.weight - a.weight)
  for (const item of items) {
    const shortest = stacks.reduce((a, b) => (a.weight <= b.weight ? a : b))
    shortest.groups.push(item.group)
    shortest.weight += item.weight
  }
  return stacks.filter((stack) => stack.groups.length)
})
</script>

<template>
  <div ref="grid" class="link-grid">
    <div v-for="(column, index) in columns" :key="index" class="link-grid__column">
      <LinkGroupCard
        v-for="group in column.groups"
        :key="group.key"
        :group="group"
        :preview-limit="previewLimit"
      />
    </div>
    <LinkBlueprintDrawing />
  </div>
</template>

<style scoped>
.link-grid {
  --columns: 1;

  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  gap: var(--directory-gap);
  align-items: start;
}

.link-grid__column {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--directory-gap);
  min-width: 0;
}

@media (min-width: 48rem) {
  .link-grid {
    --columns: 2;
  }
}

@media (min-width: 62rem) {
  .link-grid {
    --columns: 3;

    grid-template-rows: auto 1fr;
  }

  .link-grid__column:first-child {
    grid-row: 1 / 3;
  }
}

@media (min-width: 80rem) {
  .link-grid {
    --columns: 4;
  }
}
</style>
