<script setup lang="ts">
import { joc } from '~/data/jocs'
useJoc(joc('vesper'), 'Un joc de naus en 3D: la Draga xucla l\'aire de les llunes, i la pilot nova ets tu.')
useHead({ script: [{ src: '/vesper.js', tagPosition: 'bodyClose' }] })
useHead({ htmlAttrs: { class: 'p-vesper' } })

// La flota: les naus de les estacions de la Confraria (el que en diu el joc, vesper/README.md)
const naus = [
  { id: 'bessona', nom: 'Bessona', que: 'La de sempre: remolca i es defensa.' },
  { id: 'falzia', nom: 'Falzia', que: 'Ràpida, amb poc escut.' },
  { id: 'llavor', nom: 'Llavor', que: "Càpsula d'una plaça. Passa per les escletxes." },
  { id: 'mussol', nom: 'Mussol', que: 'Mat i fosca: et veuen de més a prop.' },
  { id: 'mula', nom: 'Mula', que: 'Sis contenidors de càrrega.' },
  { id: 'cigonya', nom: 'Cigonya', que: "Mèdica: cura l'escut de qui vola a prop." },
  { id: 'escarabat', nom: 'Escarabat', que: 'Remolcador: gairebé no frena.' },
  { id: 'corb', nom: 'Corb marí', que: "L'arrossegador de la Vet, amb torn i mànega." },
  { id: 'vespa', nom: 'Vespa', que: 'La que pica: apaga els motors, no destrueix.' },
  { id: 'tortuga', nom: 'Tortuga', que: "La nau gran: no cap a les plataformes, s'amarra a fora." },
]
</script>

