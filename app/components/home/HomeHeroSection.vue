<script setup lang="ts">
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next'
import portrait from '@/assets/images/vladislav-illustration.webp'
import HomeCareerLandscape from './HomeCareerLandscape.vue'
import HomeCompanyMarquee from './HomeCompanyMarquee.vue'

const { t } = useI18n()
const { scrollToSection } = useSectionScroll()
const hero = useTemplateRef<HTMLElement>('hero')
const name = useTemplateRef<HTMLElement>('name')
const nameParts = ['first', 'last'] as const
useNameCopy(name)
useFloatingMotion(name, {
  selector: '.home-hero__letter',
  driftDistance: 2,
  rotationRange: 3.5,
  deformation: 0.025
})
useHeroPointerMotion(hero)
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
  <section ref="hero" class="home-hero" aria-labelledby="home-hero-title">
    <div class="home-hero__panel site-container">
      <div class="home-hero__body">
        <img
          class="home-hero__portrait"
          :src="portrait"
          width="840"
          height="945"
          alt="Рисованный портрет Владислава Адамца"
          fetchpriority="high"
        />
        <div class="home-hero__text">
          <p class="home-hero__role">
            {{ t('home.hero.role') }}
            <span class="home-hero__compact-experience">
              {{ t('home.hero.experienceShort', { duration: experienceDuration }) }}
            </span>
          </p>
          <h1
            id="home-hero-title"
            ref="name"
            class="home-hero__name"
            :aria-label="`${t('home.intro.firstName')} ${t('home.intro.lastName')}`"
          >
            <span
              v-for="part in nameParts"
              :key="part"
              class="home-hero__word"
              :class="{ 'home-hero__last-name': part === 'last' }"
              :data-name-part="part"
              aria-hidden="true"
            >
              <span
                v-for="(letter, index) in t(`home.intro.${part}Name`)"
                :key="index"
                class="home-hero__letter"
                data-hero-react="letter"
                >{{ letter }}</span
              >
            </span>
          </h1>
          <div class="home-hero__copy">
            <p class="home-hero__description">{{ t('home.hero.description') }}</p>
            <i18n-t keypath="home.hero.experience" tag="p" class="home-hero__detail" scope="global">
              <template #duration>
                <span class="home-hero__duration">{{ experienceDuration }}</span>
              </template>
            </i18n-t>
          </div>
        </div>
        <div class="home-hero__actions">
          <NuxtLink class="site-button site-button--primary" to="/projects">
            {{ t('home.hero.projectsAction') }} <ArrowUpRight :size="19" aria-hidden="true" />
          </NuxtLink>
          <a
            class="site-button site-button--secondary"
            href="#contacts"
            @click="scrollToSection('contacts', $event)"
          >
            {{ t('home.hero.contactAction') }} <ArrowDown :size="17" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
    <HomeCareerLandscape class="home-hero__career" />
    <HomeCompanyMarquee class="home-hero__companies" />
  </section>
</template>

<style scoped>
.home-hero {
  --hero-gap: clamp(0.45rem, 1.3svh, 1rem);
  --identity-gap: clamp(1rem, 2.8vw, 3.25rem);

  position: relative;
  display: grid;
  grid-template:
    'intro' minmax(min-content, 1.5fr)
    'career' minmax(0, 1fr)
    'companies' auto / minmax(0, 1fr);
  height: calc(100svh - var(--header-height));
  padding-block: clamp(0.5rem, 2.5svh, 2.25rem) max(var(--hero-gap), env(safe-area-inset-bottom));
  background: var(--page-bg);
  isolation: isolate;
}

.home-hero__panel {
  position: relative;
  z-index: 1;
  grid-area: intro;
  align-self: center;
  padding-block-end: var(--hero-gap);
  pointer-events: none;
}

.home-hero__body {
  display: grid;
  grid-template:
    'portrait text' auto
    'actions actions' auto / auto minmax(0, 1fr);
  column-gap: var(--identity-gap);
  align-items: center;
  width: fit-content;
  max-width: 100%;
  margin-inline: auto;
}

.home-hero__text {
  grid-area: text;
}

.home-hero__portrait {
  display: block;
  grid-area: portrait;
  width: auto;
  height: clamp(9rem, 25svh, 17rem);
}

.home-hero__role,
.home-hero__name,
.home-hero__copy,
.home-hero__actions {
  pointer-events: auto;
}

.home-hero__role {
  margin: 0 0 clamp(0.5rem, 1.25svh, 0.875rem);
  font-size: clamp(0.875rem, 1.1vw, 1.05rem);
  font-weight: 570;
}

