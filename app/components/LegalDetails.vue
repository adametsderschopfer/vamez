<script setup lang="ts">
import HomeLegalField from './home/HomeLegalField.vue'

const { t, locale } = useI18n()
const language = computed(() => (locale.value === 'en' ? 'en' : 'ru'))
const { data: business, error } = await useLegalBusiness()

if (error.value) throw createError(error.value)
if (!business.value)
  throw createError({ statusCode: 404, statusMessage: 'Legal details not found' })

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
        { key: 'businessName', value: data.businessName },
        { key: 'inn', value: data.inn },
        { key: 'ogrnip', value: data.ogrnip },
        {
          key: 'registrationDate',
          value: formatDate(data.registrationDate),
          datetime: data.registrationDate
        },
        { key: 'citizenship', value: data.citizenship[lang] }
      ]
    },
    {
      key: 'activitiesGroup',
      fields: [
        {
          key: 'activity',
          value: `${data.activity.code} — ${data.activity.label[lang]}`
        },
        ...data.additionalActivities.map((activity) => ({
          key: 'additionalActivity',
          value: `${activity.code} — ${activity.label[lang]}`
        }))
      ]
    }
  ]
})
</script>

<template>
  <article class="legal-details site-container" aria-labelledby="legal-title">
    <h1 id="legal-title" class="legal-details__title">{{ t('home.legal.title') }}</h1>
    <div class="legal-details__groups">
      <section v-for="group in groups" :key="group.key" :aria-labelledby="`legal-${group.key}`">
        <h2 :id="`legal-${group.key}`" class="legal-details__heading">
          {{ t(`home.legal.${group.key}`) }}
        </h2>
        <dl class="legal-details__fields">
          <HomeLegalField
            v-for="field in group.fields"
            :key="`${field.key}-${field.value}`"
            :label="t(`home.legal.${field.key}`)"
            :value="field.value"
            :datetime="field.datetime"
          />
        </dl>
      </section>
    </div>
  </article>
</template>

<style scoped>
.legal-details {
  --details-section-gap: clamp(1.75rem, 3.25vw, 3rem);
  --details-heading-gap: clamp(0.875rem, 1.25vw, 1.125rem);

  padding-block: 0.5rem clamp(2rem, 4vw, 3.5rem);
}

.legal-details__title {
  margin: 0 0 var(--details-section-gap);
  font-size: clamp(2rem, 4.5vw, 3.75rem);
  font-weight: 750;
  line-height: 1.05;
  letter-spacing: -0.05em;
}

.legal-details__groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 28rem), 1fr));
  gap: var(--details-section-gap);
}

.legal-details__heading {
  margin: 0 0 var(--details-heading-gap);
  font-size: clamp(1.25rem, 2vw, 1.75rem);
  line-height: 1.15;
}

.legal-details__fields {
  margin: 0;
}
</style>
