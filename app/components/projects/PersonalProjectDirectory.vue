<script setup lang="ts">
import DirectoryHeader from '@/components/DirectoryHeader.vue'
import DirectoryNoMatches from '@/components/DirectoryNoMatches.vue'
import UpcomingProjectCard from './UpcomingProjectCard.vue'
import { createSearchIndex, indexField, searchTerms } from '@/utils/search'
import ProjectCard from './ProjectCard.vue'

const { t } = useI18n()
const { data: projects, error } = await usePersonalProjects()
if (error.value) throw createError(error.value)

const header = useTemplateRef('header')
const query = shallowRef('')
const search = computed(() =>
  createSearchIndex(projects.value ?? [], (project) => [
    indexField(project.title, 0),
    ...(project.stack ?? []).map((technology) => indexField(technology, 1)),
    indexField(project.description, 2)
  ])
)
const terms = computed(() => searchTerms(query.value))
const visible = computed(() => search.value(terms.value))
const columns = 4
const upcoming = computed(() =>
  terms.value.length ? 0 : (columns - (visible.value.length % columns)) % columns
)
</script>

<template>
  <section class="personal-directory site-container" aria-labelledby="home.personalProjects-title">
    <DirectoryHeader ref="header" v-model="query" section="home.personalProjects" />
    <ul v-if="visible.length" class="personal-directory__grid" :style="{ '--columns': columns }">
      <li v-for="project in visible" :key="project.key">
        <ProjectCard :project="project" show-website />
      </li>
      <li v-for="slot in upcoming" :key="`upcoming-${slot}`" class="personal-directory__upcoming">
        <UpcomingProjectCard />
      </li>
    </ul>
    <DirectoryNoMatches
      v-else-if="terms.length"
      :message="t('home.personalProjects.noMatches')"
      @reset="header?.resetSearch()"
    />
    <p v-else>{{ t('home.personalProjects.comingSoon') }}</p>
  </section>
</template>

<style scoped>
.personal-directory {
  display: grid;
  gap: var(--directory-spacing);
  padding-bottom: var(--section-gap);
}

.personal-directory__grid {
  display: grid;
  grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
  gap: var(--grid-gap);
  padding: 0;
  margin: 0;
  list-style: none;
}

@media (max-width: 999px) {
  .personal-directory__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .personal-directory__upcoming:nth-child(odd),
  .personal-directory__upcoming + .personal-directory__upcoming {
    display: none;
  }
}

@media (max-width: 599px) {
  .personal-directory__grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .personal-directory__upcoming {
    display: none;
  }
}
</style>