<template>
  <div>
  <section class="hero">
    <div class="wrap">
      <h1>Vesper <small>Temporada 1 · Respira</small></h1>
      <div>
        <p class="lema">La pilot nova acaba d'arribar. Ets tu.</p>
        <p>Un joc de naus en 3D al sistema de Vesper, quatre anys després d'Aigua Verne. Kessel S.A. té els drets de l'aire, i amb ells els núvols. Voles per la Confraria dels Fars, amb l'Iri i la Vet.</p>
        <span class="soon">Properament</span>
      </div>
    </div>
    <img src="/img/vesper/surt.webp" width="1280" height="536" fetchpriority="high" alt="Una nau surt volant de l'hangar del Moll 7 amb els motors encesos, entre bastides, caixes i la pols daurada de Terra-2, i l'Iri i la Vet la segueixen amb la mirada">
  </section>

  <section>
    <div class="wrap">
      <h2>Quatre anys després</h2>
      <p class="text">Així comença el joc.</p>
      <figure class="cine">
        <video controls muted playsinline preload="none" poster="/img/vesper/moll.webp" width="1280" height="536" aria-label="La intro de Vesper: el sistema de Vesper, la Draga xuclant l'aire d'una lluna, l'hangar del Moll 7 i tres persones al moll">
          <source src="/img/vesper/intro.mp4" type="video/mp4">
          <track kind="subtitles" src="/img/vesper/intro.vtt" srclang="ca" label="Català" default>
        </video>
      </figure>
      <ol class="story">
        <li><img src="/img/vesper/sistema.webp" width="1280" height="536" loading="lazy" alt="El sol de Vesper, una lluna petita i la corba d'un planeta vermell"><p>Vesper. Quatre anys després.</p></li>
        <li><img src="/img/vesper/lluna.webp" width="1280" height="536" loading="lazy" alt="La Draga, petita al fons, xucla un raig d'aire blavós d'una lluna"><p>«L'aigua ja és el passat», va dir la Kessel. «L'aire és el futur.»</p></li>
        <li><img src="/img/vesper/draga.webp" width="1280" height="536" loading="lazy" alt="La Draga de prop: una nau llarga i vermella, amb dipòsits rodons i quatre motors encesos"><p>La Draga xucla l'aire de les llunes, se'n queda l'aigua i llença la resta. Allà ja no plou.</p></li>
        <li><img src="/img/vesper/moll.webp" width="1280" height="536" loading="lazy" alt="L'hangar del Moll 7, amb la porta oberta a la pols de Terra-2: la Cantimplora penjada, una nau petita a la plataforma i dues persones al costat"><p>Terra-2. Moll 7. Aquí la Confraria dels Fars arregla naus amb el que pot.</p></li>
        <li><img src="/img/vesper/dues.webp" width="1280" height="536" loading="lazy" alt="Al Moll 7, l'Iri i la Vet parlen al costat de la plataforma de la Bessona, sota la Cantimplora; pel fons de l'hangar, algú entra caminant"><p>L'Iri i la Vet ja no porten aigua. Ara volen per la Confraria.</p></li>
        <li><img src="/img/vesper/tres.webp" width="1280" height="536" loading="lazy" alt="El moll de més a prop: la pilot nova ja ha arribat on són l'Iri i la Vet, davant de la Bessona"><p>La pilot nova acaba d'arribar. Ets tu.</p></li>
      </ol>
    </div>
  </section>

  <section class="vol">
    <div class="wrap">
      <h2>Volar, atracar, fugir entre roques</h2>
      <p class="text">Vol lliure en 3D, amb ratolí i teclat o amb comandament. Les missions són de rescat, de remolc, de portar càrrega i de sabotejar la Draga. No disparem mai primer contra ningú: si una guarda de Kessel S.A. et dispara, et pots defensar, i una guarda tocada no explota, s'avaria i se'n va. En algunes missions sí que cal disparar, però a les màquines: antenes, hangars i bombes.</p>
      <div class="shots">
        <figure class="big"><a class="zoom" href="/img/vesper/sistema-joc.webp"><img src="/img/vesper/sistema-joc.webp" width="1280" height="720" loading="lazy" alt="Partida a Vesper: la Bessona vola pel cinturó de roques entre Ferrum, un planeta vermell amb l'Estació Rovell, i l'Hèlix, un planeta ratllat amb anells i la Lluna Tèbia al davant"></a><figcaption>De viatge pel cinturó de Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/manega.webp"><img src="/img/vesper/manega.webp" width="1280" height="720" loading="lazy" alt="La Bessona, acoblada en ple vol a la mànega de repostatge de la Cantimplora, sobre Ferrum, amb l'Estació Rovell al fons"></a><figcaption>A la Cantimplora no s'hi entra: s'hi reposta, amb la mànega.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/anells.webp"><img src="/img/vesper/anells.webp" width="1280" height="720" loading="lazy" alt="La nau passa pel passadís d'anells de llum cap a la boca del moll de l'Estació Rovell, entre boies verdes i vermelles, amb Ferrum al fons"></a><figcaption>El moll de Rovell, pel passadís d'anells.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>D'estació en estació</h2>
      <p class="text">La temporada és un viatge. A cada estació de la Confraria hi ha un hangar, un tauler d'encàrrecs, un simulador i la ràdio, on l'Iri, la Vet i la gent de l'estació et diuen el que passa. La nau es queda on l'aterres.</p>
      <div class="hangars">
        <figure><a class="zoom" href="/img/vesper/hangar-moll7.webp"><img src="/img/vesper/hangar-moll7.webp" width="1280" height="720" loading="lazy" alt="L'hangar del Moll 7, amb la porta oberta a la pols de Terra-2, la Cantimplora a l'esquerra i dues persones lluny"></a><figcaption>Moll 7, a Terra-2. La base.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-rovell.webp"><img src="/img/vesper/hangar-rovell.webp" width="1280" height="720" loading="lazy" alt="El moll de l'Estació Rovell: plataformes amb llums, contenidors penjats i Ferrum per la finestra"></a><figcaption>L'Estació Rovell, a Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-beacon.webp"><img src="/img/vesper/hangar-beacon.webp" width="1280" height="720" loading="lazy" alt="La sala rodona del far de Ferrum: finestrals, una làmpada gran, plantes i una escala de cargol"></a><figcaption>El far de Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-vila.webp"><img src="/img/vesper/hangar-vila.webp" width="1280" height="720" loading="lazy" alt="Una vila de cúpules il·luminades en una plana grisa i boirosa, amb una plataforma d'aterratge"></a><figcaption>Alena, a la Lluna Tèbia.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="flota">
    <div class="wrap">
      <h2>La flota</h2>
      <p class="text">No hi ha botiga. Les naus de cada estació són teves quan te'n guanyes la llicència al simulador, i els mòduls, fent missions. Cada mòdul es veu a la nau.</p>
      <ul>
        <li v-for="n in naus" :key="n.id"><img :src="`/img/vesper/nau-${n.id}.webp`" width="640" height="360" loading="lazy" :alt="`La ${n.nom}`"><strong>{{ n.nom }}</strong><span>{{ n.que }}</span></li>
      </ul>
    </div>
  </section>

  <section>
    <div class="wrap">
      <dl class="meta">
        <div><dt>Tipus</dt><dd>Naus i exploració en 3D</dd></div>
        <div><dt>Temporada</dt><dd>1, «Respira»</dd></div>
        <div><dt>Juga a</dt><dd>Navegador, ordinador</dd></div>
        <div><dt>Quan</dt><dd>Properament</dd></div>
      </dl>
    </div>
  </section>

  <AltresJocs slug="vesper" />

    <CapturaDialeg />
  </div>
