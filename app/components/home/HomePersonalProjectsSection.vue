<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import { vScrollReveal } from '@/directives/scrollReveal'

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
    <div v-scroll-reveal class="personal-projects__intro">
      <h2 id="personal-projects-title" class="site-section-title">
        {{ t('home.personalProjects.title') }}
      </h2>
      <p class="personal-projects__description">{{ t('home.personalProjects.description') }}</p>
    </div>
    <div class="personal-projects__row">
      <ul
        v-if="projects?.length"
        class="personal-projects__list"
        :style="{ '--count': projects.length }"
      >
        <li
          v-for="(project, index) in projects"
          :key="project.key"
          v-scroll-reveal
          :style="{ '--reveal-step': index }"
        >
          <ProjectCard :project="project" show-website />
        </li>
      </ul>
      <NuxtLink
        v-scroll-reveal
        class="personal-projects__all"
        to="/personal-projects"
        :aria-label="t('home.personalProjects.viewAllLabel')"
      >
        <span class="personal-projects__arrow"><ArrowRight :size="28" aria-hidden="true" /></span>
        <span>{{ t('home.personalProjects.viewAll') }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.personal-projects {
  --personal-gap: clamp(0.75rem, 1.5vw, 1.25rem);

  padding-block: var(--section-gap) 0;
}

.personal-projects__intro {
  display: grid;
  justify-items: center;
  margin: 0 auto;
  text-align: center;
}

.personal-projects__description {
  max-width: 45ch;
  margin: 0.875rem 0 0;
  font-size: clamp(1rem, 1.7vw, 1.25rem);
  line-height: 1.45;
  color: var(--muted);
  text-wrap: balance;
}

.personal-projects__row {
  display: flex;
  gap: var(--personal-gap);
  margin-top: clamp(1.5rem, 3vw, 2.5rem);
}

.personal-projects__list {
  display: grid;
  flex: 1;
  grid-template-columns: repeat(var(--count), minmax(0, 1fr));
  gap: var(--personal-gap);
  min-width: 0;
  padding: 0;
  margin: 0;
  list-style: none;
}

.personal-projects__all {
  display: flex;
  flex: 0 0 clamp(7.5rem, 12vw, 12rem);
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  font-size: clamp(1rem, 1.4vw, 1.25rem);
  font-weight: 650;
  line-height: 1.15;
  color: var(--accent);
  text-align: center;
  letter-spacing: -0.025em;
  text-wrap: balance;
  text-decoration: none;
  background: var(--accent-soft);
  border-radius: min(var(--card-radius), 1.75rem);
  transition:
    background-color var(--motion-fast),
    color var(--motion-fast);
}

.personal-projects__arrow {
  display: grid;
  place-items: center;
  width: 3.5rem;
  aspect-ratio: 1;
  color: var(--on-accent);
  background: var(--accent);
  border-radius: 50%;
  transition: transform var(--motion-state) var(--ease-out);
}

.personal-projects__all:is(:hover, :focus-visible) {
  color: var(--on-accent);
  background: var(--accent);
}

.personal-projects__all:is(:hover, :focus-visible) .personal-projects__arrow {
  color: var(--accent);
  background: var(--on-accent);
}

@media (prefers-reduced-motion: no-preference) {
  .personal-projects__all:hover .personal-projects__arrow {
    transform: translateX(0.25rem);
  }
}

@media (max-width: 999px) {
  .personal-projects__list {
    grid-template-columns: repeat(min(2, var(--count)), minmax(0, 1fr));
  }
}

@media (max-width: 699px) {
  .personal-projects__row {
    flex-direction: column;
  }

  .personal-projects__all {
    flex-basis: auto;
    flex-direction: row-reverse;
    gap: 0.75rem;
    padding: 0.875rem;
  }

  .personal-projects__arrow {
    width: 2.25rem;
  }

  .personal-projects__arrow svg {
    width: 1.25rem;
  }
}

@media (max-width: 599px) {
  .personal-projects__list {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
