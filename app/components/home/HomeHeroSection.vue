<script setup lang="ts">
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next'
import HomeHeroArtwork from './HomeHeroArtwork.vue'

const { t } = useI18n()
const { scrollToSection } = useSectionScroll()
const name = useTemplateRef<HTMLElement>('name')
useNameCopy(name)
const careerStartYear = 2020
const currentYear = useState('career-current-year', () => new Date().getFullYear())
const experienceDuration = computed(() =>
  new Intl.NumberFormat('ru-RU', { style: 'unit', unit: 'year', unitDisplay: 'long' }).format(
    currentYear.value - careerStartYear
  )
)

onMounted(() => {
  currentYear.value = new Date().getFullYear()
})
</script>

<template>
  <section class="home-hero" aria-labelledby="home-hero-title">
    <div class="home-hero__panel site-container">
      <HomeHeroArtwork />
      <div class="home-hero__body">
        <p class="home-hero__role">{{ t('home.hero.role') }}</p>
        <h1
          id="home-hero-title"
          ref="name"
          class="home-hero__name"
          :aria-label="`${t('home.intro.firstName')} ${t('home.intro.lastName')}`"
        >
          <span data-name-part="first">{{ t('home.intro.firstName') }}</span>
          <span class="home-hero__last-name" data-name-part="last">{{
            t('home.intro.lastName')
          }}</span>
        </h1>
        <div class="home-hero__copy">
          <p class="home-hero__description">{{ t('home.hero.description') }}</p>
          <i18n-t keypath="home.hero.experience" tag="p" class="home-hero__detail" scope="global">
            <template #duration>
              <a
                class="home-hero__experience-link"
                href="#career"
                data-cursor-size="small"
                :aria-label="t('home.hero.careerLink', { duration: experienceDuration })"
                @click="scrollToSection('career', $event)"
                >{{ experienceDuration }}</a
              >
            </template>
          </i18n-t>
        </div>
        <div class="home-hero__actions">
          <NuxtLink class="home-hero__button home-hero__button--primary" to="/projects">
            {{ t('home.hero.projectsAction') }} <ArrowUpRight :size="19" aria-hidden="true" />
          </NuxtLink>
          <a
            class="home-hero__button home-hero__button--secondary"
            href="#contacts"
            @click="scrollToSection('contacts', $event)"
          >
            {{ t('home.hero.contactAction') }} <ArrowDown :size="17" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  --hero-padding: clamp(0.75rem, 3svh, 3rem);
  --portrait-width-limit: 23svh;

  display: grid;
  align-items: center;
  overflow: clip;
}

.home-hero__panel {
  --selection-background: var(--hero-text);
  --selection-text: var(--hero-blue);

  position: relative;
  display: grid;
  gap: clamp(0.75rem, 3svh, 2.5rem);
  place-content: center;
  justify-items: center;
  padding-block: var(--hero-padding);
  color: var(--ink);
  text-align: center;
  isolation: isolate;
}

.home-hero__body {
  position: relative;
  display: grid;
  justify-items: center;
  min-width: 0;
}

.home-hero__role {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin: 0 0 clamp(1rem, 1.8vw, 1.625rem);
  font-size: 0.9rem;
  font-weight: 570;
}

.home-hero__role::before {
  width: 0.525rem;
  height: 0.525rem;
  content: '';
  background: var(--accent);
  border-radius: 50%;
}

.home-hero__name {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.23em;
  justify-content: center;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3.25rem, 6.6vw, 6.125rem);
  font-weight: 750;
  line-height: 0.95;
  letter-spacing: -0.068em;
}

.home-hero__last-name {
  color: var(--accent);
}

.home-hero__copy {
  display: grid;
  gap: 0.55rem;
  justify-items: center;
  max-width: 40rem;
  margin-top: clamp(1.25rem, 2vw, 1.875rem);
}

.home-hero__description {
  max-width: 40ch;
  margin: 0;
  font-size: clamp(1.15rem, 1.75vw, 1.55rem);
  font-weight: 520;
  line-height: 1.23;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.home-hero__detail {
  max-width: 48ch;
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.45;
  color: var(--muted);
}

.home-hero__experience-link {
  padding-inline: 0.25em;
  font-weight: 650;
  color: var(--accent);
  white-space: nowrap;
  text-decoration: underline;
  text-underline-offset: 0.14em;
  background: var(--accent-soft);
  border-radius: 0.3em;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  margin-top: clamp(1.375rem, 2.3vw, 2.25rem);
}

.home-hero__button {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0.75rem 1.1rem;
  font-size: 0.95rem;
  font-weight: 620;
  line-height: 1.2;
  text-decoration: none;
  border-radius: var(--control-radius);
}

.home-hero__button--primary {
  --selection-background: var(--hero-action-ink);
  --selection-text: var(--hero-text);

  color: var(--on-accent);
  background: var(--accent);
}

.home-hero__button--secondary {
  color: var(--ink);
  background: var(--surface-soft);
}

.home-hero__button--primary:hover {
  background: color-mix(in srgb, var(--accent) 88%, var(--ink));
}

.home-hero__button--secondary:hover {
  background: var(--accent-soft);
}

.home-hero__button:focus-visible {
  outline-color: var(--accent);
}

@media (max-width: 740px) {
  .home-hero__name {
    font-size: clamp(2.75rem, 9vw, 4.25rem);
  }

  .home-hero__button {
    min-height: 2.75rem;
    padding-inline: 0.8rem;
    font-size: 0.875rem;
  }
}

@media (max-height: 45rem) {
  .home-hero {
    --hero-padding: 0.625rem;
    --portrait-width-limit: 16svh;
  }

  .home-hero__role {
    margin-bottom: 0.625rem;
  }

  .home-hero__copy,
  .home-hero__actions {
    margin-top: 0.75rem;
  }
}

@media (max-height: 30rem) and (min-width: 35rem) {
  .home-hero__panel {
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
    align-items: center;
    max-width: 62rem;
  }

  .home-hero {
    --portrait-width-limit: 32svh;
  }

  .home-hero__name {
    font-size: clamp(2rem, 4.5vw, 3.5rem);
  }
}

@media (max-width: 22rem) {
  .home-hero__button {
    gap: 0.3rem;
    padding-inline: 0.55rem;
  }
}

@media (max-height: 25rem) and (min-width: 35rem) {
  .home-hero__panel {
    grid-template-columns: minmax(0, 1fr) minmax(0, 4fr);
  }

  .home-hero__description {
    font-size: 1rem;
  }

  .home-hero__detail {
    font-size: 0.875rem;
    line-height: 1.28;
  }
}

@media (max-width: 22rem) and (max-height: 36rem) {
  .home-hero {
    --portrait-width-limit: 13.5svh;
  }
}

@media (max-height: 22rem) and (min-width: 35rem) {
  .home-hero {
    --hero-padding: 0.25rem;
  }

  .home-hero__role {
    margin-bottom: 0.125rem;
  }

  .home-hero__copy {
    gap: 0.25rem;
  }

  .home-hero__copy,
  .home-hero__actions {
    margin-top: 0.25rem;
  }
}
</style>
