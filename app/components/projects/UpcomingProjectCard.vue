<script setup lang="ts">
import UpcomingCard from '@/components/UpcomingCard.vue'

const { t } = useI18n()
</script>

<template>
  <UpcomingCard class="upcoming-project">
    <svg class="upcoming-project__shapes" viewBox="0 0 240 112" fill="none" aria-hidden="true">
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
  gap: 0.75rem;
  min-height: 12rem;
  font-size: var(--font-size-label);
  line-height: 1.4;
  border-radius: min(var(--card-radius), 1.75rem);
}

.upcoming-project__shapes {
  width: min(70%, 8rem);
}
</style>
