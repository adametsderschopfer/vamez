<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import HomeHeroPrimitives from './HomeHeroPrimitives.vue'

const { t, locale } = useI18n()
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
  <section ref="hero" class="home-hero" aria-labelledby="home-hero-title">
    <div class="home-hero__body" :inert="entering">
      <div class="home-hero__identity">
        <div class="home-hero__signature">
          <HomeHeroPrimitives />
          <p class="home-hero__role" data-hero-enter data-hero-react="detail">
            {{ t('home.hero.role') }}
          </p>
        </div>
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
      </div>
      <div class="home-hero__summary">
        <div class="home-hero__copy" data-hero-enter data-hero-react="detail">
          <p class="home-hero__description">{{ t('home.hero.description') }}</p>
          <i18n-t keypath="home.hero.experience" tag="p" class="home-hero__detail" scope="global">
            <template #duration>
              <strong class="home-hero__experience">{{ experienceDuration }}</strong>
            </template>
          </i18n-t>
        </div>
        <div class="home-hero__action" data-hero-enter data-hero-react="detail">
          <a
            class="home-hero__contact"
            href="#contacts"
            @click="scrollToSection('contacts', $event)"
          >
            {{ t('home.hero.contactAction') }}
            <ArrowDown
              class="home-hero__contact-arrow"
              :size="18"
              :stroke-width="1.8"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  --hero-row-gap: clamp(1rem, 1.5vw, 1.5rem);

  padding-block: clamp(1.5rem, 3vw, 3rem);
}

.home-hero__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  gap: var(--hero-row-gap) var(--grid-gap);
  align-items: end;
}

.home-hero__identity,
.home-hero__summary {
  display: grid;
  gap: var(--hero-row-gap);
  justify-items: start;
}

.home-hero__signature {
  display: flex;
  gap: 0.875rem;
  align-items: center;
}

.home-hero__name {
  display: grid;
  justify-items: start;
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3rem, 5.75vw, 5.75rem);
  font-weight: 700;
  line-height: 0.97;
  letter-spacing: -0.04em;
}

.home-hero__first-name,
.home-hero__last-name {
  display: inline-block;
}

.home-hero__letter {
  display: inline-block;
}

.home-hero__first-name {
  --hero-enter-delay: var(--motion-stagger);
}

.home-hero__last-name {
  --hero-enter-delay: calc(var(--motion-stagger) * 2);
}

.home-hero__action {
  --hero-enter-delay: calc(var(--motion-stagger) * 8);
}

.home-hero__role {
  --hero-enter-delay: 0ms;

  margin: 0;
  font-size: var(--font-size-label);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.home-hero__copy {
  --hero-enter-delay: calc(var(--motion-stagger) * 6);

  display: grid;
  gap: clamp(0.75rem, 1vw, 1rem);
}

.home-hero__description {
  max-width: 31ch;
  margin: 0;
  font-size: clamp(1.25rem, 1.85vw, 1.75rem);
  font-weight: 550;
  line-height: 1.22;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.home-hero__detail {
  max-width: 44ch;
  margin: 0;
  font-size: var(--font-size-label);
  line-height: 1.5;
  color: var(--ink-muted);
  text-wrap: pretty;
}

.home-hero__experience {
  font-weight: 600;
  color: var(--card-accent);
  white-space: nowrap;
}

.home-hero__contact {
  display: inline-flex;
  gap: 0.6rem;
  align-items: center;
  min-height: 2.75rem;
  padding-inline: 0.875rem;
  font-size: var(--font-size-label);
  font-weight: var(--font-weight-label);
  color: var(--card-accent);
  text-decoration: none;
  border: 1px solid var(--line);
  border-radius: 0.375rem;
}

.home-hero__contact-arrow {
  flex: none;
  transition: transform var(--motion-fast) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .home-hero__contact:hover {
    color: var(--ink);
    border-color: currentcolor;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .home-hero__contact:hover .home-hero__contact-arrow {
    transform: translateY(0.25rem);
  }
}

@media (prefers-reduced-motion: no-preference) {
  [data-hero-enter] {
    animation: hero-appear var(--motion-entrance) var(--ease-out) var(--hero-enter-delay) backwards;
  }

  .home-hero__contact:active {
    transform: scale(0.97);
  }
}

@keyframes hero-appear {
  from {
    opacity: 0;
    transform: translateY(1.25rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 700px) {
  .home-hero__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .home-hero__name {
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.22em;
    font-size: clamp(2rem, 8.65vw, 3.5rem);
  }
}
</style>
