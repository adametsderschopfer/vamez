<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import AboutLinks from './AboutLinks.vue'

const emit = defineEmits<{ navigate: [] }>()
const { t } = useI18n()
const open = shallowRef(false)
let leaveTimer: ReturnType<typeof setTimeout> | undefined
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')

function close() {
  clearTimeout(leaveTimer)
  open.value = false
}

function enter(event: PointerEvent) {
  clearTimeout(leaveTimer)
  if (event.pointerType === 'mouse' && window.matchMedia('(width > 680px)').matches) {
    open.value = true
  }
}

function leave(event: PointerEvent) {
  if (!open.value || event.pointerType !== 'mouse' || root.value?.querySelector('a:focus-visible'))
    return
  leaveTimer = setTimeout(close, 160)
}

function toggle(event: MouseEvent) {
  clearTimeout(leaveTimer)
  const mouseClick =
    event instanceof PointerEvent && event.pointerType === 'mouse' && event.detail > 0
  open.value = mouseClick || !open.value
}

onScopeDispose(() => clearTimeout(leaveTimer))

function dismiss(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (root.value?.contains(document.activeElement)) trigger.value?.focus({ preventScroll: true })
  close()
}

function navigate() {
  close()
  emit('navigate')
}

watch(open, (expanded, _, onCleanup) => {
  if (!expanded) return
  const mobile = window.matchMedia('(max-width: 680px)')
  function closeOutside(event: Event) {
    if (!root.value?.contains(event.target as Node)) close()
    else clearTimeout(leaveTimer)
  }
  document.addEventListener('keydown', dismiss)
  document.addEventListener('pointerdown', closeOutside)
  document.addEventListener('focusin', closeOutside)
  mobile.addEventListener('change', close)
  onCleanup(() => {
    document.removeEventListener('keydown', dismiss)
    document.removeEventListener('pointerdown', closeOutside)
    document.removeEventListener('focusin', closeOutside)
    mobile.removeEventListener('change', close)
  })
})
</script>

<template>
  <div ref="root" class="about-menu" @pointerenter="enter" @pointerleave="leave">
    <button
      ref="trigger"
      class="about-menu__trigger"
      type="button"
      data-cursor-size="small"
      aria-controls="about-navigation"
      :aria-expanded="open"
      @click="toggle"
    >
      {{ t('home.summary.title') }}
      <ChevronDown :size="16" aria-hidden="true" />
    </button>
    <span class="about-menu__heading">{{ t('home.summary.title') }}</span>
    <AboutLinks
      id="about-navigation"
      class="about-menu__links"
      :aria-label="t('home.summary.title')"
      compact
      @navigate="navigate"
    />
  </div>
</template>

<style scoped>
.about-menu {
  position: relative;
}

.about-menu__trigger {
  display: inline-flex;
  gap: 0.375rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0;
  font-size: 0.9375rem;
  font-weight: 550;
  color: var(--ink);
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 0;
}

.about-menu__trigger:is(:hover, :focus-visible, [aria-expanded='true']) {
  color: var(--accent);
}

.about-menu__trigger svg {
  transition: transform var(--motion-state) var(--ease-out);
}

.about-menu__trigger[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

.about-menu__heading {
  display: none;
}

@media (width > 680px) {
  .about-menu__links {
    position: absolute;
    top: 100%;
    right: 0;
    visibility: hidden;
    width: 16rem;
    padding: 0.5rem;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--control-radius);
    box-shadow: 0 0.875rem 2rem rgb(15 32 60 / 12%);
    opacity: 0;
    transform: translateY(-0.5rem);
    transition:
      opacity var(--motion-fast),
      transform var(--motion-state) var(--ease-out),
      visibility 0s var(--motion-state);
  }

  .about-menu__trigger[aria-expanded='true'] ~ .about-menu__links {
    visibility: visible;
    opacity: 1;
    transform: none;
    transition-delay: 0s;
  }
}

@media (max-width: 680px) {
  .about-menu {
    padding: 0.75rem 0.25rem 0;
    margin-top: 0.375rem;
    border-top: 1px solid var(--line);
  }

  .about-menu__trigger {
    display: none;
  }

  .about-menu__heading {
    display: block;
    padding: 0 0.75rem 0.375rem;
    font-size: var(--font-size-meta);
    font-weight: var(--font-weight-label);
    color: var(--muted);
  }
}
</style>
