<script setup lang="ts">
const assetBase = useRuntimeConfig().app.baseURL
</script>

<template>
  <div class="hero-art" aria-hidden="true">
    <div class="hero-art__drawing">
      <span class="hero-art__ring hero-art__ring--outer" />
      <span class="hero-art__ring hero-art__ring--inner" />
    </div>
    <img
      class="hero-art__computer"
      :src="assetBase + 'images/hero-computer.webp'"
      width="960"
      height="960"
      alt=""
      fetchpriority="high"
      data-hero-react="shape"
    />
  </div>
</template>

<style scoped>
.hero-art {
  position: relative;
  display: grid;
  place-items: center;
  align-self: stretch;
  min-width: 0;
  isolation: isolate;
}

.hero-art__drawing {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background-image: radial-gradient(circle, rgb(255 255 255 / 20%) 1px, transparent 1px);
  background-size: 1.5rem 1.5rem;
  mask-image: radial-gradient(ellipse at center, black 30%, transparent 76%);
}

.hero-art__ring {
  position: absolute;
  width: var(--ring-size);
  aspect-ratio: 1;
  border: 1px solid rgb(255 255 255 / 24%);
  border-radius: 50%;
}

.hero-art__ring--outer {
  --ring-size: 95%;
}

.hero-art__ring--inner {
  --ring-size: 72%;

  background: rgb(255 255 255 / 6%);
}

.hero-art__computer {
  z-index: 1;
  display: block;
  width: 98%;
  height: auto;
  max-height: 33rem;
  object-fit: contain;
  filter: drop-shadow(0 1rem 1rem rgb(0 14 79 / 18%));
}

@media (max-width: 740px) {
  .hero-art {
    height: clamp(12rem, 57vw, 19rem);
  }

  .hero-art__drawing {
    inset: -5% 0 0;
  }

  .hero-art__computer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-height: none;
    padding: 0.25rem 0 0.5rem;
  }
}
</style>
