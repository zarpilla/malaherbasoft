<script setup lang="ts">
import { joc } from '~/data/jocs'
useJoc(joc('verba'), 'Un joc de construir ciutats on no col·loques blocs: els demanes.')
useHead({ script: [{ src: '/verba.js', tagPosition: 'bodyClose' }] })
useHead({ htmlAttrs: { class: 'p-verba' } })
</script>

<template>
  <div>
  <section class="hero">
    <div class="wrap">
      <h1>Verba <small>Ningú enrere</small></h1>
      <div>
        <p class="lema">Al principi era el Verb. Ara et toca a tu.</p>
        <p>Un joc de construir ciutats on no col·loques blocs: els demanes, parlant o escrivint. Hi ha una illa petita enmig del Llim, el mar gris en què s'ha desfet el món, i una ciutat per fer.</p>
        <span class="soon">Properament</span>
      </div>
    </div>
    <img src="/img/verba/llac.webp" srcset="/img/verba/llac-960.webp 960w, /img/verba/llac.webp 1920w" sizes="100vw" width="1920" height="1080" fetchpriority="high" alt="Una ciutat de vòxels al voltant d'un llac, amb arbres a la riba, barques i un passeig arbrat que el travessa; al fons, torres entre la boira">
  </section>

  <section>
    <div class="wrap">
      <h2>Ho dius, i es construeix</h2>
      <p class="text">L'Artífex és una IA constructora més vella que el Llim. T'escolta, t'ensenya a l'illa què farà i què costa, i no toca res fins que li dius que sí. Si demanes una cosa que no és al catàleg, la dibuixa.</p>
      <div class="pair">
        <figure>
          <a class="zoom" href="/img/verba/ordre.webp"><img src="/img/verba/ordre-960.webp" srcset="/img/verba/ordre-960.webp 960w, /img/verba/ordre.webp 1600w" sizes="(max-width: 760px) 100vw, 570px" width="1600" height="900" loading="lazy" alt="Partida a Verba: al xat, l'ordre «fes una escultura de un drac al costat de la plaça»; a l'illa, l'edifici en filferro taronja, i a la dreta el pla amb el cost i els botons Confirma, Modifica i Cancel·la"></a>
          <figcaption>Dia 77. <q>Fes una escultura d'un drac al costat de la plaça.</q> En taronja, el que s'hi farà.</figcaption>
        </figure>
        <figure>
          <a class="zoom" href="/img/verba/drac.webp"><img src="/img/verba/drac-960.webp" srcset="/img/verba/drac-960.webp 960w, /img/verba/drac.webp 1600w" sizes="(max-width: 760px) 100vw, 570px" width="1600" height="900" loading="lazy" alt="La mateixa illa més endavant, ja un poble: l'escultura del drac feta, al costat de la plaça, que ara es diu Plaça del Drac; al xat, l'Artífex explica tres ruïnes"></a>
          <figcaption>Dia 256. El drac hi és, i la plaça ja es diu Plaça del Drac.</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="grow">
    <div class="wrap">
      <h2>De quatre cases a una ciutat enorme</h2>
      <p class="text">El mateix lloc de la mateixa illa. Les cases creixen soles quan la gent hi viu bé, i la ciutat no canvia d'època si deixa algú enrere.</p>
      <fieldset>
        <legend>Habitants de la ciutat</legend>
        <input type="radio" name="c" id="c1" checked><input type="radio" name="c" id="c2"><input type="radio" name="c" id="c3"><input type="radio" name="c" id="c4"><input type="radio" name="c" id="c5"><input type="radio" name="c" id="c6"><input type="radio" name="c" id="c7">
        <div class="stage">
          <img src="/img/verba/creix-1.webp" srcset="/img/verba/creix-1-960.webp 960w, /img/verba/creix-1.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Assentament: una plaça, una cruïlla i unes quantes cases entre prats">
          <img src="/img/verba/creix-2.webp" srcset="/img/verba/creix-2-960.webp 960w, /img/verba/creix-2.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Poble: cases de teulada vermella, centres de salut, escoles i plaques solars">
          <img src="/img/verba/creix-3.webp" srcset="/img/verba/creix-3-960.webp 960w, /img/verba/creix-3.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Vila: els primers blocs de pisos i l'illa que s'eixampla al fons">
          <img src="/img/verba/creix-4.webp" srcset="/img/verba/creix-4-960.webp 960w, /img/verba/creix-4.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Metròpoli: blocs i torres fins a la costa, amb un riu i un llac">
          <img src="/img/verba/creix-5.webp" srcset="/img/verba/creix-5-960.webp 960w, /img/verba/creix-5.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Metròpoli: la ciutat omple tot l'horitzó">
          <img src="/img/verba/creix-6.webp" srcset="/img/verba/creix-6-960.webp 960w, /img/verba/creix-6.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Ecòpolis: més blocs i més arbres entre els carrers">
          <img src="/img/verba/creix-7.webp" srcset="/img/verba/creix-7-960.webp 960w, /img/verba/creix-7.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="Simbiòpolis: gratacels al fons i el mateix riu al mig">
        </div>
        <div class="steps">
          <label for="c1">30 <small>Assentament</small></label>
          <label for="c2">300 <small>Poble</small></label>
          <label for="c3">1.000 <small>Vila</small></label>
          <label for="c4">10.000 <small>Metròpoli</small></label>
          <label for="c5">50.000 <small>Metròpoli</small></label>
          <label for="c6">150.000 <small>Ecòpolis</small></label>
          <label for="c7">450.000 <small>Simbiòpolis</small></label>
        </div>
      </fieldset>
      <h3>Tres illes que creixen, en mig minut</h3>
      <fieldset class="films">
        <legend>Quina ciutat es veu créixer</legend>
        <input type="radio" name="v" id="v1" checked><input type="radio" name="v" id="v2"><input type="radio" name="v" id="v3">
        <div class="steps">
          <label for="v1">El cargol <small>451.000 habitants</small></label>
          <label for="v2">Els canals <small>371.000 habitants</small></label>
          <label for="v3">La rodona <small>54.000 habitants</small></label>
        </div>
        <div class="reel">
          <figure class="wide">
            <video controls muted playsinline preload="none" poster="/img/verba/timelapse-cargol.webp" width="1280" height="720" aria-label="Una illa buida de 32 per 32 caselles que creix en espiral, amb un riu i un bosc que fan la volta cap enfora, fins a ser una ciutat plena de torres amb forma de cargol; al final es veu sencera des de dalt">
              <source src="/img/verba/timelapse-cargol.mp4" type="video/mp4">
            </video>
            <figcaption>La ciutat del cargol: 1.670 dies, de l'illa buida a més de 451.000 habitants.</figcaption>
          </figure>
          <figure class="wide">
            <video controls muted playsinline preload="none" poster="/img/verba/timelapse-canals.webp" width="1280" height="720" aria-label="Una illa buida de 32 per 32 caselles que creix fins a ser una ciutat de canals plena de torres">
              <source src="/img/verba/timelapse-canals.mp4" type="video/mp4">
            </video>
            <figcaption>La ciutat dels canals: 1.500 dies, de l'illa buida a més de 371.000 habitants.</figcaption>
          </figure>
          <figure class="wide">
            <video controls muted playsinline preload="none" poster="/img/verba/timelapse.webp" width="1280" height="720" aria-label="Una illa buida de 32 per 32 caselles que es va fent gran i s'omple de barris, boscos, rius i fàbriques fins a ser una ciutat rodona">
              <source src="/img/verba/timelapse.mp4" type="video/mp4">
            </video>
            <figcaption>La ciutat rodona: 1.764 dies, de l'illa buida a més de 54.000 habitants.</figcaption>
          </figure>
        </div>
      </fieldset>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Que ningú quedi enrere</h2>
      <p class="text">No hi ha policia ni guerres, i no es guanya acumulant. La ciutat es mesura per com viu la gent que hi viu pitjor: aigua, energia, salut, escola i una vida que valgui la pena. Quan alguna cosa falla, ho diu un veí amb nom.</p>
      <figure class="wide">
        <a class="zoom" href="/img/verba/hud.webp"><img src="/img/verba/hud-960.webp" srcset="/img/verba/hud-960.webp 960w, /img/verba/hud.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="El joc amb la interfície: a dalt, els recursos, 51.073 habitants i «Ningú enrere 86%, objectiu 90%»; a l'esquerra, les obres de l'Artífex i un missatge d'en Pau que demana un cafè"></a>
        <figcaption>Una ciutat de 51.073 habitants. Ningú enrere: 86%, i l'objectiu és el 90%. En Pau està bé, però somia <q>un cafè on el carrer es pugui trobar</q>.</figcaption>
      </figure>
    </div>
  </section>

  <section style="padding-top:0">
    <div class="wrap">
      <h2>Passeja-t'hi</h2>
    </div>
    <div class="gallery">
      <figure class="full"><a class="zoom" href="/img/verba/metropoli.webp"><img src="/img/verba/metropoli-960.webp" srcset="/img/verba/metropoli-960.webp 960w, /img/verba/metropoli.webp 1920w" sizes="100vw" width="1920" height="1080" loading="lazy" alt="Una gran ciutat des de l'aire, amb un riu que la travessa, dos llacs, bosc i indústria al fons"></a><figcaption>Dos-cents mil habitants, un riu i dos llacs.</figcaption></figure>
      <figure class="big"><a class="zoom" href="/img/verba/poble.webp"><img src="/img/verba/poble-960.webp" width="960" height="540" loading="lazy" alt="Cases de teulada de terracota al voltant d'una plaça amb font, vora el Llim"></a><figcaption>El nucli antic, quan era tot el poble.</figcaption></figure>
      <figure class="big"><a class="zoom" href="/img/verba/ponts.webp"><img src="/img/verba/ponts-960.webp" width="960" height="600" loading="lazy" alt="Cinc ponts seguits sobre un riu: un de penjant vermell, dos de blancs amb cables, un de gelosia i un d'arc"></a><figcaption>Cinc ponts demanats a l'Artífex, cadascun d'un estil.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/port.webp"><img src="/img/verba/port-960.webp" width="960" height="540" loading="lazy" alt="Barri de torres blanques i blaves amb cobertes verdes"></a><figcaption>El barri del port.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/canal.webp"><img src="/img/verba/canal-960.webp" width="960" height="540" loading="lazy" alt="Un canal amb molls de fusta entre arbres i un carril bici vermell"></a><figcaption>El canal, dins del bosc.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/riu.webp"><img src="/img/verba/riu-960.webp" width="960" height="540" loading="lazy" alt="Torres i tallers a la vora del riu a la tarda"></a><figcaption>Tallers i torres vora el riu.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/vila.webp"><img src="/img/verba/vila-960.webp" width="960" height="540" loading="lazy" alt="Barri amb cobertes verdes, parcs i un bosc"></a><figcaption>La vila, amb cobertes verdes.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/industria.webp"><img src="/img/verba/industria-960.webp" width="960" height="540" loading="lazy" alt="Fàbriques de maó entre prats, separades dels pisos per una franja de bosc"></a><figcaption>La indústria, darrere del bosc.</figcaption></figure>
      <figure><a class="zoom" href="/img/verba/gratacels.webp"><img src="/img/verba/gratacels-960.webp" width="960" height="540" loading="lazy" alt="Gratacels clars i torres de fusta amb balcons verds"></a><figcaption>Els gratacels, a tocar.</figcaption></figure>
      <figure class="full"><a class="zoom" href="/img/verba/costa.webp"><img src="/img/verba/costa-960.webp" srcset="/img/verba/costa-960.webp 960w, /img/verba/costa.webp 1920w" sizes="100vw" width="1920" height="1080" loading="lazy" alt="La costa d'una ciutat de 350.000 habitants: una filera d'arbres, el Llim i torres fins a l'horitzó"></a><figcaption>On s'acaba la ciutat comença el Llim.</figcaption></figure>
    </div>
  </section>

  <section style="padding-top:0">
    <div class="wrap">
      <h2>Tres mirades</h2>
      <p class="text">La mateixa ciutat es pot veure de tres maneres.</p>
      <div class="styles">
        <figure><a class="zoom" href="/img/verba/dia.webp"><img src="/img/verba/dia-960.webp" width="960" height="540" loading="lazy" alt="La ciutat a la llum de la tarda, amb colors càlids"></a><figcaption><strong>Diorama mediterrani</strong>Calç, terracota i llum de tarda.</figcaption></figure>
        <figure><a class="zoom" href="/img/verba/planol.webp"><img src="/img/verba/planol-960.webp" width="960" height="540" loading="lazy" alt="La ciutat dibuixada en blau, com un plànol"></a><figcaption><strong>Plànol viu</strong>La ciutat com un plànol blau.</figcaption></figure>
        <figure><a class="zoom" href="/img/verba/neo.webp"><img src="/img/verba/neo-960.webp" width="960" height="540" loading="lazy" alt="La ciutat de nit, amb les finestres enceses i llums violetes"></a><figcaption><strong>Neó del Vel</strong>De nit, amb les finestres enceses.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="llim">
    <div class="wrap">
      <h2>L'illa la fas tu</h2>
      <p class="text">Comences amb un tros de terra i una plaça. La resta la guanyes al Llim. De tant en tant, amb la terra nova surt una ruïna: la pots restaurar, desmuntar o deixar tal com és.</p>
    </div>
    <img src="/img/verba/illa.webp" srcset="/img/verba/illa-960.webp 960w, /img/verba/illa.webp 1920w" sizes="100vw" width="1920" height="1080" loading="lazy" alt="Tota l'illa des de l'aire: una ciutat de 60.000 habitants envoltada pel Llim, un mar gris violaci">
  </section>

  <section>
    <div class="wrap">
      <dl class="meta">
        <div><dt>Tipus</dt><dd>Construcció de ciutats</dd></div>
        <div><dt>Juga a</dt><dd>Navegador, ordinador</dd></div>
        <div><dt>Llengües</dt><dd>Català, castellà i anglès</dd></div>
        <div><dt>Quan</dt><dd>Properament</dd></div>
      </dl>
    </div>
  </section>

  <AltresJocs slug="verba" />

    <CapturaDialeg />
  </div>
