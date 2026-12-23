<script setup lang="ts">
import { jocs } from '~/data/jocs'
useHead({ title: 'Mala Herba Soft' })
useSeoMeta({
  description: 'Videojocs en català per jugar al navegador: aventures gràfiques gratuïtes, Vesper, un joc de naus, Verba, un joc de construir ciutats, Cota 90 i Orbital Aqua, dos jocs de trencaclosques, i, properament, Lluna Grisa.',
  // La targeta en compartir l'enllaç (WhatsApp, xarxes); la imatge és el logo i les portades dels jocs
  ogType: 'website',
  ogLocale: 'ca_ES',
  ogSiteName: 'Mala Herba Soft',
  ogTitle: 'Mala Herba Soft',
  ogDescription: 'Videojocs en català que creixen on no toca. Es juguen al navegador i són gratuïts.',
  ogUrl: 'https://malaherbasoft.cat/',
  ogImage: 'https://malaherbasoft.cat/img/og.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Mala Herba Soft: videojocs en català, amb les portades dels jocs',
  twitterCard: 'summary_large_image',
})
useHead({ htmlAttrs: { class: 'p-home' } })
</script>

<template>
  <div>
  <section class="hero">
    <div class="wrap">
      <h1>Videojocs en català que <em>creixen on no toca</em>.</h1>
      <p>Jocs amb humor, cor i alguna cosa a dir. Es juguen al navegador i són gratuïts.</p>
      <ul class="facts" aria-label="En resum">
        <li>11 jocs</li>
        <li>100% en català</li>
        <li>Gratuïts</li>
        <li>Sense anuncis</li>
      </ul>
    </div>
  </section>

  <section class="wrap games" id="jocs" aria-label="Jocs">
    <JocFitxa v-for="(j, i) in jocs" :key="j.slug" :joc="j" :primer="i === 0" />
  </section>

  <section class="manifest" id="qui">
    <div class="wrap">
      <h2>Com són els nostres jocs</h2>
      <ul>
        <li><div><strong>L'Iri i la Vet, cada cop en un altre món</strong><span>A les aventures gràfiques, les mateixes dues protagonistes en històries independents. Cada aventura es juga sola, però qui les juga totes hi troba picades d'ullet.</span></div></li>
        <li><div><strong>En català, de cap a peus</strong><span>Tots es juguen en català, i les aventures s'hi escriuen des del primer esborrany, no es tradueixen. Amb els girs, les bromes i els noms d'aquí.</span></div></li>
        <li><div><strong>Sense trampes</strong><span>Sense anuncis. Les aventures són gratuïtes, sense registre i sense galetes: només cal un navegador.</span></div></li>
        <li><div><strong>Amb alguna cosa a dir</strong><span>Treball, poder, diners i de qui són les coses. Ho expliquem rient, i les conclusions les treus tu.</span></div></li>
      </ul>
    </div>
  </section>
  </div>
</template>

