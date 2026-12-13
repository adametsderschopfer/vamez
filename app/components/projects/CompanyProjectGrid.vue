<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { ProjectSummary } from '@/types/workCases'
import ProjectCard from './ProjectCard.vue'

const { projects } = defineProps<{ projects: ProjectSummary[] }>()
const { t } = useI18n()
const batchSize = 4
const limit = shallowRef(batchSize)
const grid = useTemplateRef('grid')
const visible = computed(() => projects.slice(0, limit.value))
const nextCount = computed(() => Math.min(batchSize, projects.length - visible.value.length))

watch(
  () => projects,
  () => {
    limit.value = batchSize
  }
)

async function showMore(event: MouseEvent) {
  const firstNewIndex = visible.value.length
  limit.value += batchSize
  if (event.detail !== 0) return

  await nextTick()
  const item = grid.value?.children[firstNewIndex]
  if (item instanceof HTMLElement) (item.querySelector('a') ?? item).focus()
}
</script>

<template>
  <ul ref="grid" class="company-projects__grid">
    <li v-for="project in visible" :key="project.key" tabindex="-1">
      <ProjectCard :project="project" />
    </li>
  </ul>
  <button
    v-if="nextCount"
    type="button"
    class="company-projects__more site-button site-button--secondary"
    data-cursor-size="small"
    @click="showMore"
  >
    {{ t('portfolio.showMore', { count: nextCount }) }}
    <ChevronDown :size="18" aria-hidden="true" />
  </button>
</template>

<style scoped>
.company-projects__more {
  --button-ink: var(--accent);

  overflow-anchor: none;
  width: 100%;
  margin-top: var(--gallery-gap);
}

.company-projects__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gallery-gap);
  padding: 0;
  margin: 0;
  list-style: none;
}

@media (min-width: 1280px) {
  .company-projects__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .company-projects__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
