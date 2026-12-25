<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
import ProjectCardLink from '@/components/projects/ProjectCardLink.vue'
import type { ProjectSummary } from '@/types/workCases'

defineProps<{ project: ProjectSummary }>()
</script>

<template>
  <ProjectCardLink
    class="featured-project"
    :data-project="project.key"
    :href="project.url"
    :aria-label="project.url ? project.title : undefined"
  >
    <div class="featured-project__copy">
      <div class="featured-project__heading">
        <img
          v-if="project.logo"
          class="featured-project__logo"
          :src="project.logo.src"
          :width="project.logo.width"
          :height="project.logo.height"
          alt=""
          loading="lazy"
        />
        <h3 class="featured-project__title">{{ project.title }}</h3>
        <span v-if="project.url" class="featured-project__arrow" aria-hidden="true">
          <ArrowUpRight :size="22" />
        </span>
      </div>
      <p class="featured-project__description">{{ project.summary || project.description }}</p>
    </div>
    <div v-if="project.preview" class="featured-project__preview">
      <img
        class="featured-project__screen"
        :src="project.preview.src"
        :alt="project.preview.alt"
        :width="project.preview.width"
        :height="project.preview.height"
        loading="lazy"
        decoding="async"
      />
    </div>
  </ProjectCardLink>
</template>

<style scoped>
.featured-project {
  --tone: #7197ff;
  --inset: clamp(1.25rem, 6cqw, 2.5rem);
  --icon-size: clamp(2.5rem, 11cqw, 3.5rem);

  display: flex;
  flex-direction: column;
  gap: var(--inset);
  height: 100%;
  padding: var(--inset) var(--inset) 0;
  overflow: hidden;
  color: var(--ink);
  text-decoration: none;
  background: linear-gradient(
    155deg,
    color-mix(in srgb, var(--tone) 8%, var(--surface-soft)) 20%,
    color-mix(in srgb, var(--tone) 48%, var(--surface-soft))
  );
  border-radius: var(--card-radius);
}

.featured-project[data-project='qiwe-code'] {
  --tone: #a38afa;
}

.featured-project[data-project='zachli'] {
  --tone: #53ce97;
}

.featured-project__heading {
  display: flex;
  gap: clamp(0.75rem, 3cqw, 1.25rem);
  align-items: center;
}

.featured-project__logo {
  flex: none;
  width: var(--icon-size);
  height: var(--icon-size);
  object-fit: contain;
}

.featured-project__title {
  margin: 0;
  font-size: clamp(1.375rem, 6.6cqw, 2.25rem);
  font-weight: 690;
  line-height: 1.12;
  letter-spacing: -0.045em;
}

.featured-project__arrow {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.5rem;
  aspect-ratio: 1;
  margin-inline-start: auto;
  background: var(--surface);
  border-radius: 50%;
  transition:
    background-color var(--motion-state),
    color var(--motion-state);
}

.featured-project__description {
  margin: 1rem 0 0;
  font-size: clamp(1rem, 3.9cqw, 1.25rem);
  line-height: 1.45;
  color: color-mix(in srgb, var(--ink) 70%, var(--muted));
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.featured-project__preview {
  position: relative;
  aspect-ratio: 1.9;
  margin-top: auto;
}

.featured-project__screen {
  position: absolute;
  display: block;
  width: 100%;
  height: auto;
  border-radius: calc(var(--control-radius) * 0.8);
  box-shadow: 0 0.75rem 2rem rgb(16 24 52 / 22%);
  transform-origin: top center;
  transition: transform calc(2 * var(--motion-state)) var(--ease-out);
}

.featured-project:is(:hover, :focus-visible) .featured-project__arrow {
  color: var(--on-accent);
  background: var(--accent);
}

@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .featured-project[href]:hover .featured-project__screen {
    transform: translateY(-0.5rem) scale(1.03);
  }
}

@container (max-width: 17rem) {
  .featured-project {
    --inset: 6cqw;
    --icon-size: 15cqw;
  }

  .featured-project__heading {
    gap: 4cqw;
  }

  .featured-project__title {
    font-size: 8.25cqw;
  }

  .featured-project__arrow {
    width: var(--icon-size);
  }

  .featured-project__description {
    margin-top: 0.75rem;
    font-size: 0.875rem;
  }
}
</style>
