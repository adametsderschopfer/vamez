<script setup lang="ts">
const id = useId()
const sheet = `sheet-${id}`
const curve = `curve-${id}`
</script>

<template>
  <svg class="paper" viewBox="0 0 500 660" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <path
        :id="sheet"
        d="M0 18C70 -18 184 20 473 11Q482 11 482 20V625Q482 633 474 633C204 640 95 605 0 640Z"
      />
      <linearGradient :id="curve">
        <stop stop-color="#140d08" stop-opacity=".62" />
        <stop offset=".006" stop-color="#211209" stop-opacity=".32" />
        <stop offset=".028" stop-color="#533821" stop-opacity=".16" />
        <stop offset=".085" stop-color="#976e40" stop-opacity=".055" />
        <stop offset=".165" stop-color="#fff" stop-opacity=".12" />
        <stop offset=".33" stop-color="#fff" stop-opacity=".02" />
        <stop offset=".78" stop-color="#a37542" stop-opacity=".025" />
        <stop offset=".975" stop-color="#714421" stop-opacity=".055" />
        <stop offset="1" stop-color="#fff" stop-opacity=".15" />
      </linearGradient>
    </defs>
    <path d="M0 28H490Q500 28 500 38V646Q500 656 490 656L23 654Q13 660 0 660Z" fill="#572b1e" />
    <path d="M0 24H489Q499 24 499 34V642Q499 652 489 652L21 649Q14 656 0 656Z" fill="#963f27" />
    <g class="paper__edges">
      <use
        v-for="layer in 6"
        :key="layer"
        :href="'#' + sheet"
        :transform="`translate(0 ${(7 - layer) * 2.6}) scale(${1 + (7 - layer) * 0.004} 1)`"
      />
    </g>
    <use :href="'#' + sheet" fill="var(--paper)" />
    <use :href="'#' + sheet" :fill="`url(#${curve})`" />
  </svg>
</template>

<style scoped>
.paper {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.paper__edges {
  fill: #efe8dc;
  stroke: #baad98;
  stroke-width: 1;
}
</style>
