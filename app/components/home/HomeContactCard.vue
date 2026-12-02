<script setup lang="ts">
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'

const { t } = useI18n()
const email = 'adametsderschopfer@yandex.ru'
const copyStatus = shallowRef<'copied' | 'failed' | null>(null)
let copyStatusTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  clearTimeout(copyStatusTimer)
  try {
    await navigator.clipboard.writeText(email)
    copyStatus.value = 'copied'
    copyStatusTimer = setTimeout(() => {
      copyStatus.value = null
    }, 2200)
  } catch {
    copyStatus.value = 'failed'
  }
}

onBeforeUnmount(() => clearTimeout(copyStatusTimer))
</script>

<template>
  <div id="home-contact-links" class="home-contact-card">
    <a
      class="home-contact-card__primary"
      href="https://t.me/adametsderschopfer"
      target="_blank"
      rel="noopener noreferrer"
      :title="t('home.contact.telegramHint')"
    >
      {{ t('home.contact.telegramAction') }}
      <ArrowUpRight :size="19" :stroke-width="2" aria-hidden="true" />
    </a>
    <div class="home-contact-card__email">
      <a class="home-contact-card__email-link" :href="`mailto:${email}`">{{ email }}</a>
      <button
        class="home-contact-card__copy"
        type="button"
        :title="t('home.contact.copyEmail')"
        :aria-label="t('home.contact.copyEmail')"
        @click="copyEmail"
      >
        <component :is="copyStatus === 'copied' ? Check : Copy" :size="18" aria-hidden="true" />
      </button>
      <span class="home-contact-card__status" role="status" aria-live="polite">
        {{ copyStatus ? t(`home.contact.${copyStatus}`) : '' }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.home-contact-card {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  align-items: center;
}

.home-contact-card__primary {
  --selection-background: var(--hero-blue);
  --selection-text: var(--hero-text);

  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
  justify-content: center;
  min-height: 3.125rem;
  padding: 0.8rem 1.25rem;
  font-weight: 650;
  color: var(--hero-blue);
  text-decoration: none;
  background: var(--hero-text);
  border-radius: 100vmax;
}

.home-contact-card__email {
  position: relative;
  display: flex;
  align-items: center;
  max-width: 100%;
}

.home-contact-card__email-link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: clamp(0.875rem, 1.4vw, 1rem);
  font-weight: 550;
  color: inherit;
  overflow-wrap: anywhere;
  text-decoration: none;
}

.home-contact-card__copy {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  color: inherit;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 50%;
}

.home-contact-card__status {
  position: absolute;
  inset-block-start: calc(100% - 0.25rem);
  inset-inline-start: 0;
  font-size: 0.75rem;
}

.home-contact-card :focus-visible {
  outline: 2px solid var(--hero-text);
  outline-offset: 2px;
}

@media (hover: hover) {
  .home-contact-card__primary:hover {
    background: var(--hero-secondary);
  }

  .home-contact-card__email-link:hover {
    text-decoration: underline;
  }

  .home-contact-card__copy:hover {
    background: rgb(255 255 255 / 15%);
  }
}
</style>
