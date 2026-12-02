<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { WorkCase, WorkProject } from '@/types/workCases'
import HomeCaseLogo from '@/components/home/HomeCaseLogo.vue'
import DevelopmentBadge from './DevelopmentBadge.vue'

type RailCompany = Pick<
  WorkCase,
  | 'key'
  | 'name'
  | 'role'
  | 'period'
  | 'developmentMode'
  | 'logo'
  | 'logoDark'
  | 'logoKind'
  | 'logoMonochrome'
> & { projects: Pick<WorkProject, 'key'>[] }

defineProps<{ companies: RailCompany[]; active: string }>()
const emit = defineEmits<{ navigate: [key: string] }>()
const { t, locale } = useI18n()
const language = computed(() => (locale.value === 'en' ? 'en' : 'ru'))

function selectCompany(event: Event) {
  if (event.target instanceof HTMLSelectElement) emit('navigate', event.target.value)
}
</script>

<template>
  <nav class="company-rail" :aria-label="t('home.cases.deckNavigation')">
    <div class="company-rail__mobile">
      <select
        class="company-rail__select"
        :aria-label="t('home.cases.deckNavigation')"
        :value="active || companies[0]?.key"
        @change="selectCompany"
      >
        <option v-for="company in companies" :key="company.key" :value="company.key">
          {{ company.name }} ({{ company.projects.length }})
        </option>
      </select>
      <ChevronDown :size="16" class="company-rail__chevron" aria-hidden="true" />
    </div>
    <div class="company-rail__panel">
      <button
        v-for="company in companies"
        :key="company.key"
        type="button"
        class="company-rail__item"
        :aria-current="active === company.key ? 'true' : undefined"
        :aria-label="t('home.cases.selectCompany', { company: company.name })"
        :title="
          company.developmentMode
            ? t(`portfolio.development.${company.developmentMode}`)
            : undefined
        "
        @click="$emit('navigate', company.key)"
      >
        <span class="company-rail__heading">
          <span v-if="company.logo" class="company-rail__mark" aria-hidden="true">
            <HomeCaseLogo
              :src="company.key === 'mozen' ? '/images/companies/mozen-mark-ink.svg' : company.logo"
              :src-dark="
                company.key === 'mozen' ? '/images/companies/mozen-mark.svg' : company.logoDark
              "
              :name="company.name"
              :kind="company.key === 'mozen' ? 'symbol' : company.logoKind"
              :monochrome="company.logoMonochrome"
              compact
            />
          </span>
          <strong class="company-rail__name">{{ company.name }}</strong>
        </span>
        <span class="company-rail__details">
          <span v-if="company.role">{{ company.role[language] }}</span>
          <span v-if="company.period">{{ company.period[language] }}</span>
          <DevelopmentBadge v-if="company.developmentMode" :mode="company.developmentMode" />
        </span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.company-rail {
  position: sticky;
  top: calc(var(--header-height) + 1rem);
  z-index: 5;
  align-self: start;
}

.company-rail__panel {
  display: grid;
  gap: 0.5rem;
  max-height: calc(100dvh - var(--header-height) - 2rem);
  padding: 0.5rem;
  overflow-y: auto;
  background: var(--surface-soft);
  border-radius: 1.5rem;
}

.company-rail__mobile {
  display: none;
}

.company-rail__item {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
  color: var(--muted);
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  background: var(--surface);
  border: 1px solid transparent;
  border-radius: 1rem;
  transition:
    border-color var(--motion-fast) ease,
    background-color var(--motion-fast) ease;
}

.company-rail__item:hover {
  border-color: var(--line);
}

.company-rail__item[aria-current='true'] {
  background: var(--accent-soft);
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
}

.company-rail__item:focus-visible {
  outline-offset: -2px;
}

.company-rail__heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;
}

.company-rail__mark {
  display: flex;
  align-items: center;
  width: min(100%, 6.5rem);
  height: 2rem;
}

.company-rail__mark :deep(.case-logo) {
  width: 100%;
  min-width: 0;
  height: 100%;
}

.company-rail__mark :deep(.case-logo__image) {
  object-position: left center;
}

.company-rail__details {
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  font-size: 0.75rem;
  line-height: 1.4;
}

.company-rail__name {
  font-size: 1rem;
  line-height: 1.2;
  color: var(--ink);
}

.company-rail__item[aria-current='true'] .company-rail__name {
  color: var(--accent);
}

@media (max-width: 799px) {
  .company-rail {
    top: var(--header-height);
    padding-block: var(--company-picker-space);
    background: var(--page-bg);
  }

  .company-rail__panel {
    display: none;
  }

  .company-rail__mobile {
    position: relative;
    display: block;
  }

  .company-rail__select {
    width: 100%;
    height: var(--company-picker-height);
    padding-inline: 1rem 2.5rem;
    overflow: hidden;
    text-overflow: ellipsis;
    font: inherit;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
    appearance: none;
    cursor: pointer;
    background: var(--surface-soft);
    border: 1px solid var(--line);
    border-radius: 1rem;
  }

  .company-rail__chevron {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: 1rem;
    color: var(--muted);
    pointer-events: none;
    transform: translateY(-50%);
  }
}
</style>
