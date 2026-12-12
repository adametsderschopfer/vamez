<script setup lang="ts">
import { ArrowUpRight, Sparkles } from 'lucide-vue-next'
import type { WorkProject } from '@/types/workCases'
import HomeProjectPreview from '@/components/home/HomeProjectPreview.vue'
import ProjectCardFrame from './ProjectCardFrame.vue'

type ProjectSummary = Pick<
  WorkProject,
  | 'key'
  | 'company'
  | 'title'
  | 'description'
  | 'preview'
  | 'logo'
  | 'label'
  | 'url'
  | 'isPlaceholder'
>

defineProps<{ project: ProjectSummary; showWebsite?: boolean }>()
const { t } = useI18n()
</script>

<template>
  <ProjectCardFrame
    class="project-card"
    :data-project="project.company === 'personal' ? project.key : undefined"
    :href="project.url"
    :aria-label="project.url ? project.title : undefined"
  >
    <template #visual>
      <HomeProjectPreview
        v-if="project.preview"
        :preview="project.preview"
        :framed="project.company === 'legacy-agency'"
      />
      <div v-else class="project-card__cover">
        <img
          v-if="project.logo"
          :src="project.logo.src"
          alt=""
          class="project-card__logo"
          loading="lazy"
        />
        <span v-else>{{ project.title }}</span>
      </div>
      <span v-if="project.url" class="project-card__open" aria-hidden="true"
        ><ArrowUpRight :size="22"
      /></span>
    </template>
    <template #default>
      <span v-if="project.isPlaceholder" class="project-card__meta">{{
        t('home.cases.placeholder')
      }}</span>
      <span v-else-if="project.label" class="project-card__meta project-card__meta--label">
        {{ project.label }}
      </span>
      <h3 class="project-card__title">
        {{ project.title }}
        <Sparkles
          v-if="project.key === 'qiwe-code'"
          class="project-card__sparkles"
          aria-hidden="true"
        />
      </h3>
      <span v-if="showWebsite && project.url" class="project-card__website" aria-hidden="true">
        {{ t('home.personalProjects.visitWebsite') }}
        <ArrowUpRight :size="16" aria-hidden="true" />
      </span>
      <p class="project-card__description">{{ project.description }}</p>
    </template>
  </ProjectCardFrame>
</template>

<style scoped>
.project-card :deep(.project-preview) {
  height: var(--preview-height);
  border: 0;
  border-radius: calc(var(--project-card-radius) - var(--image-inset));
}

.project-card[data-project] {
  --screen-angle: -3deg;
  --screen-background: color-mix(in srgb, var(--surface) 42%, #8b9bf1);
  --project-card-preview-height: clamp(8.25rem, 50cqw, 21rem);
  --project-card-body-padding: 0.4rem clamp(1rem, 1.6vw, 1.5rem) 1.5rem;

  container-type: inline-size;
}

.project-card[data-project='zachli'] {
  --screen-angle: 3deg;
  --screen-background: color-mix(in srgb, var(--surface) 38%, #93d5ac);
}

.project-card[data-project] :deep(.project-preview) {
  background: var(--screen-background);
}

.project-card[data-project] :deep(.project-preview__image) {
  inset: 15% auto auto 8%;
  width: 85%;
  height: auto;
  padding: 0;
  border-radius: 0.5rem;
  box-shadow: 0 0.5rem 1.25rem rgb(15 30 65 / 20%);
  transform: rotate(var(--screen-angle));
}

.project-card__cover {
  --cover-padding: 1.5rem;

  display: grid;
  place-items: center;
  height: var(--preview-height);
  padding: var(--cover-padding);
  font-size: clamp(1.5rem, 2.4vw, 2.5rem);
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.04em;
  background: var(--accent-soft);
  border-radius: calc(var(--project-card-radius) - var(--image-inset));
}

.project-card__logo {
  max-width: 80%;
  max-height: min(8rem, calc(var(--preview-height) - 2 * var(--cover-padding)));
}

.project-card__open {
  position: absolute;
  right: 1.25rem;
  bottom: 1.25rem;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  color: var(--ink);
  background: var(--surface);
  border-radius: 50%;
}

.project-card__title {
  margin: 0;
  font-size: clamp(1.125rem, 1.75vw, 1.5rem);
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.project-card__website {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 1.75rem;
  margin-top: 0.25rem;
  font-size: var(--font-size-meta);
  font-weight: var(--font-weight-label);
  color: var(--accent);
  text-decoration: underline;
}

.project-card__sparkles {
  width: 0.65em;
  height: 0.65em;
  margin-inline-start: 0.1em;
  vertical-align: 0.3em;
  color: var(--accent);
}

.project-card__description {
  display: -webkit-box;
  margin: 0.6rem 0 0;
  overflow: hidden;
  -webkit-line-clamp: 2;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--muted);
  -webkit-box-orient: vertical;
}

.project-card__meta {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  color: var(--muted);
}

.project-card__meta--label {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 1rem;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .project-card:hover .project-card__sparkles {
    animation: project-card-twinkle 800ms ease-in-out;
  }
}

@keyframes project-card-twinkle {
  25% {
    opacity: 0.65;
  }

  60% {
    filter: drop-shadow(0 0 0.15em currentColor);
  }
}
</style>