</template>

<style>
:where(html.p-vesper) {
/* Vesper: els renders manen. Mateixa nit i lletres que la home; la menta és la de la interfície del joc. */
--menta: #7ef0d0;
--pols: #e9b98c;
body { overflow-x: hidden; }
img { display: block; width: 100%; height: auto; }
h1, h2 { font-family: var(--display); text-wrap: balance; margin: 0; }
h2 { font-weight: 600; font-size: clamp(1.8rem, 4vw, 2.7rem); line-height: 1.1; }
.text { color: var(--ink-dim); max-width: 62ch; margin: 14px 0 0; }
figure { margin: 0; }
figcaption { color: var(--ink-dim); font-size: .95rem; line-height: 1.45; margin-top: 10px; }
section { padding-block: 72px; }
a.zoom { display: block; cursor: zoom-in; }

/* portada */
.hero { padding-block: 28px 0; position: relative; background: linear-gradient(var(--night) 40%, #2a1d18); }
.hero .wrap { display: grid; grid-template-columns: auto 1fr; gap: 12px 56px; align-items: end; position: relative; z-index: 1; }
.hero h1 { font-weight: 700; font-size: clamp(4rem, 12vw, 8.5rem); line-height: .85; letter-spacing: .04em; }
.hero h1 small { display: block; font-weight: 500; font-size: .25em; line-height: 1.2; letter-spacing: .02em; color: var(--menta); margin-top: .5em; }
.hero p { margin: 0; max-width: 48ch; font-size: 1.15rem; line-height: 1.5; }
.hero .lema { font-style: italic; font-size: 1.3rem; margin-bottom: 8px; }
.soon { display: inline-block; font: 700 1rem/1 var(--display); color: var(--menta); border: 2px dashed var(--menta); padding: 10px 16px; margin-top: 16px; }
.hero > img { margin-top: -24px; aspect-ratio: 1280/536; object-fit: cover; -webkit-mask-image: linear-gradient(transparent, #000 22%); mask-image: linear-gradient(transparent, #000 22%); }

/* intro */
.cine { margin-top: 32px; }
.cine video { display: block; width: 100%; height: auto; aspect-ratio: 1280/536; border: 2px solid var(--line); background: #000; }
.cine video::cue { font-family: var(--body); background: rgb(0 0 0 / .6); }
.story { list-style: none; padding: 0; margin: 24px 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px 16px; }
.story img { border: 2px solid var(--line); }
.story p { margin: 10px 0 0; font-size: .98rem; line-height: 1.45; }

/* vol */
.vol { background: var(--night-2); border-block: 2px solid var(--line); }
.shots { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }
.shots .big { grid-column: 1 / -1; }
.shots img, .hangars img { border: 2px solid var(--line); aspect-ratio: 16/9; object-fit: cover; }

/* estacions */
.hangars { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }

/* flota */
.flota { background: #07051a; border-block: 2px solid var(--line); }
.flota ul { list-style: none; padding: 0; margin: 32px 0 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px 16px; }
.flota img { aspect-ratio: 16/9; object-fit: cover; transform: scale(1.25); margin-bottom: 14px; }
.flota li { overflow: hidden; }
.flota strong { display: block; font: 600 1.15rem/1.2 var(--display); color: var(--menta); }
.flota span { display: block; color: var(--ink-dim); font-size: .92rem; line-height: 1.4; margin-top: 4px; }

.altres { border-top: 2px solid var(--line); }

.meta { display: flex; flex-wrap: wrap; gap: 20px 56px; margin: 0; }
.meta dt { font: 500 .85rem/1.8 var(--display); color: var(--ink-dim); }
.meta dd { margin: 0; font-size: 1.1rem; }

@media (max-width: 900px) {
  .story { grid-template-columns: 1fr 1fr; }
  .flota ul { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 760px) {
  section { padding-block: 52px; }
  .hero { padding-block: 12px 0; }
  .hero .wrap, .shots, .hangars, .story { grid-template-columns: 1fr; }
  .hero > img { aspect-ratio: 4/3; }
  .flota ul { grid-template-columns: 1fr 1fr; }
}
}
</style>
