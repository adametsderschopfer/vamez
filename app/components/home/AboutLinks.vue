<script setup lang="ts">
import { ArrowUpRight, BookOpen, Compass, LockKeyhole, Palette, Rocket } from 'lucide-vue-next'

defineProps<{ compact?: boolean }>()
defineEmits<{ navigate: [] }>()
const { t } = useI18n()
const items = [
  { label: 'home.personalProjects.title', icon: Rocket, to: '/personal-projects' },
  { label: 'books.title', icon: BookOpen, to: '/books' },
  { label: 'home.summary.travel', icon: Compass },
  { label: 'home.summary.hobbies', icon: Palette }
]
</script>

<template>
  <ul class="about-links" :class="{ 'about-links--compact': compact }">
    <li v-for="item in items" :key="item.label">
      <NuxtLink
        v-if="item.to"
        class="about-links__item about-links__link"
        :to="item.to"
        data-cursor-size="small"
        @click="$emit('navigate')"
      >
        <component :is="item.icon" :size="compact ? 18 : 22" aria-hidden="true" />
        {{ t(item.label) }}
        <ArrowUpRight v-if="!compact" :size="22" aria-hidden="true" />
      </NuxtLink>
      <span v-else class="about-links__item" aria-disabled="true" role="link">
        <component :is="item.icon" :size="compact ? 18 : 22" aria-hidden="true" />
        {{ t(item.label) }}
        <LockKeyhole :size="compact ? 14 : 17" aria-hidden="true" />
      </span>
    </li>
  </ul>
</template>

<style scoped>
.about-links {
  padding: 0;
  margin: 0;
  list-style: none;
}

.about-links:not(.about-links--compact) li + li {
  border-top: 1px solid var(--line);
}

.about-links__item {
  display: grid;
  grid-template-columns: 1.5rem 1fr 1.5rem;
  gap: 0.75rem;
  place-items: center start;
  min-height: clamp(3.25rem, 4.5vw, 4rem);
  padding-block: 0.625rem;
  font-size: clamp(1.0625rem, 1.5vw, 1.5rem);
  font-weight: 580;
  color: var(--muted);
  letter-spacing: -0.025em;
}

.about-links__item svg {
  justify-self: center;
}

.about-links__link {
  font-weight: 650;
  color: var(--accent);
  text-decoration: none;
}

.about-links:not(.about-links--compact) .about-links__link:hover {
  text-decoration: underline;
}

.about-links--compact .about-links__item {
  grid-template-columns: 1.125rem 1fr auto;
  min-height: 2.75rem;
  padding: 0.625rem 0.75rem;
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: normal;
  border-radius: 0.625rem;
}

.about-links--compact .about-links__link {
  color: var(--ink);
}

.about-links--compact .about-links__link:is(:hover, :focus-visible, [aria-current='page']) {
  color: var(--accent);
  background: var(--accent-soft);
}
</style>
