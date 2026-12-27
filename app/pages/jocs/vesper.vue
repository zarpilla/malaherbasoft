<script setup lang="ts">
import { joc } from '~/data/jocs'
const j = joc('vesper')
useJoc(j, 'Un joc de naus en 3D: la Draga xucla l\'aire de les llunes, i la pilot nova ets tu.')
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
  { id: 'cantimplora', nom: 'Cantimplora', que: "La cisterna vella de l'Iri i la Vet, amb nou dipòsits al llom." },
  { id: 'rorqual', nom: 'Rorqual', que: 'Un buc vell ple de pedaços, que arrossega un tren de contenidors.', t2: true },
]

// Les de la Kessel: les quatre guardes, les que xuclen i les altres (models/blender/ de Vesper)
const kessel = [
  { id: 'draga', nom: 'Draga', que: "La més grossa: 480 metres, vuit dipòsits i un hangar ple de guardes. Xucla l'aire de les llunes." },
  { id: 'xucladora-mare', nom: 'Xucladora mare', que: "La que es beu l'aire de la Lluna Tèbia. Hi viu gent, a dins." },
  { id: 'xucladora', nom: 'Xucladora', que: "Grossa, lenta i amb un embut al davant. S'atura tapant-li la boca." },
  { id: 'guarda', nom: 'Sentinella', que: 'La guarda de cada dia: un dron sense cabina, amb un ull que et mira.' },
  { id: 'guarda-escarabat', nom: 'Escarabat de la Kessel', que: "Ràpida i fràgil. És la guarda que t'encalça." },
  { id: 'guarda-martell', nom: 'Martell', que: 'El cap de patrulla: un ull a cada punta. Hi veu de més lluny i aguanta més.' },
  { id: 'guarda-ariet', nom: 'Ariet', que: "La guarda pesant, amb pala de punxes i torreta. És lenta, però no s'aparta." },
  { id: 'trencalos', nom: 'Trencalòs', que: "Puja per sobre dels núvols i en xucla l'aigua des de dalt." },
  { id: 'tresorer', nom: 'Tresorer', que: 'El supercarguer blindat: porta els peatges que cobra la Kessel.', t2: true },
]
</script>

