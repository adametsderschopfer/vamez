<script setup lang="ts">
import contactEnvelope from '@/assets/images/contact-envelope.webp'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeContactCard from './HomeContactCard.vue'
import HomeSocialLinks from './HomeSocialLinks.vue'

const { t } = useI18n()
</script>

<template>
  <section id="contacts" class="home-contact site-container" aria-labelledby="home-contact-title">
    <div v-scroll-reveal class="home-contact__panel" data-scroll-scene>
      <div class="home-contact__copy">
        <h2 id="home-contact-title" class="home-contact__title">{{ t('home.contact.title') }}</h2>
        <p class="home-contact__description">{{ t('home.contact.description') }}</p>
        <HomeContactCard />
      </div>
      <img
        class="home-contact__art"
        data-scroll-art
        :src="contactEnvelope"
        width="780"
        height="780"
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
    <HomeSocialLinks />
  </section>
</template>

<style scoped>
.home-contact {
  --contact-panel-padding: clamp(1.5rem, 5vw, 4.5rem);

  display: grid;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: var(--section-gap) var(--grid-gap);
}

.home-contact__panel {
  --selection-background: var(--hero-text);
  --selection-text: var(--hero-blue);

  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  align-items: center;
  min-height: clamp(22rem, 36vw, 29rem);
  overflow: hidden;
  color: var(--hero-text);
  background: var(--hero-blue);
  border-radius: var(--card-radius);
  isolation: isolate;
}

.home-contact__copy {
  z-index: 1;
  min-width: 0;
  padding: var(--contact-panel-padding) 0 var(--contact-panel-padding) var(--contact-panel-padding);
}

.home-contact__title {
  max-width: 12ch;
  margin: 0;
  font-size: clamp(3rem, 6.5vw, 6rem);
  font-weight: 750;
  line-height: 0.98;
  letter-spacing: -0.065em;
}

.home-contact__description {
  max-width: 34ch;
  margin: 1.25rem 0 clamp(1.5rem, 3vw, 2.25rem);
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  line-height: 1.45;
  white-space: pre-line;
}

.home-contact__art {
  justify-self: center;
  width: clamp(14rem, 32vw, 26rem);
  height: auto;
  pointer-events: none;
  transform: rotate(10deg) translateY(5%);
}

@media (max-width: 780px) {
  .home-contact__panel {
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  }
}

@media (max-width: 600px) {
  .home-contact__panel {
    --envelope-peek: clamp(10rem, 42vw, 12rem);

    grid-template-rows: auto var(--envelope-peek);
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }

  .home-contact__copy {
    padding: var(--contact-panel-padding);
  }

  .home-contact__art {
    place-self: start end;
    width: 30rem;
    transform: translate(16%, -4%) rotate(-10deg);
  }
}
</style>
