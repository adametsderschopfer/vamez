<script setup lang="ts">
import InteriorPageLayout from '@/components/InteriorPageLayout.vue'
import LinkDirectory from '@/components/links/LinkDirectory.vue'

definePageMeta({ seoPage: 'links' })
</script>

<template>
  <InteriorPageLayout class="links-page"><LinkDirectory /></InteriorPageLayout>
</template>

<style scoped>
.links-page :deep(.interior-page__main) {
  --sheet-paper: light-dark(#edf4fe, #102a4a);
  --surface: light-dark(#f9fcff, #142f4e);
  --surface-soft: light-dark(#edf4ff, #203e60);
  --ink: light-dark(#142f59, #eef6ff);
  --muted: light-dark(#496487, #adc6e1);
  --accent: light-dark(#164bb1, #9fcbff);
  --accent-soft: light-dark(#e0edff, #24496e);
  --on-accent: light-dark(#fff, #102a4a);
  --line: light-dark(#afc8e8, #416181);
  --control-radius: 0.1875rem;
  --sheet-step: 1.25rem;
  --sheet-module: calc(4 * var(--sheet-step));
  --sheet-rule: color-mix(in srgb, var(--accent) 18%, transparent);
  --sheet-hairline: color-mix(in srgb, var(--accent) 7%, transparent);
  --sheet-mono: ui-monospace, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;

  color: var(--ink);
  background-color: var(--sheet-paper);
  background-image:
    linear-gradient(to right, var(--sheet-rule) 1px, transparent 1px),
    linear-gradient(to bottom, var(--sheet-rule) 1px, transparent 1px),
    linear-gradient(to right, var(--sheet-hairline) 1px, transparent 1px),
    linear-gradient(to bottom, var(--sheet-hairline) 1px, transparent 1px);
  background-position: max(var(--page-gutter), calc((100vw - var(--content-width)) / 2)) 0;
  background-size:
    var(--sheet-module) var(--sheet-module),
    var(--sheet-module) var(--sheet-module),
    var(--sheet-step) var(--sheet-step),
    var(--sheet-step) var(--sheet-step);
  border-block: 1px solid var(--line);
}

.links-page :deep(.interior-page__navigation) {
  padding-block: 0.75rem 0.375rem;
}
</style>
