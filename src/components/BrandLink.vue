<template>
  <RouterLink to="/" class="brand" aria-label="Solitude">
    <svg viewBox="0 0 48 36" width="43" height="34" fill="none" aria-hidden="true">
      <path d="M2 30 18 5l8 13 5-8 15 20h-6L31 17l-3 5 5 8h-6L18 14 8 30z" fill="currentColor" />
      <path
        d="M13 30 18 21l5 9zM34 0q.6 4 4.5 4.5Q34.6 5 34 9q-.7-4-4.5-4.5Q33.3 4 34 0"
        fill="currentColor"
      />
    </svg>
    Solitude
  </RouterLink>
</template>
<style scoped>
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  justify-self: start;
  font-size: 24px;
  font-weight: 620;
  letter-spacing: -0.055em;
  color: white;
}
.brand svg {
  width: 39px;
}
@media (max-width: 650px) {
  .brand {
    gap: 6px;
    font-size: 21px;
  }
  .brand svg {
    width: 32px;
  }
}
</style>
