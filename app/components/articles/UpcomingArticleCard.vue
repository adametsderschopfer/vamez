<script setup lang="ts">
import UpcomingCard from '@/components/UpcomingCard.vue'

const { t } = useI18n()
</script>

<template>
  <UpcomingCard>
    <svg
      viewBox="0 0 240 112"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <g transform="rotate(-10 44 56)">
        <path
          d="M25 26h38a12 12 0 0 1 12 12v26a12 12 0 0 1-12 12H43L27 88V76h-2a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12Z"
          fill="currentColor"
          fill-opacity=".16"
        />
        <path
          d="M40 42q-10 4-10 13a5 5 0 1 0 6-5q1-4 6-6Zm18 0q-10 4-10 13a5 5 0 1 0 6-5q1-4 6-6Z"
          fill="currentColor"
        />
      </g>
      <path
        d="M96 12h38l22 22v58a8 8 0 0 1-8 8H96a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8Z"
        fill="currentColor"
        fill-opacity=".09"
      />
      <path d="M134 12v16a6 6 0 0 0 6 6h16" />
      <path d="M102 36h16m-16 15h40m-40 14h40m-40 14h25" stroke-width="2" />
      <g transform="translate(195 56) rotate(30)">
        <path d="M-11 26v-64a7 7 0 0 1 7-7h8a7 7 0 0 1 7 7v64L0 46Z" />
        <path d="M-11-29h22M-11 26h22M0-29v55" />
        <path d="M-4 39h8l-4 7Z" fill="currentColor" />
      </g>
    </svg>
    <span>{{ t('articles.upcoming') }}</span>
  </UpcomingCard>
</template>
