<script setup lang="ts">
import { ArrowUpRight, Check, CircleAlert, Copy } from 'lucide-vue-next'

const { t } = useI18n()
const email = 'adametsderschopfer@yandex.ru'
const copyStatus = shallowRef<'copied' | 'failed' | null>(null)
let copyStatusTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'failed'
  }
  clearTimeout(copyStatusTimer)
  copyStatusTimer = setTimeout(() => {
    copyStatus.value = null
  }, 2200)
}

onBeforeUnmount(() => clearTimeout(copyStatusTimer))
</script>

<template>
  <div id="home-contact-links" class="home-contact-card">
    <a
      class="site-button site-button--primary home-contact-card__primary"
      href="https://t.me/adametsderschopfer"
      target="_blank"
      rel="noopener noreferrer"
      :title="t('home.contact.telegramHint')"
    >
      {{ t('home.contact.telegramAction') }}
      <ArrowUpRight :size="20" :stroke-width="2" aria-hidden="true" />
    </a>
    <div class="home-contact-card__email">
      <button
        class="site-button site-button--secondary home-contact-card__copy"
        :class="{ 'home-contact-card__copy--feedback': copyStatus }"
        type="button"
        :title="t('home.contact.copyEmail')"
        :aria-label="`${t('home.contact.copyEmail')} — ${email}`"
        @click="copyEmail"
      >
        <span class="home-contact-card__label" aria-hidden="true">
          <span>{{ email }}</span>
          <Copy :size="20" />
        </span>
        <span v-if="copyStatus" class="home-contact-card__feedback" aria-hidden="true">
          <component :is="copyStatus === 'copied' ? Check : CircleAlert" :size="20" />
          {{ t(`home.contact.${copyStatus}`) }}
        </span>
      </button>
      <span class="home-contact-card__status" role="status" aria-live="polite">
        {{ copyStatus ? t(`home.contact.${copyStatus}`) : '' }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.home-contact-card {
  --button-focus: var(--hero-text);

  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.home-contact-card__primary,
.home-contact-card__copy {
  min-height: clamp(3.125rem, 4.8vw, 4.25rem);
  padding-inline: clamp(0.75rem, 1.9vw, 1.75rem);
  font-size: clamp(0.9375rem, 1.4vw, 1.25rem);
}

.home-contact-card__primary {
  --button-ink: var(--hero-blue);
  --button-background: var(--hero-text);
  --button-hover: var(--hero-secondary);
  --selection-background: var(--hero-blue);
  --selection-text: var(--hero-text);
}

.home-contact-card__email {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 100%;
}

.home-contact-card__copy {
  --button-ink: var(--hero-text);
  --button-background: color-mix(in srgb, var(--hero-text) 12%, var(--hero-blue));
  --button-hover: color-mix(in srgb, var(--hero-text) 19%, var(--hero-blue));

  display: inline-grid;
  overflow-wrap: anywhere;
}

.home-contact-card__label,
.home-contact-card__feedback {
  display: flex;
  grid-area: 1 / 1;
  gap: inherit;
  align-items: center;
  justify-content: center;
}

.home-contact-card__label > span {
  min-width: 0;
}

.home-contact-card__copy--feedback {
  background: var(--button-hover);
}

.home-contact-card__copy--feedback .home-contact-card__label {
  visibility: hidden;
}

.home-contact-card__status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  white-space: nowrap;
  clip-path: inset(50%);
}
</style>
