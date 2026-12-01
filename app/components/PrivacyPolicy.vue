<script setup lang="ts">
const { locale, t } = useI18n()
const { data: policy, error } = await useAsyncData(
  () => `privacy-policy-${locale.value}`,
  () => queryCollection('privacy').path(`/privacy/${locale.value}`).first()
)
if (error.value) throw createError(error.value)
if (!policy.value) throw createError({ statusCode: 404, statusMessage: 'Policy not found' })
</script>

<template>
  <article class="privacy-policy">
    <h1 class="privacy-policy__title">{{ t('privacy.title') }}</h1>
    <time class="privacy-policy__version" datetime="2026-12-01">{{ t('privacy.version') }}</time>
    <ContentRenderer v-if="policy" :value="policy" class="privacy-policy__body" />
  </article>
</template>

<style scoped>
.privacy-policy {
  max-width: 72ch;
  margin-inline: auto;
  overflow-wrap: anywhere;
}

.privacy-policy__title {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.75rem);
  line-height: 1.08;
  letter-spacing: -0.04em;
}

.privacy-policy__version {
  display: block;
  margin-block: 0.75rem 2rem;
  color: var(--ink-muted);
}

.privacy-policy__body {
  font-size: var(--font-size-body);
  line-height: 1.6;
}

.privacy-policy__body :deep(h2) {
  margin-block: 2rem 0.5rem;
  font-size: clamp(1.3rem, 2vw, 1.65rem);
  line-height: 1.25;
}

.privacy-policy__body :deep(p) {
  margin-block: 0.75rem;
}

.privacy-policy__body :deep(a) {
  color: var(--card-accent);
}

.privacy-policy__body :deep(h2 a) {
  color: inherit;
  text-decoration: none;
}
</style>
