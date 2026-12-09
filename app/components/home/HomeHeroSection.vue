<script setup lang="ts">
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next'
import portrait from '@/assets/images/vladislav-illustration.webp'
import HomeCareerLandscape from './HomeCareerLandscape.vue'
import HomeCompanyMarquee from './HomeCompanyMarquee.vue'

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
      <div class="home-hero__body">
        <img
          class="home-hero__portrait"
          :src="portrait"
          width="840"
          height="945"
          alt="Рисованный портрет Владислава Адамца"
          fetchpriority="high"
        />
        <p class="home-hero__role">
          {{ t('home.hero.role') }}
          <a
            class="home-hero__compact-experience"
            href="#career"
            :aria-label="t('home.hero.careerLink', { duration: experienceDuration })"
            @click="scrollToSection('career', $event)"
            >{{ t('home.hero.experienceShort', { duration: experienceDuration }) }}</a
          >
        </p>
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
  --panorama-rise: clamp(0rem, 9svh, 6.5rem);

  position: relative;
  display: grid;
  grid-template:
    'intro' auto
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
  padding-block-end: var(--hero-gap);
  pointer-events: none;
}

.home-hero__body {
  display: grid;
  grid-template:
    'portrait role' auto
    'portrait name' auto
    'portrait copy' auto
    'portrait actions' auto / auto minmax(0, 1fr);
  column-gap: clamp(1rem, 2.8vw, 3.25rem);
  place-items: center start;
  width: 100%;
  max-width: 100%;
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
  grid-area: role;
  align-self: end;
  margin: 0 0 clamp(0.5rem, 1.25svh, 0.875rem);
  font-size: var(--font-size-meta);
  font-weight: 570;
}

.home-hero__name {
  display: flex;
  flex-wrap: wrap;
  grid-area: name;
  column-gap: 0.23em;
  align-self: start;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3rem, min(6.2vw, 10svh), 6.6rem);
  font-weight: 750;
  line-height: 0.96;
  letter-spacing: -0.068em;
}

.home-hero__last-name {
  color: var(--accent);
}

.home-hero__copy {
  display: grid;
  grid-area: copy;
  gap: clamp(0.4rem, 1svh, 0.75rem);
  margin-block-start: clamp(0.75rem, 2.4svh, 1.75rem);
}

.home-hero__description,
.home-hero__detail {
  margin: 0;
}

.home-hero__description {
  font-size: clamp(1.05rem, 1.65vw, 1.5rem);
  font-weight: 520;
  line-height: 1.22;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.home-hero__detail {
  font-size: 0.95rem;
  line-height: 1.4;
  color: var(--muted);
}

.home-hero__experience-link {
  padding-inline: 0.25em;
  font-weight: 650;
  color: var(--accent);
  white-space: nowrap;
  text-underline-offset: 0.14em;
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
  margin-block-start: clamp(0.875rem, 2.8svh, 2rem);
}

.home-hero__career {
  grid-area: career;
  align-self: end;
  height: calc(100% + var(--panorama-rise));
  min-height: 0;
}

.home-hero__companies {
  grid-area: companies;
}

@media (max-width: 75rem) {
  .home-hero {
    --panorama-rise: 0rem;
  }
}

@media (max-width: 40rem) {
  .home-hero__body {
    grid-template-areas: 'portrait role' 'portrait name' 'copy copy' 'actions actions';
    column-gap: 0.75rem;
  }

  .home-hero__portrait {
    height: clamp(5.6rem, 14svh, 9rem);
  }

  .home-hero__role {
    margin-bottom: 0.4rem;
    font-size: 0.75rem;
  }

  .home-hero__name {
    font-size: clamp(1.7rem, 8.4vw, 2.9rem);
  }

  .home-hero__detail {
    font-size: 0.82rem;
  }
}

@media (max-height: 32rem) and (min-width: 35rem) {
  .home-hero {
    --panorama-rise: 0rem;
    --intro-min-width: min(21.25rem, 60vw);

    grid-template:
      'intro career' minmax(0, 1fr)
      'companies companies' auto / minmax(var(--intro-min-width), 4fr) minmax(0, 6fr);
    padding-block-start: var(--hero-gap);
  }

  .home-hero__panel {
    align-self: center;
    width: auto;
    padding-block-end: 0;
    margin-inline: var(--page-gutter) 0;
  }

  .home-hero__body {
    grid-template-areas: 'portrait role' 'portrait name' 'copy copy' 'actions actions';
    column-gap: 0.5rem;
  }

  .home-hero__portrait {
    height: clamp(4.4rem, 22svh, 5.6rem);
  }

  .home-hero__name {
    font-size: clamp(1.4rem, 3.6vw, 2.4rem);
  }

  .home-hero__role {
    margin: 0 0 0.3rem;
    font-size: 0.72rem;
  }

  .home-hero__description {
    font-size: 1rem;
  }

  .home-hero__copy,
  .home-hero__actions {
    margin-block-start: clamp(0.4rem, 2svh, 0.65rem);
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
    display: block;
    width: fit-content;
    margin-top: 0.12rem;
    color: var(--accent);
  }

  .home-hero__detail {
    display: none;
  }
}
</style>
