<script setup lang="ts">
import { ArrowUpRight, BookOpen, Compass, LockKeyhole, Palette } from 'lucide-vue-next'
import portrait from '@/assets/images/vladislav-about.webp'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeSocialLinks from './HomeSocialLinks.vue'

const { t } = useI18n()
const upcoming = [
  { label: 'home.summary.travel', icon: Compass },
  { label: 'home.summary.hobbies', icon: Palette }
] as const
</script>

<template>
  <section
    id="about"
    v-scroll-reveal
    class="home-about site-container"
    aria-labelledby="home-about-title"
  >
    <div class="home-about__heading">
      <img
        class="home-about__portrait"
        :src="portrait"
        width="480"
        height="540"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <h2 id="home-about-title" class="site-section-title">{{ t('home.summary.title') }}</h2>
      <HomeSocialLinks class="home-about__socials" compact />
    </div>
    <ul class="home-about__sections">
      <li>
        <NuxtLink class="home-about__item home-about__link" to="/books">
          <BookOpen :size="22" aria-hidden="true" />
          {{ t('books.title') }}
          <ArrowUpRight :size="22" aria-hidden="true" />
        </NuxtLink>
      </li>
      <li v-for="item in upcoming" :key="item.label">
        <span class="home-about__item" aria-disabled="true" role="link">
          <component :is="item.icon" :size="22" aria-hidden="true" />
          {{ t(item.label) }}
          <LockKeyhole :size="17" aria-hidden="true" />
        </span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.home-about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--grid-gap);
  align-items: center;
  padding: clamp(1.25rem, 2vw, 2rem) clamp(1.25rem, 4vw, 4.5rem);
  margin-bottom: var(--section-gap);
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

.home-about__heading {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.875rem var(--grid-gap);
  align-items: center;
}

.home-about__portrait {
  display: block;
  grid-row: span 2;
  width: clamp(6.5rem, 11vw, 10rem);
  height: auto;
}

.home-about__sections {
  padding: 0;
  margin: 0;
  list-style: none;
}

.home-about__sections li + li {
  border-top: 1px solid var(--line);
}

.home-about__item {
  display: grid;
  grid-template-columns: 1.5rem 1fr 1.5rem;
  gap: 0.75rem;
  place-items: center start;
  min-height: clamp(3.25rem, 4.5vw, 4rem);
  padding-block: 0.625rem;
  font-size: clamp(1.0625rem, 1.5vw, 1.5rem);
  font-weight: 580;
  color: var(--muted);
  letter-spacing: -0.025em;
}

.home-about__item svg {
  justify-self: center;
}

.home-about__link {
  font-weight: 650;
  color: var(--accent);
  text-decoration: none;
}

.home-about__link:hover {
  text-decoration: underline;
}

@media (width > 60rem) {
  .home-about__heading h2 {
    align-self: end;
  }

  .home-about__socials {
    align-self: start;
  }
}

@media (max-width: 60rem) {
  .home-about__portrait {
    grid-row: auto;
  }

  .home-about__socials {
    grid-column: 1 / -1;
  }
}

@media (max-width: 46rem) {
  .home-about {
    grid-template-columns: minmax(0, 1fr);
    padding-block-end: 0.5rem;
  }

  .home-about__portrait {
    width: clamp(4.5rem, 20vw, 6rem);
  }
}
</style>