<style>
:where(html.p-home) {
/* Layout: una sola nit pixelada; capçalera, tesi curta, els jocs com a "cartutxos" alternats, manifest i peu. Disseny fosc a propòsit. */
img { max-width: 100%; }
img.px { image-rendering: pixelated; display: block; width: 100%; max-width: 100%; height: auto; aspect-ratio: 16/9; object-fit: cover; }

/* tesi */
.hero { padding-block: 56px 40px; }
.hero h1 {
  font: 600 clamp(2.1rem, 5.6vw, 3.9rem)/1.05 var(--display);
  margin: 0; max-width: 17ch; text-wrap: balance;
}
.hero h1 em { font-style: normal; color: var(--sap); }
.hero p { color: var(--ink-dim); max-width: 56ch; margin: 22px 0 0; font-size: 1.15rem; }
.facts { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; padding: 0; list-style: none; }
.facts li { font: 500 .85rem/1 var(--display); letter-spacing: .04em; border: 2px solid var(--line); padding: 8px 12px; color: var(--ink); }

/* jocs */
.games { display: grid; gap: 112px; padding-block: 40px 80px; }
.game { display: grid; grid-template-columns: 1.25fr 1fr; gap: 36px; align-items: start; }
.game:nth-child(even) { grid-template-columns: 1fr 1.25fr; }
.game:nth-child(even) .shots { order: 2; }
.game > * { min-width: 0; }
.shots { display: grid; gap: 10px; }
.shots .cover { border: 3px solid var(--accent); box-shadow: 8px 8px 0 color-mix(in srgb, var(--accent) 35%, transparent); }
.shots .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.shots .row img { border: 2px solid var(--line); }
.shots a { display: block; }
.shots img { transition: filter .12s; }
.shots a:hover img { filter: brightness(1.12); }
.game img.suau { image-rendering: auto; } /* 3D, no és píxel */
.kind { font: 600 .8rem/1 var(--display); letter-spacing: .14em; text-transform: uppercase; color: var(--accent); margin: 0; }
.game h2 { font: 700 clamp(2rem, 4vw, 2.8rem)/1 var(--display); margin: 10px 0 12px; }
.game h2 a { color: inherit; text-decoration: none; }
.game h2 a:hover { color: var(--accent); }
.lema { font-style: italic; font-size: 1.2rem; line-height: 1.45; margin: 0 0 12px; border-left: 3px solid var(--accent); padding-left: 14px; }
.game p.desc { color: var(--ink-dim); line-height: 1.5; margin: 0 0 16px; max-width: 52ch; }
.meta { display: grid; grid-template-columns: auto 1fr; gap: 4px 16px; margin: 0 0 22px; font-size: .95rem; }
.meta dt { font: 500 .8rem/1.9 var(--display); color: var(--ink-dim); text-transform: uppercase; letter-spacing: .08em; }
.meta dd { margin: 0; }
.play {
  display: inline-flex; align-items: center; gap: 10px;
  font: 700 1.05rem/1 var(--display); letter-spacing: .03em;
  background: var(--accent); color: var(--night); text-decoration: none;
  padding: 14px 22px; box-shadow: 4px 4px 0 var(--ink);
  transition: transform .08s, box-shadow .08s;
}
.play:hover { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--ink); }
.play:active { transform: translate(4px, 4px); box-shadow: 0 0 0 var(--ink); }
.play svg { width: 12px; height: 14px; }
.play.ghost { background: none; color: var(--accent); box-shadow: inset 0 0 0 2px var(--accent); }
.play.ghost:hover { transform: none; background: color-mix(in srgb, var(--accent) 18%, transparent); }
.go { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
.soon { font: 600 1rem/1 var(--display); letter-spacing: .03em; color: var(--ink-dim); }

/* manifest */
.manifest { background: var(--night-2); border-block: 2px solid var(--line); }
.manifest .wrap { padding-block: 64px; display: grid; grid-template-columns: 1fr 1.6fr; gap: 40px; }
.manifest h2 { font: 600 clamp(1.7rem, 3.4vw, 2.3rem)/1.1 var(--display); margin: 0; text-wrap: balance; }
.manifest ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 22px; }
.manifest li { display: grid; grid-template-columns: 22px 1fr; gap: 14px; }
.manifest li::before { content: ""; width: 12px; height: 12px; margin-top: 7px; background: var(--sap); box-shadow: 6px -6px 0 -2px var(--sap); }
.manifest strong { display: block; font: 600 1.05rem/1.3 var(--display); margin-bottom: 4px; }
.manifest li span { color: var(--ink-dim); }

@media (max-width: 760px) {
  .game, .game:nth-child(even), .manifest .wrap { grid-template-columns: 1fr; }
  .game:nth-child(even) .shots { order: 0; }
  .hero { padding-block: 32px 24px; }
}
@media (prefers-reduced-motion: reduce) { .play, .shots img { transition: none; } }
}
</style>
