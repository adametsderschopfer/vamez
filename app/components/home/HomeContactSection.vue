<script setup lang="ts">
import contactEnvelope from '@/assets/images/contact-envelope.webp'
import { vScrollReveal } from '@/directives/scrollReveal'
import HomeContactCard from './HomeContactCard.vue'
import HomeSocialLinks from './HomeSocialLinks.vue'

const { t } = useI18n()
</script>

<template>
  <div id="contacts" class="home-contact site-container">
    <section
      v-scroll-reveal
      class="home-contact__panel"
      aria-labelledby="home-contact-title"
      data-scroll-scene
    >
      <div class="home-contact__copy">
        <h2 id="home-contact-title" class="home-contact__title site-section-title">
          {{ t('home.contact.title') }}
        </h2>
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
    </section>
    <HomeSocialLinks />
  </div>
</template>

<style scoped>
.home-contact {
  --contact-panel-padding: clamp(1.5rem, 5vw, 4.5rem);

  display: grid;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  margin-block: var(--section-gap) var(--grid-gap);
}

.home-contact__panel {
  --envelope-width: clamp(15rem, 35vw, 29rem);
  --selection-background: var(--hero-text);
  --selection-text: var(--hero-blue);

  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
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
  grid-area: 1 / 1;
  min-width: 0;
  padding: var(--contact-panel-padding);
  padding-inline-end: min(40%, var(--envelope-width));
}

.home-contact__description {
  margin: 0.75rem 0 clamp(1.5rem, 3vw, 2.25rem);
  font-size: clamp(1rem, 1.2vw, 1.125rem);
  line-height: 1.45;
}

.home-contact__art {
  grid-area: 1 / 1;
  place-self: center end;
  width: var(--envelope-width);
  height: auto;
  pointer-events: none;
  transform: translate(8%, 9%) rotate(-12deg) scale(1.14);
}

@media (max-width: 600px) {
  .home-contact__panel {
    --envelope-width: clamp(27rem, 125vw, 32rem);
    --envelope-peek: clamp(10rem, 45vw, 15rem);

    grid-template-rows: auto var(--envelope-peek);
    min-height: 0;
  }

  .home-contact__copy {
    padding: var(--contact-panel-padding);
  }

  .home-contact__title {
    font-size: min(var(--section-title-size), 8.25vw);
  }

  .home-contact__art {
    grid-row: 2;
    place-self: start end;
    transform: translate(12%, -9%) rotate(-16deg);
  }
}
</style>
