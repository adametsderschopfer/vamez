<script setup lang="ts">
import { getInkCursorPath } from '@/utils/inkCursorShape'

const cursor = useTemplateRef<HTMLElement>('cursor')
const filterId = `ink-cursor-${useId()}`
const detailMaskId = `${filterId}-details`
const particleCount = 16

const { visible } = useInkCursor(cursor)
let layerObserver: MutationObserver | undefined

function raiseCursor() {
  const element = cursor.value
  if (!visible.value || !element?.showPopover) return
  if (element.matches(':popover-open')) element.hidePopover()
  element.showPopover()
}

watch(visible, async (value) => {
  await nextTick()
  if (value) raiseCursor()
  else if (cursor.value?.matches(':popover-open')) cursor.value.hidePopover()
})

onMounted(() => {
  layerObserver = new MutationObserver((records) => {
    if (records.some((record) => record.target instanceof HTMLDialogElement)) raiseCursor()
  })
  layerObserver.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['open']
  })
})

onBeforeUnmount(() => layerObserver?.disconnect())

useHead(() => ({
  bodyAttrs: { 'data-ink-cursor': visible.value ? 'active' : undefined }
}))
</script>

<template>
  <Teleport to="body">
    <svg class="ink-cursor-filter" width="0" height="0" aria-hidden="true">
      <defs>
        <filter
          :id="filterId"
          filterUnits="userSpaceOnUse"
          x="-104"
          y="-104"
          width="234"
          height="234"
        >
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 35 -15"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
    <div v-show="visible" ref="cursor" class="ink-cursor" popover="manual" aria-hidden="true">
      <svg class="ink-cursor__shape" viewBox="0 0 104 116" aria-hidden="true">
        <defs>
          <mask :id="detailMaskId" maskUnits="userSpaceOnUse" x="0" y="0" width="104" height="116">
            <rect width="104" height="116" fill="#fff" />
            <path
              class="ink-cursor__creases"
              fill="none"
              stroke="#000"
              stroke-width="1.4"
              stroke-linecap="round"
              opacity="0"
            />
          </mask>
        </defs>
        <path
          class="ink-cursor__eyelid"
          d="M35 28Q48 10 61 28Q48 46 35 28Z"
          fill="none"
          stroke="white"
          stroke-linejoin="round"
          stroke-width="2.5"
        />
        <path
          class="ink-cursor__outline"
          :d="getInkCursorPath(0, 0, 0)"
          :mask="`url(#${detailMaskId})`"
        />
      </svg>
      <div class="ink-cursor__trail" :style="{ filter: `url(#${filterId})` }">
        <span v-for="particle in particleCount" :key="particle" class="ink-cursor__particle" />
      </div>
    </div>
  </Teleport>
</template>

<style>
body[data-ink-cursor='active'],
body[data-ink-cursor='active'] *,
body[data-ink-cursor='active'] *::before,
body[data-ink-cursor='active'] *::after {
  cursor: none !important;
}

body[data-ink-cursor='active'] dialog::backdrop {
  cursor: none;
}
</style>

<style scoped>
.ink-cursor-filter {
  position: absolute;
  pointer-events: none;
}

.ink-cursor {
  --ink-cursor-size: 26px;

  position: fixed;
  inset: auto;
  top: 0;
  left: 0;
  z-index: 1000;
  display: none;
  width: var(--ink-cursor-size);
  height: var(--ink-cursor-size);
  padding: 0;
  margin: 0;
  overflow: visible;
  pointer-events: none;
  background: transparent;
  border: 0;
  mix-blend-mode: difference;
  will-change: transform;
}

.ink-cursor__particle {
  position: absolute;
  display: block;
  width: var(--ink-cursor-size);
  height: var(--ink-cursor-size);
  background: #fff;
  border-radius: 20px;
  transform-origin: center;
}

.ink-cursor__trail {
  position: absolute;
  inset: 0;
}

.ink-cursor__shape {
  position: absolute;
  width: 104px;
  height: 116px;
  overflow: visible;
  fill: #fff;
  transform-origin: 48px 28px;
}

.ink-cursor__outline,
.ink-cursor__eyelid {
  transform-origin: inherit;
}

.ink-cursor__outline {
  transform: scale(calc(1 - 0.68 * var(--eye, 0)));
}

.ink-cursor__eyelid {
  opacity: var(--eye, 0);
  transform: scaleY(var(--eye, 0));
}

@media (min-width: 481px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .ink-cursor {
    display: block;
  }
}
</style>
