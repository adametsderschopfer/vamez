<script setup lang="ts">
import DirectoryHeader from '@/components/DirectoryHeader.vue'
import DirectoryNoMatches from '@/components/DirectoryNoMatches.vue'
import { createSearchIndex, indexField, searchTerms } from '@/utils/search'
import CompanyRail from './CompanyRail.vue'
import ProjectFilters from './ProjectFilters.vue'
import ProjectCard from './ProjectCard.vue'

const { t } = useI18n()
const { data: companies, error } = await useWorkCases()
if (error.value) throw createError(error.value)
const kind = shallowRef('all')
const selectedTechnologies = shallowRef<string[]>([])
const root = useTemplateRef<HTMLElement>('root')
const technologies = computed(() =>
  [
    ...new Set(
      companies.value?.flatMap((company) =>
        company.projects.flatMap((project) => project.stack ?? [])
      )
    )
  ].sort()
)
const query = shallowRef('')
const header = useTemplateRef('header')
const index = computed(() =>
  (companies.value ?? []).map((company) => {
    const name = indexField(company.name, 0)
    const search = createSearchIndex(company.projects, (project) => [
      indexField(project.title, 0),
      name,
      ...(project.stack ?? []).map((technology) => indexField(technology, 1)),
      indexField(project.label ?? '', 1),
      indexField(project.description, 2)
    ])
    return { company, search }
  })
)
const terms = computed(() => searchTerms(query.value))
const filtered = computed(() =>
  index.value
    .map(({ company, search }) => ({
      ...company,
      projects: search(terms.value).filter((project) => {
        const app =
          project.preview?.kind === 'app' ||
          project.stack?.some((item) =>
            ['React Native', 'Android', 'iOS', 'Flutter'].includes(item)
          )
        return (
          (kind.value === 'all' || (kind.value === 'app' ? app : !app)) &&
          (!selectedTechnologies.value.length ||
            project.stack?.some((item) => selectedTechnologies.value.includes(item)))
        )
      })
    }))
    .filter((company) => company.projects.length)
)
const count = computed(() =>
  filtered.value.reduce((sum, company) => sum + company.projects.length, 0)
)
const { active, navigate } = useCompanyScroll(root, () =>
  filtered.value.map((company) => company.key)
)
</script>

<template>
  <section class="project-gallery site-container" aria-labelledby="portfolio-title">
    <DirectoryHeader ref="header" v-model="query" section="portfolio" />
    <ProjectFilters
      v-model:kind="kind"
      v-model:selected-technologies="selectedTechnologies"
      class="project-gallery__filters"
      :technologies="technologies"
      :count="count"
    />
    <div v-if="filtered.length" class="project-gallery__layout">
      <CompanyRail :companies="filtered" :active="active" @navigate="navigate" />
      <div ref="root" class="project-gallery__groups">
        <section
          v-for="company in filtered"
          :key="company.key"
          class="project-gallery__group"
          :data-company="company.key"
          :aria-labelledby="`company-${company.key}`"
          tabindex="-1"
        >
          <h2 :id="`company-${company.key}`" class="project-gallery__company">
            {{ company.name }} <span>{{ company.projects.length }}</span>
          </h2>
          <ul class="project-gallery__grid">
            <li v-for="project in company.projects" :key="project.key">
              <ProjectCard :project="project" />
            </li>
          </ul>
        </section>
      </div>
    </div>
    <DirectoryNoMatches
      v-else-if="terms.length"
      :message="t('portfolio.noMatches')"
      @reset="header?.resetSearch()"
    />
    <p v-else class="project-gallery__empty">{{ t('portfolio.empty') }}</p>
  </section>
</template>

<style scoped>
.project-gallery {
  --gallery-gap: clamp(1rem, 1.8vw, 1.5rem);
  --company-group-gap: clamp(2.5rem, 5vw, 4.5rem);
  --company-picker-height: 2.75rem;
  --company-picker-space: 0.5rem;

  padding-bottom: var(--company-group-gap);
}

.project-gallery__filters {
  margin-top: var(--directory-spacing);
}

.project-gallery__layout {
  display: grid;
  grid-template-columns: minmax(13.5rem, 0.3fr) minmax(0, 1fr);
  gap: var(--gallery-gap);
  align-items: start;
}

.project-gallery__groups {
  min-width: 0;
}

.project-gallery__group {
  scroll-margin-top: 1.5rem;
}

.project-gallery__group + .project-gallery__group {
  margin-top: var(--company-group-gap);
}

.project-gallery__company {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin: 0 0 1.25rem;
  font-size: clamp(1.5rem, 3vw, 2.3rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.045em;
}

.project-gallery__company span {
  padding: 0.35rem 0.65rem;
  font-size: 0.875rem;
  color: var(--accent);
  letter-spacing: 0;
  background: var(--accent-soft);
  border-radius: 2rem;
}

.project-gallery__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--gallery-gap);
  padding: 0;
  margin: 0;
  list-style: none;
}

.project-gallery__empty {
  padding: 3rem 1rem;
  text-align: center;
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

@media (min-width: 1280px) {
  .project-gallery__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 799px) {
  .project-gallery__layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.75rem;
  }

  .project-gallery__group {
    scroll-margin-top: calc(var(--company-picker-height) + 3 * var(--company-picker-space));
  }
}

@media (max-width: 600px) {
  .project-gallery__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
