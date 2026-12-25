<script setup lang="ts">
import { ArrowUpRight, AtSign, Github, Instagram, Linkedin, Youtube } from 'lucide-vue-next'
import { vScrollReveal } from '@/directives/scrollReveal'

defineProps<{ compact?: boolean }>()

const { t } = useI18n()
const socials = [
  {
    name: 'LinkedIn',
    handle: 'adametsderschopfer',
    href: 'https://www.linkedin.com/in/adametsderschopfer/',
    icon: Linkedin,
    color: 'light-dark(#0a66c2, #69baff)'
  },
  {
    name: 'GitHub',
    handle: 'adametsderschopfer',
    href: 'https://github.com/adametsderschopfer',
    icon: Github,
    color: 'light-dark(#7645c9, #bc99ff)'
  },
  {
    name: 'YouTube',
    handle: '@vlad_adamets',
    href: 'https://www.youtube.com/@vlad_adamets',
    icon: Youtube,
    color: 'light-dark(#e51d30, #ff6874)'
  },
  {
    name: 'Instagram',
    handle: '@v_adamets',
    href: 'https://www.instagram.com/v_adamets/',
    icon: Instagram,
    color: 'light-dark(#d52b7a, #ff83be)'
  },
  {
    name: 'Threads',
    handle: '@v_adamets',
    href: 'https://www.threads.com/@v_adamets?igshid=NTc4MTIwNjQ2YQ==',
    icon: AtSign,
    color: 'light-dark(#00847c, #56d9c7)'
  }
] as const
</script>

<template>
  <nav v-if="compact" class="home-social-icons" :aria-label="t('home.contact.socialsLabel')">
    <a
      v-for="social in socials"
      :key="social.name"
      class="home-social-icons__link"
      :href="social.href"
      :style="{ '--social-color': social.color }"
      :title="`${social.name} · ${social.handle}`"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span class="home-social-icons__icon">
        <component :is="social.icon" :stroke-width="1.8" aria-hidden="true" />
      </span>
      {{ social.name }}
    </a>
  </nav>
  <section v-else class="home-socials" aria-labelledby="home-socials-title">
    <h2 id="home-socials-title" v-scroll-reveal class="site-section-title">
      {{ t('home.contact.socialsLabel') }}
    </h2>
    <ul class="home-socials__list">
      <li
        v-for="(social, index) in socials"
        :key="social.name"
        v-scroll-reveal
        class="home-socials__item"
        :style="{ '--wide-column': index }"
      >
        <a class="home-socials__link" :href="social.href" target="_blank" rel="noopener noreferrer">
          <component
            :is="social.icon"
            class="home-socials__icon"
            :style="{ color: social.color }"
            :stroke-width="1.6"
            aria-hidden="true"
          />
          <span class="home-socials__text">
            <span class="home-socials__name">{{ social.name }}</span>
            <span class="home-socials__handle">{{ social.handle }}</span>
          </span>
          <ArrowUpRight
            class="home-socials__arrow"
            :size="16"
            :stroke-width="1.8"
            aria-hidden="true"
          />
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.home-social-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 0.25rem;
  justify-content: space-between;
  container-type: inline-size;
}

.home-social-icons__link {
  display: grid;
  gap: clamp(0.375rem, 1.8cqi, 0.5rem);
  justify-items: center;
  font-size: clamp(0.6875rem, 3.4cqi, 0.9375rem);
  font-weight: 550;
  color: var(--muted);
  letter-spacing: -0.02em;
  text-decoration: none;
  transition: color var(--motion-fast) ease;
}

.home-social-icons__icon {
  display: grid;
  place-items: center;
  width: clamp(2.75rem, 14.5cqi, 3.625rem);
  aspect-ratio: 1;
  color: var(--social-color);
  background: var(--surface);
  border-radius: 50%;
  transition: background-color var(--motion-fast) ease;
}

.home-social-icons__icon svg {
  width: 50%;
  height: 50%;
}

.home-social-icons__link:is(:hover, :focus-visible) {
  color: var(--ink);
}

.home-social-icons__link:is(:hover, :focus-visible) .home-social-icons__icon {
  background: color-mix(in srgb, currentcolor 10%, var(--surface));
}

.home-socials {
  display: grid;
  gap: 1rem;
  min-width: 0;
}

.home-socials__list {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.5rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.home-socials__link {
  position: relative;
  display: grid;
  gap: 1.125rem;
  align-content: space-between;
  height: 100%;
  padding: clamp(1rem, 1.8vw, 1.5rem);
  color: var(--ink);
  text-decoration: none;
  background: var(--surface-soft);
  border-radius: calc(var(--card-radius) * 0.65);
  transition: background-color var(--motion-fast) ease;
}

.home-socials__icon {
  width: 1.5rem;
  height: 1.5rem;
}

.home-socials__text {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
}

.home-socials__name {
  font-size: 1rem;
  font-weight: 650;
}

.home-socials__handle {
  font-size: 0.75rem;
  line-height: 1.4;
  color: var(--muted);
  overflow-wrap: anywhere;
}

.home-socials__arrow {
  position: absolute;
  inset-block-start: 1rem;
  inset-inline-end: 1rem;
  color: var(--muted);
}

@media (hover: hover) {
  .home-socials__link:hover {
    color: var(--accent);
    background: var(--accent-soft);
  }
}

@media (max-width: 900px) {
  .home-socials__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home-socials__link {
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 0.875rem;
    align-items: center;
    padding: 0.875rem 1rem;
  }

  .home-socials__arrow {
    position: static;
  }
}

@media (width > 900px) {
  .home-socials__item {
    --reveal-step: var(--wide-column);
  }
}

@media (520px < width <= 900px) {
  .home-socials__item:nth-child(even) {
    --reveal-step: 1;
  }
}

@media (max-width: 520px) {
  .home-socials__list {
    grid-template-columns: 1fr;
  }
}
</style>
