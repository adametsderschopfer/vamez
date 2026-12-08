<script setup lang="ts">
const props = defineProps<{ url: string }>()
const src = computed(() => {
  const host = new URL(props.url).hostname
  return `https://favicon.yandex.net/favicon/v2/${encodeURIComponent(host)}?size=32`
})
const image = useTemplateRef<HTMLImageElement>('image')
const unavailable = ref(false)

function checkImage() {
  if (image.value?.complete) {
    // The favicon service returns a transparent single pixel for unknown sites.
    unavailable.value = image.value.naturalWidth <= 1
  }
}

onMounted(checkImage)
</script>

<template>
  <span class="link-favicon" :class="{ 'link-favicon--empty': unavailable }" aria-hidden="true">
    <img
      v-if="!unavailable"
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

.link-favicon--empty {
  background-color: transparent;
  border-color: var(--muted);
  border-style: dashed;
}

.link-favicon__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
