<script setup lang="ts">
import { ChevronDown, FileText } from 'lucide-vue-next'
import HomeLegalField from './HomeLegalField.vue'

const { t, locale } = useI18n()
const isExpanded = shallowRef(false)
const language = computed(() => (locale.value === 'en' ? 'en' : 'ru'))
const { data: business, error } = await useLegalBusiness()

if (error.value) throw createError(error.value)

function formatDate(date: string) {
  return new Intl.DateTimeFormat(locale.value === 'en' ? 'en-GB' : 'ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T00:00:00Z`))
}

type LegalField = {
  key: string
  value: string
  wide?: boolean
  datetime?: string
}

const groups = computed<{ key: string; fields: LegalField[] }[]>(() => {
  const data = business.value
  if (!data) return []
  const lang = language.value
  return [
    {
      key: 'detailsGroup',
      fields: [
        { key: 'businessName', value: data.businessName, wide: true },
        { key: 'inn', value: data.inn },
        { key: 'ogrnip', value: data.ogrnip },
        {
          key: 'registrationDate',
          value: formatDate(data.registrationDate),
          datetime: data.registrationDate
        },
        { key: 'region', value: data.region[lang] },
        { key: 'citizenship', value: data.citizenship[lang] }
      ]
    },
    {
      key: 'activitiesGroup',
      fields: [
        {
          key: 'activity',
          value: `${data.activity.code} — ${data.activity.label[lang]}`,
          wide: true
        },
        ...data.additionalActivities.map((activity) => ({
          key: 'additionalActivity',
          value: `${activity.code} — ${activity.label[lang]}`,
          wide: true
        }))
      ]
    },
    {
      key: 'registrationGroup',
      fields: [
        { key: 'taxAuthority', value: data.taxAuthority.name[lang], wide: true },
        { key: 'taxAuthorityCode', value: data.taxAuthority.code },
        { key: 'pensionNumber', value: data.pensionRegistration.number },
        {
          key: 'pensionDate',
          value: formatDate(data.pensionRegistration.date),
          datetime: data.pensionRegistration.date
        },
        { key: 'pensionAuthorityCode', value: data.pensionRegistration.authorityCode },
        { key: 'pensionAuthority', value: data.pensionRegistration.authority[lang], wide: true }
      ]
    },
    {
      key: 'smeGroup',
      fields: [
        { key: 'smeCategory', value: data.sme.category[lang] },
        {
          key: 'smeInclusionDate',
          value: formatDate(data.sme.inclusionDate),
          datetime: data.sme.inclusionDate
        }
      ]
    }
  ]
})
</script>

<template>
  <section v-if="business" class="home-legal site-container" aria-labelledby="home-legal-title">
    <div class="home-legal__accordion">
      <h2 id="home-legal-title" class="home-legal__title">
        <button
          id="home-legal-trigger"
          type="button"
          class="home-legal__trigger"
          :aria-expanded="isExpanded"
          aria-controls="home-legal-panel"
          @click="isExpanded = !isExpanded"
        >
          <FileText class="home-legal__icon" :size="24" aria-hidden="true" />
          <span>{{ t('home.legal.title') }}</span>
          <ChevronDown class="home-legal__toggle" :size="20" aria-hidden="true" />
        </button>
      </h2>
      <div
        v-show="isExpanded"
        id="home-legal-panel"
        class="home-legal__panel"
        role="region"
        aria-labelledby="home-legal-trigger"
      >
        <section
          v-for="group in groups"
          :key="group.key"
          class="home-legal__group"
          :aria-labelledby="`legal-${group.key}`"
        >
          <h3 :id="`legal-${group.key}`" class="home-legal__group-title">
            {{ t(`home.legal.${group.key}`) }}
          </h3>
          <dl class="home-legal__fields">
            <HomeLegalField
              v-for="field in group.fields"
              :key="`${field.key}-${field.value}`"
              :class="{ 'home-legal__field--wide': field.wide }"
              :label="t(`home.legal.${field.key}`)"
              :value="field.value"
              :datetime="field.datetime"
            />
          </dl>
        </section>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-legal {
  --legal-padding: clamp(1rem, 2.25vw, 2rem);

  margin-block: clamp(2.25rem, 4vw, 4rem);
}

.home-legal__accordion {
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

.home-legal__title {
  margin: 0;
}

.home-legal__trigger {
  display: flex;
  gap: 0.875rem;
  align-items: center;
  width: 100%;
  padding: var(--legal-padding);
  font-size: clamp(1rem, 2vw, 1.5rem);
  font-weight: 650;
  line-height: 1.15;
  color: var(--ink);
  text-align: left;
  letter-spacing: -0.03em;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: var(--card-radius);
}

.home-legal__icon {
  flex: none;
  color: var(--muted);
}

.home-legal__toggle {
  box-sizing: content-box;
  flex: none;
  padding: 0.5rem;
  margin-inline-start: auto;
  background: var(--surface);
  border-radius: 50%;
  transition: transform var(--motion-state) var(--ease-out);
}

.home-legal__trigger[aria-expanded='true'] .home-legal__toggle {
  transform: rotate(180deg);
}

.home-legal__panel {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  padding: 0 var(--legal-padding) var(--legal-padding);
}

.home-legal__group {
  min-width: 0;
  padding: var(--legal-padding);
  background: var(--surface);
  border-radius: calc(var(--card-radius) * 0.6);
}

.home-legal__group-title {
  margin: 0 0 1rem;
  font-size: clamp(1.125rem, 1.75vw, 1.375rem);
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.035em;
}

.home-legal__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.125rem 1rem;
  margin: 0;
}

.home-legal__field--wide {
  grid-column: 1 / -1;
}

@media (hover: hover) {
  .home-legal__trigger:hover {
    color: var(--accent);
  }
}

@media (max-width: 780px) {
  .home-legal__panel {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 430px) {
  .home-legal__fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
