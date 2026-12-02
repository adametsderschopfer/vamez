<script setup lang="ts">
import { Menu, X } from 'lucide-vue-next'
import SiteControls from './SiteControls.vue'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const assetBase = useRuntimeConfig().app.baseURL
const menuOpen = shallowRef(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const navigation = useTemplateRef<HTMLElement>('navigation')
const isHome = computed(() => route.path === localePath('/'))
const links = computed(() => [
  { label: t('home.personalProjects.navigation'), to: localePath('/') + '#personal-projects' },
  { label: t('home.cases.navigation'), to: localePath('/projects') },
  { label: t('home.contacts.title'), to: localePath('/') + '#contacts' }
])

async function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) {
    await nextTick()
    navigation.value?.querySelector('a')?.focus()
  }
}

function closeMenuOnEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus()
}

function closeMenuOnBlur(event: FocusEvent) {
  const header = event.currentTarget as HTMLElement
  if (!header.contains(event.relatedTarget as Node | null)) menuOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)
</script>

<template>
  <header class="home-header" @keydown="closeMenuOnEscape" @focusout="closeMenuOnBlur">
    <div class="home-header__inner site-container">
      <NuxtLink
        class="home-header__brand"
        :to="isHome ? localePath('/') + '#top' : localePath('/')"
        :aria-label="`Vamez — ${t('nav.home')}`"
      >
        <img :src="assetBase + 'favicon.svg'" width="34" height="34" alt="" />
        <span>vamez<span class="home-header__dot">.</span></span>
      </NuxtLink>
      <nav
        id="site-navigation"
        ref="navigation"
        class="home-header__nav"
        :class="{ 'home-header__nav--open': menuOpen }"
        :aria-label="t('home.navigation')"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          class="home-header__link"
          :to="link.to"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <SiteControls />
      <button
        ref="menuButton"
        class="home-header__toggle"
        type="button"
        aria-controls="site-navigation"
        :aria-expanded="menuOpen"
        :aria-label="t(menuOpen ? 'controls.closeMenu' : 'controls.openMenu')"
        @click="toggleMenu"
      >
        <component :is="menuOpen ? X : Menu" :size="20" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.home-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--page-bg);
}

.home-header__inner {
  position: relative;
  display: flex;
  gap: clamp(0.5rem, 2vw, 1.5rem);
  align-items: center;
  min-height: var(--header-height);
}

.home-header__brand {
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
  margin-right: auto;
  font-size: 1.75rem;
  font-weight: 770;
  line-height: 1;
  color: var(--ink);
  letter-spacing: -0.07em;
  text-decoration: none;
}

.home-header__brand img {
  border-radius: 0.65rem;
}

.home-header__dot {
  color: var(--accent);
}

.home-header__nav {
  display: flex;
  gap: clamp(0.75rem, 2vw, 1.625rem);
  align-items: center;
}

.home-header__link {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: 0.9375rem;
  font-weight: 550;
  color: var(--ink);
  text-decoration: none;
}

.home-header__link:hover,
.home-header__link:focus-visible {
  color: var(--accent);
}

.home-header__toggle {
  display: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface-soft);
  border: 0;
  border-radius: var(--control-radius);
}

@media (max-width: 680px) {
  .home-header__toggle {
    display: grid;
  }

  .home-header__nav {
    position: absolute;
    inset: 100% 0 auto;
    display: none;
    gap: 0;
    align-items: stretch;
    padding: 0.5rem;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--control-radius);
    box-shadow: 0 0.875rem 2rem rgb(15 32 60 / 12%);
  }

  .home-header__nav--open {
    display: grid;
  }

  .home-header__link {
    padding-inline: 1rem;
  }
}
</style>
