<script setup lang="ts">
import DirectorySearch from './DirectorySearch.vue'

defineProps<{ section: 'articles' | 'books' | 'links' | 'portfolio' | 'home.personalProjects' }>()
const query = defineModel<string>({ required: true })
const { t } = useI18n()
const search = useTemplateRef('search')

function resetSearch() {
  query.value = ''
  search.value?.focus()
}

defineExpose({ resetSearch })
</script>

<template>
  <header class="directory-header">
    <h1
      :id="`${section}-title`"
      class="directory-header__title"
      :class="{
        'directory-header__title--long': ['books', 'links', 'home.personalProjects'].includes(
          section
        )
      }"
    >
      {{ t(`${section}.title`) }}
    </h1>
    <DirectorySearch
      ref="search"
      v-model="query"
      :label="t(`${section}.search`)"
      :placeholder="t(`${section}.searchPlaceholder`)"
    />
  </header>
</template>

<style scoped>
.directory-header {
  --directory-title-size: clamp(3rem, 5.5vw, 5.5rem);
  --directory-control-height: clamp(3rem, 4vw, 3.5rem);

  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(19rem, 32vw, 32rem);
  gap: 1rem;
  align-items: center;
  container-type: inline-size;
}

.directory-header__title {
  margin: 0;
  font-size: var(--directory-title-size);
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.045em;
}

.directory-header__title--long {
  font-size: min(var(--directory-title-size), 5.2cqw);
}

@media (max-width: 42rem) {
  .directory-header {
    grid-template-columns: minmax(0, 1fr);
  }

  .directory-header__title--long {
    font-size: min(var(--directory-title-size), 10.5cqw);
  }
}
</style>
