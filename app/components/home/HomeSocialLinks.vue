<script setup lang="ts">
import { ArrowUpRight, AtSign, Github, Instagram, Linkedin, Youtube } from 'lucide-vue-next'
import { vScrollReveal } from '@/directives/scrollReveal'

const { t } = useI18n()
const socials = [
  {
    name: 'LinkedIn',
    handle: 'adametsderschopfer',
    href: 'https://www.linkedin.com/in/adametsderschopfer/',
    icon: Linkedin
  },
  {
    name: 'GitHub',
    handle: 'adametsderschopfer',
    href: 'https://github.com/adametsderschopfer',
    icon: Github
  },
  {
    name: 'YouTube',
    handle: '@vlad_adamets',
    href: 'https://www.youtube.com/@vlad_adamets',
    icon: Youtube
  },
  {
    name: 'Instagram',
    handle: '@v_adamets',
    href: 'https://www.instagram.com/v_adamets/',
    icon: Instagram
  },
  {
    name: 'Threads',
    handle: '@v_adamets',
    href: 'https://www.threads.com/@v_adamets?igshid=NTc4MTIwNjQ2YQ==',
    icon: AtSign
  }
] as const
</script>

<template>
  <div class="home-socials">
    <h3 id="home-socials-title" v-scroll-reveal class="home-socials__title">
      {{ t('home.contact.socialsLabel') }}
    </h3>
    <ul class="home-socials__list" aria-labelledby="home-socials-title">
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
  </div>
</template>

<style scoped>
.home-socials {
  display: grid;
  gap: 1rem;
  min-width: 0;
}

.home-socials__title {
  margin: 0;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.045em;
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
