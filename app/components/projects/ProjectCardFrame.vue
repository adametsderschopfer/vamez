<script setup lang="ts">
defineProps<{ href?: string }>()
</script>

<template>
  <component
    :is="href ? 'a' : 'article'"
    class="project-card-frame"
    v-bind="href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {}"
  >
    <div class="project-card-frame__visual">
      <slot name="visual" />
    </div>
    <div v-if="$slots.default" class="project-card-frame__body">
      <slot />
    </div>
  </component>
</template>

<style scoped>
.project-card-frame {
  --preview-height: var(--project-card-preview-height, clamp(12rem, 20vw, 19rem));
  --project-card-radius: min(var(--card-radius), 1.75rem);
  --image-inset: 0.5rem;

  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 0;
  color: var(--ink);
  text-align: left;
  text-decoration: none;
  background: var(--surface-soft);
  border: 1px var(--project-card-border-style, solid) var(--project-card-border, transparent);
  border-radius: var(--project-card-radius);
  isolation: isolate;
  transition:
    border-color var(--motion-fast),
    box-shadow var(--motion-fast);
}

.project-card-frame__visual {
  position: relative;
  width: 100%;
  padding: var(--image-inset);
}

.project-card-frame__visual:only-child {
  display: grid;
  flex: 1;
}

.project-card-frame__body {
  padding: var(--project-card-body-padding, 1rem 1.25rem 1.5rem);
}

@media (hover: hover) {
  .project-card-frame[href]:hover {
    border-color: var(--accent);
    box-shadow: 0 0.5rem 1.5rem color-mix(in srgb, var(--accent) 10%, transparent);
  }
}

@media (max-width: 600px) {
  .project-card-frame {
    --preview-height: var(--project-card-preview-height, 15rem);
  }
}
</style>
