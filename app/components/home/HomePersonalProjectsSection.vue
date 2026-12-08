<script setup lang="ts">
import ProjectCard from '@/components/projects/ProjectCard.vue'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeUpcomingProjectCard from './HomeUpcomingProjectCard.vue'

const { t } = useI18n()
const { data: projects, error } = await useAsyncData('personal-projects', () =>
  queryCollection('projects')
    .where('company', '=', 'personal')
    .order('order', 'ASC')
    .select(
      'key',
      'company',
      'title',
      'description',
      'preview',
      'logo',
      'label',
      'url',
      'isPlaceholder'
    )
    .all()
)

if (error.value) throw createError(error.value)

function emptySlots(columns: number) {
  const count = projects.value?.length ?? 0
  return (columns - (count % columns)) % columns
}

const wideSlots = computed(() => emptySlots(5))
const narrowSlots = computed(() => emptySlots(2))
</script>

<template>
  <section
    id="personal-projects"
    class="personal-projects site-container"
    aria-labelledby="personal-projects-title"
  >
    <div v-scroll-reveal class="personal-projects__intro">
      <h2 id="personal-projects-title" class="personal-projects__title">
        {{ t('home.personalProjects.title') }}
      </h2>
      <p class="personal-projects__description">{{ t('home.personalProjects.description') }}</p>
    </div>
    <ul v-if="projects?.length" class="personal-projects__list">
      <li
        v-for="(project, index) in projects"
        :key="project.key"
        v-scroll-reveal
        class="personal-projects__item"
        :data-project="project.key"
        :style="{ '--wide-column': index % 5 }"
      >
        <ProjectCard :project="project" show-website />
      </li>
      <li
        v-for="slot in Math.max(wideSlots, narrowSlots)"
        :key="`upcoming-${slot}`"
        v-scroll-reveal
        class="personal-projects__item personal-projects__item--upcoming"
        :style="{ '--wide-column': (projects.length + slot - 1) % 5 }"
        :class="{
          'personal-projects__item--wide-only': slot > narrowSlots,
          'personal-projects__item--narrow-only': slot > wideSlots
        }"
      >
        <HomeUpcomingProjectCard />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.personal-projects {
  --personal-gap: clamp(0.75rem, 1.5vw, 1.25rem);
  --project-card-preview-height: clamp(8.25rem, 11vw, 11rem);
  --project-card-body-padding: 0.4rem clamp(1rem, 1.6vw, 1.5rem) 1.5rem;

  padding-block: var(--section-gap) 0;
}

.personal-projects__intro {
  display: grid;
  justify-items: center;
  margin: 0 auto;
  text-align: center;
}

.personal-projects__title {
  margin: 0;
  font-size: clamp(2.75rem, 6vw, 5rem);
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.06em;
}

.personal-projects__description {
  max-width: 45ch;
  margin: 0.875rem 0 0;
  font-size: clamp(1rem, 1.7vw, 1.25rem);
  line-height: 1.45;
  color: var(--muted);
  text-wrap: balance;
}

.personal-projects__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--personal-gap);
  padding: 0;
  margin: clamp(1.5rem, 3vw, 2.5rem) 0 0;
  list-style: none;
}

.personal-projects__item {
  --screen-angle: -3deg;
  --screen-background: color-mix(in srgb, var(--surface) 42%, #8b9bf1);

  display: flex;
  min-width: 0;
}

.personal-projects__item[data-project='zachli'] {
  --screen-angle: 3deg;
  --screen-background: color-mix(in srgb, var(--surface) 38%, #93d5ac);
}

.personal-projects__item :deep(.project-preview) {
  background: var(--screen-background);
}

.personal-projects__item :deep(.project-preview__image) {
  inset: 15% auto auto 8%;
  width: 85%;
  height: auto;
  padding: 0;
  border-radius: 0.5rem;
  box-shadow: 0 0.5rem 1.25rem rgb(15 30 65 / 20%);
  transform: rotate(var(--screen-angle));
}

@media (max-width: 999px) {
  .personal-projects__item--wide-only {
    display: none;
  }
}

@media (600px <= width < 1000px) {
  .personal-projects__item:nth-child(even) {
    --reveal-step: 1;
  }
}

@media (min-width: 1000px) {
  .personal-projects__item {
    --reveal-step: var(--wide-column);
  }

  .personal-projects__list {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .personal-projects__item--narrow-only {
    display: none;
  }
}

@media (max-width: 599px) {
  .personal-projects {
    --project-card-preview-height: clamp(10rem, 52vw, 15rem);
  }

  .personal-projects__list {
    grid-template-columns: minmax(0, 1fr);
  }

  .personal-projects__item--upcoming {
    display: none;
  }
}
</style>
