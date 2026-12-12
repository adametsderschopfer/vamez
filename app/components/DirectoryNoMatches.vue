<script setup lang="ts">
defineProps<{ message: string }>()
defineEmits<{ reset: [] }>()
const { t } = useI18n()
</script>

<template>
  <div class="no-matches">
    <h2 role="status">{{ message }}</h2>
    <button type="button" class="site-button site-button--secondary" @click="$emit('reset')">
      {{ t('controls.resetSearch') }}
    </button>
  </div>
</template>

<style scoped>
.no-matches {
  min-height: 14rem;
  text-align: center;
}
</style>
