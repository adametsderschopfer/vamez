<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'
import { siteNavigation } from '@/data/siteNavigation'

const { t } = useI18n()
const { scrollToSection } = useSectionScroll()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="home-footer site-container">
    <div class="home-footer__main">
      <span class="home-footer__wordmark" aria-label="Vamez">
        vamez<span class="home-footer__dot">.</span>
      </span>
      <a class="home-footer__top" href="#top" @click="scrollToSection('top', $event)">
        {{ t('home.footer.backToTop') }}
        <ArrowUp :size="18" :stroke-width="2" aria-hidden="true" />
      </a>
    </div>
    <nav class="home-footer__nav" :aria-label="t('home.navigation')">
      <NuxtLink
        v-for="link in siteNavigation"
        :key="link.to"
        class="home-footer__link"
        :to="link.to"
      >
        {{ t(link.label) }}
      </NuxtLink>
    </nav>
    <div class="home-footer__meta">
      <span>© {{ year }} · {{ t('footer.rightsReserved') }}</span>
      <div class="home-footer__links">
        <NuxtLink class="home-footer__link" to="/sitemap">
          {{ t('sitemap.title') }}
        </NuxtLink>
        <NuxtLink class="home-footer__link" to="/legal">
          {{ t('home.legal.title') }}
        </NuxtLink>
        <NuxtLink class="home-footer__link" to="/privacy">
          {{ t('privacy.title') }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.home-footer {
  /* Moving the last block down would extend the page during its reveal. */
  --reveal-lift: 0;

  display: grid;
  gap: clamp(0.75rem, 2vw, 1.75rem);
  padding-block: clamp(1.5rem, 3vw, 2.5rem);
  color: var(--ink);
  border-top: 1px solid var(--line);
}

.home-footer__main,
.home-footer__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.home-footer__main {
  gap: 1rem;
}

.home-footer__wordmark {
  font-size: clamp(3.75rem, 10vw, 8.5rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.08em;
}

.home-footer__dot {
  color: var(--accent);
}

.home-footer__top {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.7rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--ink);
  text-decoration: none;
  background: var(--surface-soft);
  border-radius: 100vmax;
}

.home-footer__meta {
  gap: 0.3rem 1.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--muted);
}

.home-footer__nav,
.home-footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
}

.home-footer__nav {
  font-weight: 600;
}

.home-footer__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  color: inherit;
  text-decoration: none;
}

@media (hover: hover) {
  .home-footer__top:hover {
    color: var(--accent);
    background: var(--accent-soft);
  }

  .home-footer__link:hover {
    color: var(--accent);
    text-decoration: underline;
  }
}
</style>