<template>
  <div>
  <section class="hero">
    <div class="wrap">
      <h1>Vesper <small>Dues temporades: Respira i El peatge</small></h1>
      <div>
        <p class="lema">La pilot nova acaba d'arribar. Ets tu.</p>
        <p>Un joc de naus en 3D al sistema de Vesper, quatre anys després d'Aigua Verne. Kessel S.A. té els drets de l'aire, i amb ells els núvols. Voles per la Confraria dels Fars, amb l'Iri i la Vet.</p>
        <JocBoto :joc="j" />
        <p class="nota">Gratis i al navegador, millor en un ordinador. Sense anuncis i sense haver de registrar-te. La partida es desa al navegador i, si vols, al teu compte.</p>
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
        <figure><a class="zoom" href="/img/vesper/far.webp"><img src="/img/vesper/far.webp" width="1280" height="720" loading="lazy" alt="La Bessona s'acosta al far de Ferrum, encès de color menta, entre Ferrum i l'Hèlix; l'Iri parla per la ràdio"></a><figcaption>La primera missió: aterrar al far de Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/sis.webp"><img src="/img/vesper/sis.webp" width="1280" height="720" loading="lazy" alt="La Bessona, aturada davant d'en Sis, un dron avariat, amb l'Estació Rovell i Ferrum al fons. En Sis diu: «Hola. Sóc Sis. Abans era D-6. M'han donat de baixa.»"></a><figcaption>En Sis, un dron de la Draga que demana ajuda. Tu decideixes què en fas.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/tebia.webp"><img src="/img/vesper/tebia.webp" width="1280" height="720" loading="lazy" alt="La Mula, carregada, baixa cap a la Lluna Tèbia mentre la xucladora mare en xucla l'aire amb un raig vermell; al darrere, l'Hèlix amb els anells"></a><figcaption>Amb la Mula plena d'aigua, cap a la Lluna Tèbia.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/guardes.webp"><img src="/img/vesper/guardes.webp" width="1280" height="720" loading="lazy" alt="Una Sentinella de la Kessel, un dron vermell amb quatre motors i un ull encès, il·lumina una roca amb la llanterna; al darrere, una altra guarda i la Draga"></a><figcaption>Les guardes busquen amb llanterna. Darrere d'una roca, no et veuen.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/draga-joc.webp"><img src="/img/vesper/draga-joc.webp" width="1280" height="720" loading="lazy" alt="La Bessona vola arran de la Draga: els dipòsits blaus amb les vàlvules grogues, l'hangar obert i la boca, que es beu la Lluna Grisa"></a><figcaption>Arran de la Draga, amb vuit vàlvules per obrir.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/drassana.webp"><img src="/img/vesper/drassana.webp" width="1280" height="720" loading="lazy" alt="La Bessona entra per la boca de la drassana de la Kessel, un túnel amb llums a les arestes, amb una guarda a sobre i les roques de l'Hèlix al costat"></a><figcaption>L'entrada de la drassana, on la Kessel fa les guardes.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>D'estació en estació</h2>
      <p class="text">Cada temporada és un viatge. A cada estació de la Confraria hi ha un hangar, un tauler d'encàrrecs, un simulador i la ràdio, on l'Iri, la Vet i la gent de l'estació et diuen el que passa. La nau es queda on l'aterres.</p>
      <div class="hangars">
        <figure class="big"><a class="zoom" href="/img/vesper/tauler.webp"><img src="/img/vesper/tauler.webp" width="1280" height="720" loading="lazy" alt="L'hangar de l'Estació Rovell dins del joc: la Bessona damunt de la plataforma, el tauler amb els encàrrecs «Aire en caixes» i «Respiradors», i la ràdio de l'estació"></a><figcaption>El tauler d'encàrrecs de l'Estació Rovell.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-moll7.webp"><img src="/img/vesper/hangar-moll7.webp" width="1280" height="720" loading="lazy" alt="L'hangar del Moll 7, amb la porta oberta a la pols de Terra-2, la Cantimplora a l'esquerra i dues persones lluny"></a><figcaption>Moll 7, a Terra-2. La base.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-rovell.webp"><img src="/img/vesper/hangar-rovell.webp" width="1280" height="720" loading="lazy" alt="El moll de l'Estació Rovell: plataformes amb llums, contenidors penjats i Ferrum per la finestra"></a><figcaption>L'Estació Rovell, a Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-beacon.webp"><img src="/img/vesper/hangar-beacon.webp" width="1280" height="720" loading="lazy" alt="La sala rodona del far de Ferrum: finestrals, una làmpada gran, plantes i una escala de cargol"></a><figcaption>El far de Ferrum.</figcaption></figure>
        <figure><a class="zoom" href="/img/vesper/hangar-vila.webp"><img src="/img/vesper/hangar-vila.webp" width="1280" height="720" loading="lazy" alt="Una vila de cúpules il·luminades en una plana grisa i boirosa, amb una plataforma d'aterratge"></a><figcaption>Alena, a la Lluna Tèbia.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="flota">
    <div class="wrap">
      <h2>Totes les naus</h2>
      <h3>La Confraria dels Fars</h3>
      <p class="text">No hi ha botiga. Les naus de cada estació són teves quan te'n guanyes la llicència al simulador, i els mòduls, fent missions. Cada mòdul es veu a la nau.</p>
      <ul>
        <li v-for="n in naus" :key="n.id"><a class="zoom" :href="`/img/vesper/nau-${n.id}.webp`"><img :src="`/img/vesper/nau-${n.id}.webp`" width="1280" height="720" loading="lazy" :alt="n.nom"></a><strong>{{ n.nom }} <small v-if="n.t2">Temporada 2</small></strong><span>{{ n.que }}</span></li>
      </ul>
      <h3 class="k">Kessel S.A.</h3>
      <p class="text">Granat, acer i un ull vermell. Les que et busquen, les que xuclen i les que fan diners.</p>
      <ul class="kessel">
        <li v-for="n in kessel" :key="n.id"><a class="zoom" :href="`/img/vesper/nau-${n.id}.webp`"><img :src="`/img/vesper/nau-${n.id}.webp`" width="1280" height="720" loading="lazy" :alt="n.nom"></a><strong>{{ n.nom }} <small v-if="n.t2">Temporada 2</small></strong><span>{{ n.que }}</span></li>
      </ul>
    </div>
  </section>

  <section>
    <div class="wrap">
      <dl class="meta">
        <div><dt>Tipus</dt><dd>Naus i exploració en 3D</dd></div>
        <div><dt>Temporades</dt><dd>2, «Respira» i «El peatge»</dd></div>
        <div><dt>Juga a</dt><dd>Navegador, millor a l'ordinador</dd></div>
        <div><dt>Idiomes</dt><dd>Català i anglès</dd></div>
        <div><dt>Preu</dt><dd>Gratis</dd></div>
      </dl>
      <div class="peu-joc"><JocBoto :joc="j" /></div>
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
.play {
  display: inline-flex; align-items: center; gap: 10px; margin-top: 20px;
  font: 700 1.15rem/1 var(--display); letter-spacing: .03em;
  background: var(--menta); color: var(--night); text-decoration: none;
  padding: 16px 24px; box-shadow: 4px 4px 0 var(--ink);
  transition: transform .08s, box-shadow .08s;
}
.play:hover { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--ink); }
.play:active { transform: translate(4px, 4px); box-shadow: 0 0 0 var(--ink); }
.play svg { width: 12px; height: 14px; }
@media (prefers-reduced-motion: reduce) { .play { transition: none; } }
.hero .nota { color: var(--ink-dim); font-size: .95rem; margin-top: 16px; }
.peu-joc { margin-top: 24px; }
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
.shots .big, .hangars .big { grid-column: 1 / -1; }
.shots img, .hangars img { border: 2px solid var(--line); aspect-ratio: 16/9; object-fit: cover; }

/* estacions */
.hangars { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }

/* flota */
.flota { background: #07051a; border-block: 2px solid var(--line); }
.flota ul { list-style: none; padding: 0; margin: 32px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px 16px; }
.flota ul.kessel { grid-template-columns: repeat(3, 1fr); }
.flota h3 { font: 600 1.6rem/1.2 var(--display); color: var(--menta); margin: 36px 0 0; }
.flota h3.k { color: #ff7a63; margin-top: 72px; }
.flota .kessel strong { color: #ff7a63; }
.flota small { display: inline-block; font: 500 .75rem/1 var(--display); color: var(--ink); border: 1px solid var(--ink-dim); padding: 4px 6px; margin-left: 6px; vertical-align: 2px; }
.flota img { aspect-ratio: 16/9; object-fit: cover; margin-bottom: 12px; }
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
  .flota ul, .flota ul.kessel { grid-template-columns: 1fr 1fr; }
}
}
</style>
