<script setup lang="ts">
import { ArrowUpRight, ChevronDown, Folder } from 'lucide-vue-next'
import type { LinkGroup } from '@/composables/useLinkDirectory'
import LinkFavicon from './LinkFavicon.vue'

const { group, previewLimit } = defineProps<{
  group: LinkGroup
  previewLimit: number
}>()
const { t } = useI18n()
const batchSize = 10
const shownCount = shallowRef(0)
const card = useTemplateRef('card')
const links = computed(() => group.links.slice(0, Math.max(previewLimit, shownCount.value)))
const nextCount = computed(() => Math.min(batchSize, group.links.length - links.value.length))
let expansion: Animation | undefined

watch(
  () => group.links,
  () => {
    expansion?.cancel()
    shownCount.value = 0
  }
)

async function showMore(event: MouseEvent) {
  const element = card.value
  if (!element) return

  const firstNewIndex = links.value.length
  const startHeight = element.offsetHeight
  expansion?.cancel()
  shownCount.value = firstNewIndex + nextCount.value
  await nextTick()

  if (event.detail === 0) {
    element.querySelectorAll('a')[firstNewIndex]?.focus()
    return
  }

  const style = getComputedStyle(element)
  const time = style.getPropertyValue('--motion-state').trim()
  const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
  if (!duration) return
  expansion = element.animate(
    { height: [`${startHeight}px`, `${element.offsetHeight}px`] },
    { duration, easing: style.getPropertyValue('--ease-out') }
  )
}

function domain(url: string) {
  return new URL(url).hostname.replace(/^www\./, '')
}

function linkLabel(link: LinkGroup['links'][number]) {
  return link.name?.trim() || link.url
}
</script>

<template>
  <section ref="card" class="link-group" :aria-labelledby="'links-' + group.key">
    <header class="link-group__header">
      <Folder :size="21" fill="currentColor" :stroke-width="1.5" aria-hidden="true" />
      <h2 :id="'links-' + group.key" class="link-group__title">{{ group.name }}</h2>
      <span
        class="link-group__count"
        :aria-label="t('links.count', { count: group.links.length })"
        >{{ group.links.length }}</span
      >
    </header>
    <ul class="link-group__list">
      <li v-for="link in links" :key="link.url" class="link-group__item">
        <a
          :href="link.url"
          :aria-label="linkLabel(link)"
          target="_blank"
          rel="noopener noreferrer"
          class="link-group__link"
          data-cursor-size="small"
        >
          <LinkFavicon :url="link.url" />
          <span class="link-group__name">{{ linkLabel(link) }}</span>
          <ArrowUpRight :size="17" class="link-group__arrow" aria-hidden="true" />
          <span v-if="link.name?.trim()" class="link-group__domain">{{ domain(link.url) }}</span>
          <p v-if="link.description" class="link-group__description">
            {{ link.description }}
          </p>
          <ul v-if="link.tags?.length" class="link-group__tags">
            <li
              v-for="tag in link.tags"
              :key="tag"
              class="link-group__tag"
              :class="{
                'link-group__tag--angular': tag === 'Angular',
                'link-group__tag--react': tag === 'React',
                'link-group__tag--vue': tag === 'Vue'
              }"
            >
              {{ tag }}
            </li>
          </ul>
        </a>
      </li>
    </ul>
    <button
      v-if="nextCount"
      class="link-group__more"
      type="button"
      data-cursor-size="small"
      @click="showMore"
    >
      {{ t('links.showMore', { count: nextCount }) }}
      <ChevronDown :size="17" aria-hidden="true" />
    </button>
  </section>
</template>

<style scoped>
.link-group {
  --group-gutter: clamp(1rem, 1.35vw, 1.375rem);

  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  overflow: hidden;
  background: var(--surface);
  border-radius: calc(var(--card-radius) * 0.65);
}

.link-group__header {
  display: flex;
  gap: 0.625rem;
  align-items: center;
  min-height: 4.75rem;
  padding: 0.875rem var(--group-gutter);
  border-bottom: 1px dashed var(--sheet-rule);
}

.link-group__header svg {
  flex-shrink: 0;
  color: var(--accent);
}

.link-group__title {
  margin: 0;
  font-size: clamp(1.125rem, 1.45vw, 1.375rem);
  font-weight: 720;
  line-height: 1.1;
  letter-spacing: -0.04em;
  overflow-wrap: anywhere;
}

.link-group__count {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 1.625rem;
  min-height: 1.625rem;
  padding: 0.125rem 0.5rem;
  margin-left: auto;
  font-family: var(--sheet-mono);
  font-size: 0.8125rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 2rem;
}

.link-group__list,
.link-group__tags {
  padding: 0;
  margin: 0;
  list-style: none;
}

.link-group__list {
  overflow: clip;
}

.link-group__item {
  display: grid;
  min-width: 0;
}

.link-group__item + .link-group__item {
  position: relative;
}

.link-group__item + .link-group__item::before {
  position: absolute;
  inset: 0 var(--group-gutter) auto;
  pointer-events: none;
  content: '';
  border-top: 1px dashed var(--line);
}

.link-group__link {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.1875rem 0.6875rem;
  align-content: start;
  align-items: center;
  padding: 0.875rem var(--group-gutter);
  color: var(--ink);
  text-decoration: none;
  transition:
    background-color var(--motion-fast) var(--ease-out),
    color var(--motion-fast) var(--ease-out);
}

.link-group__link:hover,
.link-group__link:focus-visible {
  color: var(--accent);
  background-color: var(--accent-soft);
}

.link-group__link:focus-visible {
  outline-offset: -2px;
}

.link-group__name {
  font-size: 1.0625rem;
  font-weight: 650;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
}

.link-group__arrow {
  color: var(--muted);
  transition: transform var(--motion-fast) var(--ease-out);
}

.link-group__link:is(:hover, :focus-visible) .link-group__arrow {
  color: var(--accent);
  transform: translate(0.125rem, -0.125rem);
}

.link-group__domain,
.link-group__description,
.link-group__tags {
  grid-column: 2 / -1;
}

.link-group__domain {
  font-family: var(--sheet-mono);
  font-size: 0.75rem;
  color: var(--muted);
  overflow-wrap: anywhere;
}

.link-group__description {
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--muted);
}

.link-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.25rem;
}

.link-group__tag {
  padding: 0.1875rem 0.375rem;
  font-family: var(--sheet-mono);
  font-size: 0.6875rem;
  font-weight: 550;
  line-height: 1.25;
  color: var(--muted);
  background: var(--surface-soft);
  border-radius: 0.375rem;
}

.link-group__tag--angular {
  --angular-red: #c3002f;

  color: white;
  background: var(--angular-red);
}

.link-group__tag--react {
  --react-blue: #61dafb;

  color: #082f49;
  background: var(--react-blue);
}

.link-group__tag--vue {
  --vue-green: #42b883;

  color: #06291f;
  background: var(--vue-green);
}

.link-group__more {
  display: flex;
  overflow-anchor: none;
  gap: 0.375rem;
  align-items: center;
  justify-content: center;
  width: calc(100% - 2 * var(--group-gutter));
  min-height: 2.75rem;
  margin: calc(var(--group-gutter) / 2) auto var(--group-gutter);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--accent);
  cursor: pointer;
  background: var(--surface-soft);
  border: 0;
  border-radius: var(--control-radius);
  transition: background-color var(--motion-fast) ease;
}

.link-group__more:is(:hover, :focus-visible) {
  background: var(--accent-soft);
}

@media (width < 62rem) {
  .link-group__header {
    min-height: 3.75rem;
  }
}
</style>
