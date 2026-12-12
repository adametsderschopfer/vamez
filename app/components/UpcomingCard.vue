<template>
  <div class="upcoming-card"><slot /></div>
</template>

<style scoped>
.upcoming-card {
  --placeholder-line: color-mix(in srgb, var(--line) 66%, var(--muted));

  display: grid;
  place-items: center;
  align-content: center;
  height: 100%;
  min-height: clamp(14rem, 23vw, 22rem);
  padding: 1rem;
  font-size: clamp(0.95rem, 1.6vw, 1.5rem);
  font-weight: 600;
  color: var(--muted);
  text-align: center;
  text-wrap: balance;
  background: color-mix(in srgb, var(--placeholder-line) 5%, transparent);
  border: 1.5px dashed var(--placeholder-line);
  border-radius: clamp(1.15rem, 2vw, 1.75rem);
}
</style>
