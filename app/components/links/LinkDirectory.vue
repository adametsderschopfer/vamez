<script setup lang="ts">
import { Link2 } from 'lucide-vue-next'
import DirectoryHeader from '@/components/DirectoryHeader.vue'
import LinkGroupGrid from './LinkGroupGrid.vue'
import LinkGroupSelect from './LinkGroupSelect.vue'

const { t } = useI18n()
const { data: groups, error } = await useAsyncData(
  'link-directory',
  () => queryCollection('linkGroups').order('order', 'ASC').all(),
  { transform: (groups) => groups.filter((group) => group.links.length > 0) }
)
if (error.value) throw createError(error.value)
const { query, selectedKeys, selectedGroups, visibleGroups } = useLinkDirectory(groups)
const header = useTemplateRef('header')
const count = computed(() =>
  visibleGroups.value.reduce((sum, group) => sum + group.links.length, 0)
)

function resetSearch() {
  selectedKeys.value = []
  header.value?.resetSearch()
}
</script>

<template>
  <section class="directory site-container" aria-labelledby="links-title">
    <DirectoryHeader ref="header" v-model="query" section="links" />
    <div class="directory__sheet">
      <div class="directory__toolbar">
        <LinkGroupSelect v-model="selectedKeys" :groups="groups ?? []" :chips="selectedGroups" />
        <span class="directory__ruler" aria-hidden="true" />
        <span class="directory__count" role="status">
          <Link2 :size="18" aria-hidden="true" />
          {{ t('links.count', { count }) }}
        </span>
      </div>
      <LinkGroupGrid v-if="visibleGroups.length" :groups="visibleGroups" />
      <div v-else-if="groups?.length" class="directory__empty">
        <h2 role="status">{{ t('links.noMatches') }}</h2>
        <button type="button" class="site-button site-button--secondary" @click="resetSearch">
          {{ t('links.reset') }}
        </button>
      </div>
      <p v-else class="directory__empty">{{ t('links.soon') }}</p>
    </div>
  </section>
</template>

<style scoped>
.directory {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--directory-spacing);
  padding-block-end: var(--section-gap);
}

.directory__sheet {
  --directory-gap: clamp(1rem, 1.4vw, 1.5rem);
  --directory-control-height: 2.875rem;
  --sheet-paper: light-dark(#edf4ff, #102845);
  --sheet-step: 1.25rem;
  --sheet-module: calc(4 * var(--sheet-step));
  --sheet-rule: color-mix(in srgb, var(--accent) 15%, transparent);
  --sheet-hairline: color-mix(in srgb, var(--accent) 6%, transparent);
  --sheet-mark: color-mix(in srgb, var(--accent) 48%, transparent);
  --sheet-mono: ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;

  position: relative;
  padding: clamp(1rem, 2vw, 2.5rem);
  background: var(--sheet-paper);
  border-radius: var(--card-radius);
  isolation: isolate;
}

.directory__sheet::before {
  --grid-fade:
    transparent, #000 var(--sheet-step), #000 calc(100% - var(--sheet-step)), transparent;

  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  content: '';
  background-image:
    linear-gradient(to right, var(--sheet-rule) 1px, transparent 1px),
    linear-gradient(to bottom, var(--sheet-rule) 1px, transparent 1px),
    linear-gradient(to right, var(--sheet-hairline) 1px, transparent 1px),
    linear-gradient(to bottom, var(--sheet-hairline) 1px, transparent 1px);
  background-size:
    var(--sheet-module) var(--sheet-module),
    var(--sheet-module) var(--sheet-module),
    var(--sheet-step) var(--sheet-step),
    var(--sheet-step) var(--sheet-step);
  border-radius: inherit;
  mask-image:
    linear-gradient(to right, var(--grid-fade)), linear-gradient(to bottom, var(--grid-fade));
  mask-composite: intersect;
}

.directory__toolbar {
  display: grid;
  grid-template-columns: minmax(0, 19rem) 1fr auto;
  gap: var(--directory-gap);
  align-items: center;
  margin-bottom: var(--directory-gap);
}

.directory__ruler {
  height: 1rem;
  color: var(--sheet-mark);
  background:
    repeating-linear-gradient(to right, currentcolor 0 1px, transparent 1px var(--sheet-module)),
    repeating-linear-gradient(to right, currentcolor 0 1px, transparent 1px var(--sheet-step))
      bottom / 100% 60%,
    repeating-linear-gradient(
        to right,
        currentcolor 0 1px,
        transparent 1px calc(var(--sheet-step) / 4)
      )
      bottom / 100% 30%;
  background-repeat: no-repeat;
  border-inline-end: 1px solid;
  border-bottom: 1px solid;
}

.directory__count {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  white-space: nowrap;
}

.directory__empty {
  padding: var(--grid-gap);
  margin: 0;
  text-align: center;
  background: var(--surface);
  border-radius: calc(var(--card-radius) * 0.65);
}

.directory__empty h2 {
  margin: 0 0 1rem;
}

@media (max-width: 36rem) {
  .directory__sheet {
    --directory-gap: 0.75rem;

    padding: var(--directory-gap);
    margin-inline: calc(var(--page-gutter) * -0.5);
  }

  .directory__toolbar {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .directory__ruler {
    display: none;
  }

  .directory__count {
    font-size: 0.8125rem;
  }
}
</style>
