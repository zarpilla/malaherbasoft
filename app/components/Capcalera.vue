<script setup lang="ts">
const home = useRoute().path === '/'
</script>

<template>
  <header>
    <div class="wrap">
      <a class="logo" href="/" aria-label="Mala Herba Soft, inici">
        <svg viewBox="0 0 12 12" aria-hidden="true" shape-rendering="crispEdges">
          <rect x="5" y="4" width="2" height="8" fill="#9cc46a" />
          <rect x="2" y="2" width="3" height="2" fill="#9cc46a" /><rect x="3" y="4" width="2" height="1" fill="#9cc46a" />
          <rect x="7" y="0" width="3" height="2" fill="#9cc46a" /><rect x="7" y="2" width="2" height="1" fill="#9cc46a" />
          <rect x="0" y="11" width="4" height="1" fill="#5c5670" /><rect x="8" y="11" width="4" height="1" fill="#5c5670" />
          <rect x="3" y="10" width="1" height="1" fill="#5c5670" /><rect x="8" y="10" width="1" height="1" fill="#5c5670" />
        </svg>
        <b>Mala Herba <span>Soft</span></b>
      </a>
      <a v-if="!home" class="back" href="/#jocs">Tots els jocs</a>
    </div>
  </header>
</template>

<style scoped>
.wrap { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-block: 20px; }
.logo { display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--ink); }
.logo svg { width: 34px; height: 34px; flex: none; }
.logo b { font: 700 1.35rem/1 var(--display); letter-spacing: .02em; }
.logo b span { color: var(--sap); }
.back { color: var(--ink-dim); font: 500 .95rem/1 var(--display); text-underline-offset: 4px; padding-block: 10px; }
@media (max-width: 760px) { .logo b { font-size: 1.15rem; } }
</style>
