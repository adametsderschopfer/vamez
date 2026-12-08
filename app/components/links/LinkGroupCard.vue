<script setup lang="ts">
import { ArrowUpRight, Folder } from 'lucide-vue-next'
import type { LinkGroup } from '@/composables/useLinkDirectory'
import LinkFavicon from './LinkFavicon.vue'

defineProps<{ group: LinkGroup }>()
const { t } = useI18n()

function domain(url: string) {
  return new URL(url).hostname.replace(/^www\./, '')
}

function linkLabel(link: LinkGroup['links'][number]) {
  return link.name?.trim() || link.url
}
</script>

<template>
  <section class="link-group" :aria-labelledby="'links-' + group.key">
    <header class="link-group__header">
      <Folder :size="20" aria-hidden="true" />
      <h2 :id="'links-' + group.key" class="link-group__title">{{ group.name }}</h2>
      <span
        class="link-group__count"
        :aria-label="t('links.count', { count: group.links.length })"
        >{{ group.links.length }}</span
      >
    </header>
    <ul v-if="group.links.length" class="link-group__list">
      <li v-for="link in group.links" :key="link.url" class="link-group__item">
        <a
          :href="link.url"
          :aria-label="linkLabel(link)"
          target="_blank"
          rel="noopener noreferrer"
          class="link-group__link"
        >
          <LinkFavicon :url="link.url" />
          <span class="link-group__name">{{ linkLabel(link) }}</span>
          <ArrowUpRight :size="17" class="link-group__arrow" aria-hidden="true" />
          <span v-if="link.name?.trim()" class="link-group__domain">{{ domain(link.url) }}</span>
          <p v-if="link.description" class="link-group__description">
            {{ link.description }}
          </p>
          <ul v-if="link.tags?.length" class="link-group__tags">
            <li v-for="tag in link.tags" :key="tag" class="link-group__tag">
              {{ tag }}
            </li>
          </ul>
        </a>
      </li>
    </ul>
    <p v-else class="link-group__soon">{{ t('links.soon') }}</p>
  </section>
</template>

<style scoped>
.link-group {
  --group-gutter: clamp(1rem, 1.4vw, 1.375rem);

  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--accent);
}

.link-group__header {
  display: flex;
  gap: 0.625rem;
  align-items: center;
  padding: 0.875rem var(--group-gutter);
  color: var(--ink);
  background: var(--accent-soft);
  border-bottom: 1px solid var(--accent);
}

.link-group__header svg {
  flex-shrink: 0;
}

.link-group__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 680;
  line-height: 1.2;
  color: var(--ink);
}

.link-group__count {
  padding: 0.125rem 0.375rem;
  margin-left: auto;
  font-family: var(--sheet-mono);
  font-size: 0.8125rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  color: var(--accent);
  border: 1px solid var(--line);
}

.link-group__list,
.link-group__tags {
  padding: 0;
  margin: 0;
  list-style: none;
}

.link-group__item {
  display: grid;
  min-width: 0;
}

.link-group__item + .link-group__item {
  border-top: 1px dashed var(--line);
}

.link-group__link {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.125rem 0.5rem;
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
  color: var(--accent);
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

.link-group__description,
.link-group__soon {
  margin: 0.25rem 0 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--ink);
}

.link-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.25rem;
}

.link-group__tag {
  padding: 0.0625rem 0.3125rem;
  font-family: var(--sheet-mono);
  font-size: 0.6875rem;
  font-weight: 550;
  line-height: 1.25;
  color: var(--muted);
  background: var(--surface-soft);
  border: 1px solid var(--line);
}

.link-group__soon {
  padding: var(--group-gutter);
  margin: 0;
  color: var(--muted);
}
</style>
