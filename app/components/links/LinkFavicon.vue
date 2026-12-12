<script setup lang="ts">
const props = defineProps<{ url: string }>()
const icons = import.meta.glob<string>('@/assets/link-icons/*.{svg,webp}', {
  eager: true,
  query: '?url',
  import: 'default'
})
const domain = computed(() => new URL(props.url).hostname)
const src = computed(() => {
  const host = domain.value
  const local = Object.entries(icons).find(
    ([path]) => path.endsWith('/' + host + '.svg') || path.endsWith('/' + host + '.webp')
  )
  return local?.[1] ?? `https://favicon.yandex.net/favicon/v2/${encodeURIComponent(host)}?size=32`
})
const image = useTemplateRef<HTMLImageElement>('image')
const unavailable = ref(false)

function checkImage() {
  if (image.value?.complete) {
    // The favicon service returns a transparent single pixel for unknown sites.
    unavailable.value = image.value.naturalWidth <= 1
  }
}

watch(src, () => {
  unavailable.value = false
})
onMounted(checkImage)
</script>

<template>
  <span class="link-favicon" aria-hidden="true">
    <span v-if="unavailable">{{
      domain
        .replace(/^www\./, '')
        .charAt(0)
        .toUpperCase()
    }}</span>
    <img
      v-else
      ref="image"
      class="link-favicon__image"
      :src="src"
      alt=""
      width="18"
      height="18"
      loading="lazy"
      decoding="async"
      referrerpolicy="no-referrer"
      @load="checkImage"
      @error="unavailable = true"
    />
  </span>
</template>

<style scoped>
.link-favicon {
  --favicon-surface: light-dark(#8291a5, #758399);

  display: grid;
  place-items: center;
  align-self: start;
  width: 1.5rem;
  aspect-ratio: 1;
  padding: 0.125rem;
  background-color: var(--favicon-surface);
  border: 1px solid var(--line);
  border-radius: 0.375rem;
}

.link-favicon__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
