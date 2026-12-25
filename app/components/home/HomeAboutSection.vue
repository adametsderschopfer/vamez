<script setup lang="ts">
import AboutLinks from './AboutLinks.vue'
import portrait from '@/assets/images/vladislav-about.webp'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeSocialLinks from './HomeSocialLinks.vue'

const { t } = useI18n()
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
    <AboutLinks />
  </section>
</template>

<style scoped>
.home-about {
  --inset: clamp(1.25rem, 4vw, 4.5rem);

  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: var(--grid-gap) var(--inset);
  align-items: center;
  padding: clamp(1.25rem, 2vw, 2rem) var(--inset);
  margin-block: var(--section-gap);
  background: var(--surface-soft);
  border-radius: var(--card-radius);
}

.home-about__heading {
  --section-title-size: clamp(2.25rem, 4.6vw, 4.875rem);

  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(0.875rem, 1.25vw, 1.25rem) var(--grid-gap);
  align-items: center;
}

.home-about__portrait {
  display: block;
  grid-row: span 2;
  width: clamp(6.5rem, 13vw, 13.5rem);
  height: auto;
}

@media (width > 68rem) {
  .home-about__heading h2 {
    align-self: end;
  }

  .home-about__socials {
    align-self: start;
    max-width: 27rem;
  }
}

@media (max-width: 68rem) {
  .home-about {
    grid-template-columns: 1fr 1fr;
  }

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

  .home-about__heading {
    --section-title-size: clamp(2rem, 9.25vw, 3.25rem);
  }

  .home-about__portrait {
    width: clamp(5rem, 24.5vw, 8rem);
  }
}
</style>
