<script setup lang="ts">
import UpcomingCard from '@/components/UpcomingCard.vue'

defineProps<{ compact?: boolean }>()

const { t } = useI18n()
</script>

<template>
  <UpcomingCard class="upcoming-project" :class="{ 'upcoming-project--compact': compact }">
    <svg viewBox="0 0 240 112" fill="none" aria-hidden="true">
      <circle cx="55" cy="54" r="37" fill="currentColor" fill-opacity=".16" />
      <circle cx="55" cy="54" r="37" stroke="currentColor" />
      <path d="M142 14 190 98H94Z" fill="currentColor" fill-opacity=".09" stroke="currentColor" />
      <rect
        x="176"
        y="31"
        width="47"
        height="47"
        rx="8"
        stroke="currentColor"
        transform="rotate(12 199.5 54.5)"
      />
    </svg>
    <span>{{ t('home.personalProjects.nextProject') }}</span>
  </UpcomingCard>
</template>

<style scoped>
.upcoming-project {
  min-height: 12rem;
  font-size: var(--font-size-label);
  line-height: 1.4;
  border-radius: min(var(--card-radius), 1.75rem);
}

.upcoming-project--compact {
  --upcoming-icon-size: 5.5rem;

  gap: 0.5rem;
  min-height: 7.5rem;
  padding: 0.75rem;
  font-size: var(--font-size-meta);
  border-radius: min(var(--card-radius), 1.375rem);
}
</style>