.home-hero__name {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.23em;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3.25rem, min(7.2vw, 12svh), 7.5rem);
  font-weight: 750;
  line-height: 0.96;
  letter-spacing: -0.068em;
}

.home-hero__word {
  white-space: nowrap;
}

.home-hero__letter {
  display: inline-block;
}

.home-hero__last-name {
  color: var(--accent);
}

.home-hero__copy {
  display: grid;
  gap: clamp(0.4rem, 1svh, 0.75rem);
  margin-block-start: clamp(0.375rem, 1svh, 0.75rem);
}

.home-hero__description,
.home-hero__detail {
  margin: 0;
}

.home-hero__description {
  font-size: clamp(1.25rem, 2.15vw, 2rem);
  font-weight: 520;
  line-height: 1.22;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.home-hero__detail {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.4;
  color: var(--muted);
}

.home-hero__duration {
  padding-inline: 0.25em;
  font-weight: 650;
  color: var(--accent);
  white-space: nowrap;
  background: var(--accent-soft);
  border-radius: 0.3em;
}

.home-hero__compact-experience {
  display: none;
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  grid-area: actions;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  justify-self: center;
  margin-block-start: clamp(0.875rem, 2.8svh, 2rem);
}

.home-hero__career {
  grid-area: career;
  align-self: end;
  height: 100%;
  min-height: 0;
}

.home-hero__companies {
  grid-area: companies;
}

@media (width > 60rem) and (height > 32rem) {
  .home-hero__career {
    /* Allow room for both rows of summit captions on short desktop screens. */
    min-height: clamp(10.5rem, 32svh, 12.5rem);
  }
}

@media (width > 60rem) and (32rem < height <= 43rem) {
  .home-hero {
    padding-block-start: var(--hero-gap);
  }

  .home-hero__actions {
    margin-block-start: var(--hero-gap);
  }
}

@media (max-width: 40rem), (max-width: 60rem) and (max-height: 32rem) {
  .home-hero__body {
    grid-template: 'portrait' auto 'text' auto 'actions' auto / minmax(0, 1fr);
    justify-items: center;
    text-align: center;
  }

  .home-hero__portrait {
    margin-block-end: clamp(0.35rem, 1svh, 0.65rem);
  }

  .home-hero__name {
    justify-content: center;
  }
}

@media (max-width: 40rem) {
  .home-hero__portrait {
    height: clamp(4.5rem, 13svh, 8.5rem);
  }

  .home-hero__role {
    margin-bottom: 0.4rem;
    font-size: 0.82rem;
  }

  .home-hero__name {
    font-size: clamp(1.85rem, 9.6vw, 3.25rem);
  }

  .home-hero__detail {
    font-size: 0.95rem;
  }
}

@media (40rem < width <= 60rem) and (orientation: portrait) {
  .home-hero__name {
    flex-direction: column;
  }
}

@media (max-height: 32rem) and (min-width: 35rem) {
  .home-hero {
    --intro-min-width: min(21.25rem, 60vw);
    --identity-gap: 0.5rem;

    grid-template:
      'intro career' minmax(0, 1fr)
      'companies companies' auto / minmax(var(--intro-min-width), 46%) minmax(0, 1fr);
    padding-block-start: var(--hero-gap);
  }

  .home-hero__panel {
    width: auto;
    padding-block-end: 0;
    margin-inline: var(--page-gutter) 0;
  }

  .home-hero__career {
    height: 80%;
  }

  .home-hero__portrait {
    height: clamp(2.25rem, 11svh, 4rem);
    margin-block-end: 0.25rem;
  }

  .home-hero__name {
    font-size: clamp(1.5rem, 4vw, 2.65rem);
  }

  .home-hero__role {
    margin: 0 0 0.2rem;
    font-size: 0.8rem;
  }

  .home-hero__description {
    font-size: 1.1rem;
  }

  .home-hero__actions {
    margin-block-start: var(--hero-gap);
  }

  .home-hero__detail {
    font-size: 0.8rem;
  }
}

@media (max-width: 40rem) and (max-height: 42rem), (min-width: 35rem) and (max-height: 32rem) {
  .home-hero {
    --hero-gap: 0.3rem;

    padding-block-start: var(--hero-gap);
  }

  .home-hero__compact-experience {
    display: inline;
    margin-inline-start: 0.4em;
    color: var(--accent);
    white-space: nowrap;
  }

  .home-hero__detail {
    display: none;
  }
}

@media (max-width: 35rem) and (max-height: 42rem) {
  .home-hero__portrait {
    height: clamp(3rem, 10.5svh, 4.5rem);
  }

  .home-hero__actions {
    margin-block-start: var(--hero-gap);
  }
}
</style>
