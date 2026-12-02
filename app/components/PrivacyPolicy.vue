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
  <article class="site-container privacy-policy">
    <header class="privacy-policy__header">
      <h1 class="privacy-policy__title">{{ t('privacy.title') }}</h1>
      <time class="privacy-policy__version" datetime="2026-12-01">{{ t('privacy.version') }}</time>
    </header>
    <div v-if="policy" class="privacy-policy__layout">
      <nav
        v-if="policy.body.toc?.links.length"
        class="privacy-policy__contents"
        aria-labelledby="policy-contents"
      >
        <h2 id="policy-contents">{{ t('privacy.contents') }}</h2>
        <ul>
          <li v-for="link in policy.body.toc.links" :key="link.id">
            <a :href="`#${link.id}`">{{ link.text }}</a>
          </li>
        </ul>
      </nav>
      <ContentRenderer :value="policy" class="privacy-policy__body" />
    </div>
  </article>
</template>

<style scoped>
.privacy-policy {
  --policy-gap: clamp(2rem, 5vw, 4rem);

  padding-bottom: var(--section-gap);
  overflow-wrap: anywhere;
}

.privacy-policy__header {
  display: grid;
  gap: 1.5rem;
  justify-items: start;
  padding: clamp(1.5rem, 4.2vw, 4rem);
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

.privacy-policy__title {
  max-width: 20ch;
  margin: 0;
  font-size: clamp(2rem, 5.6vw, 4.8rem);
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.055em;
}

.privacy-policy__version {
  font-size: 0.9375rem;
  color: var(--muted);
}

.privacy-policy__layout {
  display: flex;
  gap: var(--policy-gap);
  align-items: flex-start;
  justify-content: center;
  margin-top: var(--policy-gap);
}

.privacy-policy__contents {
  position: sticky;
  top: calc(var(--header-height) + 1.5rem);
  flex: 1 1 14rem;
  max-width: 18rem;
  padding: 1.5rem;
  background: var(--accent-soft);
  border-radius: 1.25rem;
}

.privacy-policy__contents h2 {
  margin: 0 0 0.875rem;
  font-size: 1.125rem;
}

.privacy-policy__contents ul {
  display: grid;
  gap: 0.65rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.privacy-policy__contents a {
  font-size: 0.95rem;
  line-height: 1.4;
  color: var(--ink);
  text-decoration: none;
}

.privacy-policy__contents a:hover {
  color: var(--accent);
  text-decoration: underline;
}

.privacy-policy__body {
  flex: 3 1 32rem;
  min-width: 0;
  max-width: 67ch;
  font-size: clamp(1rem, 1.4vw, 1.125rem);
  line-height: 1.7;
}

.privacy-policy__body :deep(h2) {
  margin-block: 2.25rem 0.75rem;
  font-size: clamp(1.4rem, 2.4vw, 2rem);
  line-height: 1.18;
  letter-spacing: -0.035em;
}

.privacy-policy__body :deep(p) {
  margin-block: 0 1rem;
}

.privacy-policy__body :deep(a) {
  color: var(--accent);
}

.privacy-policy__body :deep(h2 a) {
  color: inherit;
  text-decoration: none;
}

@media (max-width: 799px) {
  .privacy-policy__layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  .privacy-policy__contents {
    position: static;
    max-width: none;
  }
}
</style>
