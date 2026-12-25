<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import UpcomingProjectCard from '@/components/projects/UpcomingProjectCard.vue'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomePersonalProjectCard from './HomePersonalProjectCard.vue'

const { t } = useI18n()
const { data: projects, error } = await usePersonalProjects({ featuredOnly: true })
if (error.value) throw createError(error.value)
</script>

<template>
  <section
    id="personal-projects"
    class="personal-projects site-container"
    aria-labelledby="personal-projects-title"
  >
    <div v-scroll-reveal class="personal-projects__heading">
      <h2 id="personal-projects-title" class="site-section-title">
        {{ t('home.personalProjects.title') }}
      </h2>
      <NuxtLink
        class="personal-projects__all"
        to="/personal-projects"
        :aria-label="t('home.personalProjects.viewAllLabel')"
      >
        {{ t('home.personalProjects.viewAll') }}
        <ArrowUpRight :size="17" aria-hidden="true" />
      </NuxtLink>
    </div>
    <ul
      v-if="projects?.length"
      class="personal-projects__list"
      :style="{ '--count': projects.length }"
    >
      <li
        v-for="(project, index) in projects"
        :key="project.key"
        v-scroll-reveal
        class="personal-projects__item"
        :style="{ '--reveal-step': index }"
      >
        <HomePersonalProjectCard :project="project" />
      </li>
      <li
        v-scroll-reveal
        class="personal-projects__item"
        :style="{ '--reveal-step': projects.length }"
      >
        <UpcomingProjectCard compact />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.personal-projects {
  padding-top: var(--section-gap);
}

.personal-projects__heading {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--grid-gap);
}

.personal-projects__all {
  display: inline-flex;
  flex: none;
  gap: 0.4rem;
  align-items: center;
  min-height: 2.75rem;
  font-weight: var(--font-weight-label);
  color: var(--accent);
  text-decoration: none;
}

.personal-projects__all:hover {
  text-decoration: underline;
}

.personal-projects__list {
  --project-width: 12.5rem;
  --upcoming-width: 7rem;
  --focus-space: 0.5rem;
  --edge-space: var(--focus-space);

  display: grid;
  grid-template-columns:
    repeat(var(--count), minmax(var(--project-width), 1fr))
    minmax(var(--upcoming-width), 0.55fr);
  gap: clamp(0.75rem, 1.4vw, 1.5rem);
  padding: var(--focus-space) var(--edge-space);
  margin: calc(-1 * var(--focus-space)) calc(-1 * var(--edge-space));
  overflow-x: auto;
  list-style: none;
  scroll-snap-type: x proximity;
  scroll-padding-inline: var(--edge-space);
  scrollbar-width: thin;
}

.personal-projects__item {
  container-type: inline-size;
  scroll-snap-align: start;
}

@media (max-width: 60rem) {
  .personal-projects__list {
    --project-width: min(85%, 18rem);
    --upcoming-width: min(45%, 10rem);
    --edge-space: var(--page-gutter);
  }
}

@media (max-width: 38rem) {
  .personal-projects__heading {
    --section-title-size: clamp(1.75rem, 8vw, 2.25rem);
  }

  .personal-projects__all {
    font-size: var(--font-size-meta);
  }
}
</style>
