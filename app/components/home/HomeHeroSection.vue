<script setup lang="ts">
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next'
import HomeHeroArtwork from './HomeHeroArtwork.vue'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { scrollToSection } = useSectionScroll()
const hero = useTemplateRef<HTMLElement>('hero')
const name = useTemplateRef<HTMLElement>('name')
useNameCopy(name)
const { entering } = useHeroEntrance(hero)
useFloatingMotion(hero, {
  selector: '.home-hero__letter',
  driftDistance: 2,
  rotationRange: 3.5,
  deformation: 0.025
})
useHeroPointerMotion(hero)
const careerStartYear = 2020
const currentYear = useState('career-current-year', () => new Date().getFullYear())
const experienceDuration = computed(() =>
  new Intl.NumberFormat(locale.value, { style: 'unit', unit: 'year', unitDisplay: 'long' }).format(
    currentYear.value - careerStartYear
  )
)

onMounted(() => {
  currentYear.value = new Date().getFullYear()
})
</script>

<template>
  <section ref="hero" class="home-hero site-container" aria-labelledby="home-hero-title">
    <div class="home-hero__panel">
      <div class="home-hero__body" :inert="entering">
        <p class="home-hero__role" data-hero-enter>{{ t('home.hero.role') }}</p>
        <h1
          id="home-hero-title"
          ref="name"
          class="home-hero__name"
          :aria-label="`${t('home.intro.firstName')} ${t('home.intro.lastName')}`"
        >
          <span class="home-hero__first-name" data-hero-enter data-name-part="first"
            ><span
              v-for="(letter, index) in Array.from(t('home.intro.firstName'))"
              :key="index"
              class="home-hero__letter"
              data-hero-react="letter"
              aria-hidden="true"
              >{{ letter }}</span
            ></span
          >
          <span class="home-hero__last-name" data-hero-enter data-name-part="last"
            ><span
              v-for="(letter, index) in Array.from(t('home.intro.lastName'))"
              :key="index"
              class="home-hero__letter"
              data-hero-react="letter"
              aria-hidden="true"
              >{{ letter }}</span
            ></span
          >
        </h1>
        <div class="home-hero__copy" data-hero-enter>
          <p class="home-hero__description">{{ t('home.hero.description') }}</p>
          <i18n-t keypath="home.hero.experience" tag="p" class="home-hero__detail" scope="global">
            <template #duration>{{ experienceDuration }}</template>
          </i18n-t>
        </div>
        <div class="home-hero__actions" data-hero-enter>
          <NuxtLink
            class="home-hero__button home-hero__button--primary"
            :to="localePath('/projects')"
          >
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
      <HomeHeroArtwork />
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  --hero-padding: clamp(1.5rem, 4.4vw, 4rem);
  --hero-enter-delay: 0ms;
}

.home-hero__panel {
  --selection-background: var(--hero-text);
  --selection-text: var(--hero-blue);

  position: relative;
  display: grid;
  grid-template-columns: 1.06fr 1fr;
  align-items: center;
  min-height: clamp(29rem, 40vw, 35rem);
  overflow: hidden;
  color: var(--hero-text);
  background: var(--hero-blue);
  border-radius: var(--card-radius);
  isolation: isolate;
}

.home-hero__body {
  position: relative;
  z-index: 1;
  min-width: 0;
  padding: var(--hero-padding) 0 var(--hero-padding) var(--hero-padding);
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
  background: var(--hero-action);
  border-radius: 50%;
}

.home-hero__name {
  display: grid;
  justify-items: start;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3.25rem, 6.6vw, 6.125rem);
  font-weight: 750;
  line-height: 0.95;
  letter-spacing: -0.068em;
}

.home-hero__first-name,
.home-hero__last-name,
.home-hero__letter {
  display: inline-block;
}

.home-hero__first-name {
  --hero-enter-delay: 40ms;
}

.home-hero__last-name {
  --hero-enter-delay: 80ms;
}

.home-hero__copy {
  --hero-enter-delay: 120ms;

  display: grid;
  gap: 0.55rem;
  max-width: 36rem;
  margin-top: clamp(1.25rem, 2vw, 1.875rem);
}

.home-hero__description {
  max-width: 26ch;
  margin: 0;
  font-size: clamp(1.15rem, 1.75vw, 1.55rem);
  font-weight: 520;
  line-height: 1.23;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.home-hero__detail {
  max-width: 36ch;
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.45;
  color: var(--hero-secondary);
}

.home-hero__actions {
  --hero-enter-delay: 160ms;

  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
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
  transition: background-color var(--motion-fast);
}

.home-hero__button--primary {
  --selection-background: var(--hero-action-ink);
  --selection-text: var(--hero-text);

  color: var(--hero-action-ink);
  background: var(--hero-action);
}

.home-hero__button--secondary {
  color: var(--hero-text);
  background: rgb(0 17 79 / 27%);
}

.home-hero__button--primary:hover {
  background: #ffc49a;
}

.home-hero__button--secondary:hover {
  background: rgb(0 17 79 / 48%);
}

.home-hero__button:focus-visible {
  outline-color: var(--hero-text);
}

@media (prefers-reduced-motion: no-preference) {
  [data-hero-enter] {
    animation: hero-appear 500ms var(--ease-out) var(--hero-enter-delay) backwards;
  }
}

@keyframes hero-appear {
  from {
    opacity: 0;
    transform: translateY(0.75rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 740px) {
  .home-hero__panel {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-hero__body {
    padding: var(--hero-padding) var(--hero-padding) 0;
  }

  .home-hero__name {
    font-size: clamp(2.75rem, 10.8vw, 4.6rem);
  }

  .home-hero__actions {
    display: grid;
    grid-template-columns: minmax(0, 0.87fr) minmax(0, 1.13fr);
    align-items: stretch;
    max-width: 21rem;
  }

  .home-hero__button {
    gap: 0.35rem;
    min-height: 2.75rem;
    padding-inline: 0.6rem;
    font-size: 0.875rem;
    text-align: center;
  }

  .home-hero__button svg {
    flex: none;
  }
}
</style>
