<script setup lang="ts">
import { ChevronDown, X } from 'lucide-vue-next'
import type { LinkGroup } from '@/composables/useLinkDirectory'

const selected = defineModel<string[]>({ required: true })
const props = defineProps<{ groups: LinkGroup[]; chips: LinkGroup[]; language: 'ru' | 'en' }>()
const { t } = useI18n()
const open = shallowRef(false)
const menuId = useId()
const root = useTemplateRef<HTMLElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const menu = useTemplateRef<HTMLElement>('menu')
const visibleChips = computed(() => props.chips.slice(0, 2))
const extraCount = computed(() => props.chips.length - visibleChips.value.length)

async function toggle() {
  open.value = !open.value
  if (!open.value) return
  await nextTick()
  const option =
    menu.value?.querySelector<HTMLInputElement>('input:checked') ??
    menu.value?.querySelector<HTMLInputElement>('input')
  option?.focus({ preventScroll: true })
}

function escape(event: KeyboardEvent) {
  if (!open.value) return
  event.preventDefault()
  open.value = false
  trigger.value?.focus()
}

function closeOutside(target: EventTarget | null) {
  if (target instanceof Node && !root.value?.contains(target)) open.value = false
}

function onPointerDown(event: PointerEvent) {
  closeOutside(event.target)
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))

async function remove(key: string, index: number) {
  selected.value = selected.value.filter((value) => value !== key)
  await nextTick()
  const buttons = root.value?.querySelectorAll<HTMLButtonElement>('.group-select__chip')
  const next = buttons?.[index] ?? buttons?.[index - 1] ?? trigger.value
  next?.focus()
}
</script>

<template>
  <div
    ref="root"
    class="group-select"
    @keydown.esc="escape"
    @focusout="closeOutside($event.relatedTarget)"
  >
    <div class="group-select__field">
      <button
        ref="trigger"
        type="button"
        class="group-select__trigger"
        :aria-label="t('links.groups')"
        :aria-expanded="open"
        :aria-controls="open ? menuId : undefined"
        @click="toggle"
      >
        <span v-if="!selected.length">{{ t('links.all') }}</span>
        <ChevronDown class="group-select__chevron" :size="18" aria-hidden="true" />
      </button>
      <div v-if="chips.length" class="group-select__chips">
        <button
          v-for="(group, index) in visibleChips"
          :key="group.key"
          type="button"
          class="group-select__chip"
          data-cursor-size="small"
          :aria-label="t('links.removeGroup', { group: group.name[language] })"
          :title="group.name[language]"
          @click="remove(group.key, index)"
        >
          <span class="group-select__chip-name">{{ group.name[language] }}</span>
          <span class="group-select__cross" aria-hidden="true"><X :size="12" /></span>
        </button>
        <button
          v-if="extraCount"
          type="button"
          class="group-select__chip group-select__chip--more"
          data-cursor-size="small"
          :aria-expanded="open"
          :aria-controls="open ? menuId : undefined"
          :aria-label="t('links.moreGroups', { count: extraCount })"
          @click="toggle"
        >
          +{{ extraCount }}
        </button>
      </div>
    </div>
    <div
      v-if="open"
      :id="menuId"
      ref="menu"
      class="group-select__menu"
      role="group"
      :aria-label="t('links.groups')"
    >
      <label
        v-for="group in groups"
        :key="group.key"
        class="group-select__option"
        data-cursor="pointer"
      >
        <input
          v-model="selected"
          type="checkbox"
          class="group-select__checkbox"
          :value="group.key"
        />
        {{ group.name[language] }}
      </label>
    </div>
  </div>
</template>

<style scoped>
.group-select {
  position: relative;
  min-width: 0;
}

.group-select__field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.group-select__trigger,
.group-select__chips {
  grid-area: 1 / 1;
}

.group-select__trigger {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: var(--directory-control-height);
  padding: 0.5rem 0.875rem;
  font-size: 0.9375rem;
  font-weight: 550;
  color: var(--ink);
  cursor: pointer;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--control-radius);
}

.group-select__trigger:hover,
.group-select__trigger[aria-expanded='true'] {
  border-color: var(--accent);
}

.group-select__trigger:focus-visible {
  outline: 2px solid var(--title-ink);
  outline-offset: 2px;
}

.group-select__chevron {
  margin-inline-start: auto;
  color: var(--muted);
  transition: transform var(--motion-fast);
}

.group-select__trigger[aria-expanded='true'] .group-select__chevron {
  transform: rotate(180deg);
}

.group-select__chips {
  z-index: 1;
  display: flex;
  gap: 0.25rem;
  place-self: center start;
  align-items: center;
  max-width: calc(100% - 3rem);
  padding: 0.125rem;
  margin-inline-start: 0.375rem;
}

.group-select__chip {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  min-height: 1.5rem;
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 550;
  color: var(--accent);
  white-space: nowrap;
  cursor: pointer;
  background: var(--accent-soft);
  border: 0;
  border-radius: 2rem;
}

.group-select__cross {
  display: inline-flex;
  flex: none;
  width: 0.75rem;
  margin-inline-start: 0.1875rem;
  overflow: hidden;
}

.group-select__chip-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.group-select__chip--more {
  flex: none;
  font-variant-numeric: tabular-nums;
}

.group-select__cross svg {
  flex: none;
}

.group-select__chip:focus-visible {
  outline-offset: -2px;
}

@media (hover: hover) and (pointer: fine) {
  .group-select__cross {
    width: 0;
    margin-inline-start: 0;
    opacity: 0;
    transform: translateX(-0.1875rem);
    transition:
      width var(--motion-fast) var(--ease-out),
      margin-inline-start var(--motion-fast) var(--ease-out),
      transform var(--motion-fast) var(--ease-out),
      opacity var(--motion-fast);
  }

  .group-select__chip:is(:hover, :focus-visible) .group-select__cross {
    width: 0.75rem;
    margin-inline-start: 0.1875rem;
    opacity: 1;
    transform: translateX(0);
  }
}

.group-select__menu {
  position: absolute;
  top: calc(100% + 0.375rem);
  z-index: 8;
  width: 100%;
  max-height: min(24rem, 50dvh);
  padding: 0.375rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--control-radius);
  box-shadow: 0.1875rem 0.1875rem 0 var(--line);
}

.group-select__option {
  display: flex;
  gap: 0.625rem;
  align-items: center;
  min-height: 2.5rem;
  padding: 0.375rem 0.625rem;
  font-size: 0.875rem;
  cursor: pointer;
  border-radius: var(--control-radius);
}

.group-select__option:is(:hover, :focus-within) {
  background: var(--surface-soft);
}

.group-select__checkbox {
  display: grid;
  flex: none;
  place-content: center;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;
  appearance: none;
  cursor: pointer;
  background: var(--surface);
  border: 1.5px solid var(--muted);
  border-radius: 0.3125rem;
}

.group-select__checkbox:checked {
  background: var(--accent);
  border-color: var(--accent);
}

.group-select__checkbox:checked::after {
  width: 0.3125rem;
  height: 0.5625rem;
  margin-top: -0.125rem;
  content: '';
  border: solid var(--on-accent);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.group-select__checkbox:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (forced-colors: active) {
  .group-select__checkbox {
    appearance: auto;
  }

  .group-select__checkbox:checked::after {
    content: none;
  }
}
</style>
