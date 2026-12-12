<!-- El peu de totes les pàgines. Els estils no depenen de la pàgina, perquè es vegi igual a tot arreu. -->
<template>
  <footer class="peu">
    <div class="wrap credits">
      <span>Mala Herba Soft és un projecte de <a href="https://webcoop.cat/">WebCoop</a>.</span>
      <span><a href="/avis-legal/">Avís legal i privacitat</a></span>
    </div>
  </footer>
</template>

<style scoped>
.peu { border-top: 2px solid var(--line); line-height: 1.6; }
.credits { padding-block: 40px 56px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 18px; color: var(--ink-dim); font-size: .95rem; }
.credits a { color: var(--sap); }
</style>