</template>

<style>
:where(html.p-verba) {
/* Verba: les captures manen. Mateixa nit i lletres que la home; el lila és el de Verba, i la secció de l'illa agafa el color del Llim. */
--ample: 1180px; --veil: #b79be8;
body { overflow-x: hidden; }
img { display: block; width: 100%; height: auto; }
h1, h2 { font-family: var(--display); text-wrap: balance; margin: 0; }
h2 { font-weight: 600; font-size: clamp(1.8rem, 4vw, 2.7rem); line-height: 1.1; }
.text { color: var(--ink-dim); max-width: 60ch; margin: 14px 0 0; }
figure { margin: 0; }
figcaption { color: var(--ink-dim); font-size: .95rem; line-height: 1.45; margin-top: 10px; }
section { padding-block: 72px; }

/* portada */
.hero { padding-block: 28px 0; position: relative; }
.hero .wrap { display: grid; grid-template-columns: auto 1fr; gap: 12px 56px; align-items: end; position: relative; z-index: 1; }
.hero h1 { font-weight: 700; font-size: clamp(4rem, 12vw, 8.5rem); line-height: .85; letter-spacing: .04em; }
.hero h1 small { display: block; font-weight: 500; font-size: .27em; line-height: 1.2; letter-spacing: .02em; color: var(--veil); margin-top: .5em; }
.hero p { margin: 0; max-width: 46ch; font-size: 1.15rem; line-height: 1.5; }
.hero .lema { font-style: italic; font-size: 1.3rem; margin-bottom: 8px; }
.soon { display: inline-block; font: 700 1rem/1 var(--display); color: var(--veil); border: 2px dashed var(--veil); padding: 10px 16px; margin-top: 16px; }
.hero > img { margin-top: -24px; aspect-ratio: 16/8; object-fit: cover; object-position: 50% 70%; -webkit-mask-image: linear-gradient(transparent, #000 22%); mask-image: linear-gradient(transparent, #000 22%); }

/* ordre i resultat */
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 32px; }
.pair img, .stage, .wide img, .styles img { border: 2px solid var(--line); }
q { quotes: "«" "»"; color: var(--ink); font-style: italic; }

/* creixement */
.grow { background: var(--night-2); border-block: 2px solid var(--line); }
.grow fieldset { border: 0; padding: 0; margin: 32px 0 0; min-width: 0; }
.grow legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.grow input { position: absolute; opacity: 0; pointer-events: none; }
.stage { display: grid; overflow: hidden; background: var(--night); }
.stage img { grid-area: 1/1; opacity: 0; transition: opacity .5s; }
.steps { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; margin-top: 12px; }
.steps label { display: block; cursor: pointer; padding: 12px 6px; text-align: center; border: 2px solid var(--line); font: 700 1.05rem/1.2 var(--body); }
.steps label small { display: block; font: 400 .85rem/1.3 var(--body); color: var(--ink-dim); margin-top: 3px; }
.steps label:hover { border-color: var(--veil); }
#c1:checked ~ .stage img:nth-child(1), #c2:checked ~ .stage img:nth-child(2), #c3:checked ~ .stage img:nth-child(3), #c4:checked ~ .stage img:nth-child(4),
#c5:checked ~ .stage img:nth-child(5), #c6:checked ~ .stage img:nth-child(6), #c7:checked ~ .stage img:nth-child(7) { opacity: 1; }
#c1:checked ~ .steps [for=c1], #c2:checked ~ .steps [for=c2], #c3:checked ~ .steps [for=c3], #c4:checked ~ .steps [for=c4],
#c5:checked ~ .steps [for=c5], #c6:checked ~ .steps [for=c6], #c7:checked ~ .steps [for=c7] { background: var(--veil); border-color: var(--veil); color: var(--night); }
#c1:checked ~ .steps [for=c1] small, #c2:checked ~ .steps [for=c2] small, #c3:checked ~ .steps [for=c3] small, #c4:checked ~ .steps [for=c4] small,
#c5:checked ~ .steps [for=c5] small, #c6:checked ~ .steps [for=c6] small, #c7:checked ~ .steps [for=c7] small { color: var(--night); }
.grow input:focus-visible ~ .steps { outline: 2px solid var(--sap); outline-offset: 4px; }

.grow h3 { margin: 56px 0 0; font: 600 clamp(1.35rem, 2.6vw, 1.8rem)/1.15 var(--display); text-wrap: balance; }
.grow h3 + fieldset { margin-top: 20px; }
.films .steps { grid-template-columns: repeat(3, 1fr); margin-top: 0; }
.films .wide { display: none; margin-top: 12px; }
#v1:checked ~ .reel figure:nth-child(1), #v2:checked ~ .reel figure:nth-child(2), #v3:checked ~ .reel figure:nth-child(3) { display: block; }
#v1:checked ~ .steps [for=v1], #v2:checked ~ .steps [for=v2], #v3:checked ~ .steps [for=v3] { background: var(--veil); border-color: var(--veil); color: var(--night); }
#v1:checked ~ .steps [for=v1] small, #v2:checked ~ .steps [for=v2] small, #v3:checked ~ .steps [for=v3] small { color: var(--night); }
.wide { margin-top: 32px; }
.wide video { display: block; width: 100%; height: auto; aspect-ratio: 16/9; border: 2px solid var(--line); background: var(--night); }

/* galeria */
.gallery { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-top: 32px; padding-inline: max(10px, env(safe-area-inset-left, 0px)); max-width: 1800px; margin-inline: auto; }
.gallery figure { grid-column: span 2; }
.gallery .big { grid-column: span 3; }
.gallery .full { grid-column: 1 / -1; }
.gallery img { aspect-ratio: 16/9; object-fit: cover; }
.gallery .full img { aspect-ratio: 21/9; object-position: 50% 100%; }
.gallery figcaption { margin: 6px 2px 12px; }
a.zoom { display: block; cursor: zoom-in; }

.styles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 32px; }
.styles strong { display: block; color: var(--ink); font: 600 1.1rem/1.3 var(--display); }

.altres { border-top: 2px solid var(--line); }

.llim { background: #15131f linear-gradient(#15131f, #7f6569 60%); padding-bottom: 0; }
.llim .text { color: #d8d0dc; }
.llim > img { margin-top: 20px; -webkit-mask-image: linear-gradient(transparent, #000 18%); mask-image: linear-gradient(transparent, #000 18%); }

.meta { display: flex; flex-wrap: wrap; gap: 20px 56px; margin: 0; }
.meta dt { font: 500 .85rem/1.8 var(--display); color: var(--ink-dim); }
.meta dd { margin: 0; font-size: 1.1rem; }


@media (max-width: 760px) {
  section { padding-block: 52px; }
  .hero { padding-block: 12px 0; }
  .hero .wrap, .pair, .styles { grid-template-columns: 1fr; }
  .hero > img { aspect-ratio: 4/3; }
  .gallery { grid-template-columns: 1fr; }
  .gallery figure, .gallery .big { grid-column: 1 / -1; }
  .gallery .full img { aspect-ratio: 16/9; }
  .steps { display: flex; overflow-x: auto; padding-bottom: 8px; }
  .steps label { flex: 0 0 112px; }
  .films .steps { display: grid; padding-bottom: 0; }
}
@media (prefers-reduced-motion: reduce) { .stage img { transition: none; } }
}
</style>
