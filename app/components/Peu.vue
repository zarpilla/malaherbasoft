<!-- El peu de totes les pàgines. Els estils no depenen de la pàgina, perquè es vegi igual a tot arreu. -->
<template>
  <footer class="peu">
    <section class="cafe" aria-label="Dona suport">
      <div class="wrap">
        <p><strong>Ens convides a un cafè?</strong>Fem jocs en català i sense anuncis. Si hi has passat una bona estona, un cafè ens ajuda a fer-ne més.</p>
        <a class="convida" data-clic="cafe" href="https://buymeacoffee.com/malaherbasoft" target="_blank" rel="noopener">
          <svg viewBox="0 0 8 7" aria-hidden="true" shape-rendering="crispEdges"><path d="M0 1h6v1h2v3h-2v1h-1v1h-4v-1h-1zM6 3v1h1v-1z" fill="currentColor" fill-rule="evenodd" /></svg>
          Convida'ns a un cafè
        </a>
      </div>
    </section>
    <div class="wrap credits">
      <span>Mala Herba Soft és un projecte de <a href="https://webcoop.cat/">WebCoop</a>.</span>
      <span><a href="mailto:info@malaherbasoft.cat">info@malaherbasoft.cat</a></span>
      <span><a href="/avis-legal/">Avís legal i privacitat</a></span>
    </div>
  </footer>
</template>

<style scoped>
.peu { border-top: 2px solid var(--line); line-height: 1.6; }
.cafe { padding: 0; }
.cafe .wrap { padding-block: 56px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 40px; }
.cafe p { margin: 0; max-width: 52ch; color: var(--ink-dim); font-size: 1.1rem; }
.cafe p strong { display: block; color: var(--ink); font: 600 clamp(1.4rem, 3vw, 1.8rem)/1.2 var(--display); margin-bottom: 6px; }
.convida {
  display: inline-flex; align-items: center; gap: 10px;
  font: 700 1.05rem/1 var(--display); letter-spacing: .03em;
  background: var(--sap); color: var(--night); text-decoration: none;
  padding: 14px 22px; box-shadow: 4px 4px 0 var(--ink);
  transition: transform .08s, box-shadow .08s;
}
.convida:hover { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--ink); }
.convida:active { transform: translate(4px, 4px); box-shadow: 0 0 0 var(--ink); }
.convida svg { width: 16px; height: 14px; }
.credits { padding-block: 40px 56px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 18px; color: var(--ink-dim); font-size: .95rem; }
.credits a { color: var(--sap); }
@media (prefers-reduced-motion: reduce) { .convida { transition: none; } }
</style>
