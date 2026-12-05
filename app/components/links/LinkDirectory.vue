<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import LinkBlueprintDrawing from './LinkBlueprintDrawing.vue'
import LinkGroupGrid from './LinkGroupGrid.vue'
import LinkGroupSelect from './LinkGroupSelect.vue'

const { t } = useI18n()
const { data: groups, error } = await useAsyncData(
  'link-directory',
  () => queryCollection('linkGroups').order('order', 'ASC').all(),
  { transform: (groups) => groups.filter((group) => group.links.length > 0) }
)
if (error.value) throw createError(error.value)
const { query, selectedKeys, selectedGroups, language, visibleGroups, reset } =
  useLinkDirectory(groups)
const searchInput = useTemplateRef<HTMLInputElement>('searchInput')

function resetSearch() {
  reset()
  searchInput.value?.focus()
}
</script>

<template>
  <section class="directory site-container" aria-labelledby="links-title">
    <div class="directory__toolbar">
      <h1 id="links-title" class="directory__title">{{ t('links.title') }}</h1>
      <LinkGroupSelect
        v-model="selectedKeys"
        :groups="groups ?? []"
        :chips="selectedGroups"
        :language="language"
      />
      <label class="directory__search">
        <Search :size="20" aria-hidden="true" />
        <input
          ref="searchInput"
          v-model="query"
          type="search"
          :aria-label="t('links.search')"
          :placeholder="t('links.searchPlaceholder')"
        />
      </label>
    </div>

    <div v-if="visibleGroups.length" class="directory__body">
      <LinkGroupGrid :groups="visibleGroups" :language="language" />
      <LinkBlueprintDrawing v-if="visibleGroups.length === 1 && !query.trim()" />
    </div>
    <div v-else-if="groups?.length" class="directory__empty">
      <h2>{{ t('links.noMatches') }}</h2>
      <button type="button" class="directory__reset" @click="resetSearch">
        {{ t('links.reset') }}
      </button>
    </div>
    <p v-else class="directory__empty">{{ t('links.soon') }}</p>
  </section>
</template>

<style scoped>
.directory {
  --directory-gap: clamp(0.875rem, 1.4vw, 1.5rem);
  --directory-control-height: 3rem;
  --title-ink: #f8fbff;
  --title-grid: rgb(225 239 255 / 8%);
  --title-field: light-dark(#1d4993, #153b65);

  padding-block: 0.5rem clamp(2rem, 4vw, 3.5rem);
}

.directory__title {
  margin: 0;
  font-size: clamp(2.25rem, 3.75vw, 3.75rem);
  font-weight: 750;
  line-height: 1.05;
  color: var(--title-ink);
  letter-spacing: -0.055em;
  text-box: trim-both cap alphabetic;
}

.directory__search {
  display: flex;
  gap: 0.625rem;
  align-items: center;
  min-width: 0;
  min-height: var(--directory-control-height);
  padding-inline: 0.875rem;
  color: var(--muted);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--control-radius);
}

.directory__search:focus-within {
  outline: 2px solid var(--title-ink);
  outline-offset: 2px;
  border-color: var(--accent);
}

.directory__search input {
  flex: 1;
  align-self: stretch;
  min-width: 0;
  padding: 0;
  font-size: 0.9375rem;
  color: var(--ink);
  outline: none;
  background: transparent;
  border: 0;
}

.directory__search input::placeholder {
  color: var(--muted);
}

.directory__toolbar {
  position: relative;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) clamp(11rem, 14vw, 17rem) clamp(
      17rem,
      21vw,
      26rem
    );
  gap: var(--directory-gap);
  align-items: center;
  padding: clamp(1.125rem, 2vw, 2rem) var(--directory-gap);
  margin-bottom: var(--sheet-step);
  background-color: var(--title-field);
  background-image:
    linear-gradient(to right, var(--title-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--title-grid) 1px, transparent 1px);
  background-size: var(--sheet-step) var(--sheet-step);
  border: 1px solid var(--accent);
}

.directory__toolbar::after {
  position: absolute;
  inset: auto 0 0;
  height: 0.25rem;
  pointer-events: none;
  content: '';
  background: repeating-linear-gradient(
    to right,
    rgb(255 255 255 / 45%) 0 1px,
    transparent 1px var(--sheet-step)
  );
}

.directory__body {
  position: relative;
}

.directory__empty {
  padding: var(--grid-gap);
  text-align: center;
  background: var(--surface);
  border: 1px dashed var(--accent);
  border-radius: var(--control-radius);
}

.directory__empty h2 {
  margin: 0 0 0.75rem;
}

.directory__reset {
  padding: 0.5rem;
  font-weight: 600;
  color: var(--accent);
  text-decoration: underline;
  cursor: pointer;
  background: transparent;
  border: 0;
}

@media (max-width: 56rem) {
  .directory__toolbar {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  }

  .directory__title {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .directory__toolbar {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
