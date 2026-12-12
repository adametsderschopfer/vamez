<script setup lang="ts">
import { siteNavigation } from '@/data/siteNavigation'
import HeaderAboutMenu from './HeaderAboutMenu.vue'
import SiteControls from './SiteControls.vue'

const { t } = useI18n()
const route = useRoute()
const assetBase = useRuntimeConfig().app.baseURL
const menuOpen = shallowRef(false)
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')
const navigation = useTemplateRef<HTMLElement>('navigation')
const isHome = computed(() => route.path === '/')

async function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) {
    await nextTick()
    navigation.value?.querySelector('a')?.focus({ preventScroll: true })
  }
}

function dismissMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuButton.value?.focus({ preventScroll: true })
}

function closeMenuOnBlur(event: FocusEvent) {
  const header = event.currentTarget as HTMLElement
  if (event.relatedTarget && !header.contains(event.relatedTarget as Node)) menuOpen.value = false
}

onMounted(() => {
  const mobile = window.matchMedia('(max-width: 680px)')
  function resetMenu() {
    menuOpen.value = false
  }
  mobile.addEventListener('change', resetMenu)
  onScopeDispose(() => mobile.removeEventListener('change', resetMenu))
})

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)
</script>

<template>
  <header
    class="home-header"
    :class="{ 'home-header--open': menuOpen }"
    @keydown.esc="dismissMenu"
    @focusout="closeMenuOnBlur"
  >
    <div
      class="home-header__backdrop"
      aria-hidden="true"
      @pointerdown.prevent
      @click="dismissMenu"
    />
    <div class="home-header__inner site-container">
      <NuxtLink
        class="home-header__brand"
        :to="isHome ? '/#top' : '/'"
        :aria-label="`Vamez — ${t('nav.home')}`"
        @click="menuOpen = false"
      >
        <img :src="assetBase + 'favicon.svg'" width="34" height="34" alt="" />
        <span>vamez<span class="home-header__dot">.</span></span>
      </NuxtLink>
      <nav
        id="site-navigation"
        ref="navigation"
        class="home-header__nav"
        :aria-label="t('home.navigation')"
      >
        <NuxtLink
          v-for="link in siteNavigation"
          :key="link.to"
          class="home-header__link"
          :to="link.to"
          @click="menuOpen = false"
        >
          {{ t(link.label) }}
        </NuxtLink>
        <HeaderAboutMenu @navigate="menuOpen = false" />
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
        <span v-for="line in 3" :key="line" class="home-header__bar" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>

<style>
@media (max-width: 680px) {
  html:has(.home-header--open) {
    overflow: hidden;
    overscroll-behavior: none;
  }
}
</style>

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

.home-header__backdrop {
  display: none;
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

  .home-header__bar {
    grid-area: 1 / 1;
    width: 1.125rem;
    height: 2px;
    background: currentcolor;
    border-radius: 1px;
    transition:
      transform var(--motion-state) var(--ease-out),
      opacity var(--motion-fast);
  }

  .home-header__bar:first-child {
    transform: translateY(-0.3125rem);
  }

  .home-header__bar:last-child {
    transform: translateY(0.3125rem);
  }

  .home-header--open .home-header__bar:first-child {
    transform: rotate(45deg);
  }

  .home-header--open .home-header__bar:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
  }

  .home-header--open .home-header__bar:last-child {
    transform: rotate(-45deg);
  }

  .home-header__backdrop,
  .home-header__nav {
    position: absolute;
    inset: 100% 0 auto;
    visibility: hidden;
    pointer-events: none;
    opacity: 0;
    transition:
      opacity var(--motion-fast) ease,
      transform var(--motion-state) var(--ease-out),
      visibility 0s var(--motion-state);
  }

  .home-header__backdrop {
    display: block;
    height: calc(100dvh - 100%);
    touch-action: none;
    background: rgb(5 14 33 / 48%);
  }

  .home-header__nav {
    display: grid;
    gap: 0;
    align-items: stretch;
    max-height: calc(100dvh - var(--header-height) - 1rem);
    padding: 0.5rem;
    margin-top: 0.5rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--control-radius);
    box-shadow: 0 0.875rem 2rem rgb(15 32 60 / 12%);
    transform: translateY(-0.5rem) scale(0.97);
    transform-origin: top center;
  }

  .home-header--open .home-header__backdrop,
  .home-header--open .home-header__nav {
    visibility: visible;
    pointer-events: auto;
    opacity: 1;
    transform: none;
    transition-delay: 0s;
  }

  .home-header__link {
    padding-inline: 1rem;
  }
}
</style>
