<script setup lang="ts">
import { Link as ChainLink } from 'lucide-vue-next'
</script>

<template>
  <div class="link-drawing" aria-hidden="true">
    <div class="link-drawing__figure">
      <span class="link-drawing__guide link-drawing__guide--lower" />
      <span class="link-drawing__guide link-drawing__guide--upper" />
      <ChainLink class="link-drawing__chain" :stroke-width="0.18" />
      <span class="link-drawing__dimension" />
    </div>
  </div>
</template>

<style scoped>
.link-drawing {
  display: none;
}

@media (min-width: 80rem) {
  .link-drawing {
    --drawing-guide: color-mix(in srgb, var(--accent) 32%, transparent);

    position: absolute;
    inset: 0 0 0 25%;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: clamp(2rem, 5vw, 6rem);
    overflow: clip;
    pointer-events: none;
  }

  .link-drawing__figure {
    position: relative;
    width: clamp(16rem, 24vw, 28rem);
    aspect-ratio: 1;
    background: linear-gradient(
      135deg,
      transparent calc(50% - 0.5px),
      var(--drawing-guide) 50%,
      transparent calc(50% + 0.5px)
    );
  }

  .link-drawing__chain {
    position: absolute;
    inset: 8%;
    width: 84%;
    height: 84%;
    color: color-mix(in srgb, var(--accent) 72%, var(--sheet-paper));
  }

  .link-drawing__guide {
    position: absolute;
    width: 34%;
    aspect-ratio: 1;
    background:
      linear-gradient(var(--drawing-guide), var(--drawing-guide)) center / 100% 1px no-repeat,
      linear-gradient(var(--drawing-guide), var(--drawing-guide)) center / 1px 100% no-repeat;
    border: 1px dashed var(--drawing-guide);
    border-radius: 50%;
  }

  .link-drawing__guide--upper {
    top: 11%;
    right: 11%;
  }

  .link-drawing__guide--lower {
    bottom: 11%;
    left: 11%;
  }

  .link-drawing__dimension {
    position: absolute;
    inset: auto 14% 0;
    height: 0.625rem;
    background: linear-gradient(var(--drawing-guide), var(--drawing-guide)) center / 100% 1px
      no-repeat;
    border-inline: 1px solid var(--drawing-guide);
  }
}
</style>
