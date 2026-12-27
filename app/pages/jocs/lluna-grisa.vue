<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('lluna-grisa')
useJoc(j, 'L\'Iri i la Vet, per torns, en una lluna on la Kessel amaga aigua. Un joc d\'exploració en 3D, properament al navegador.')
useHead({ htmlAttrs: { class: 'p-lluna' } })
</script>

<template>
  <JocAventura :joc="j" :ample="['/img/lluna-grisa/vall.webp', '/img/lluna-grisa/vall-960.webp']" subtitol="Una història de Vesper" :banda-final="false">
  <section>
    <div class="wrap">
      <h2>Una fuita, i prou</h2>
      <p class="text">L'Iri obre el desguàs de la presa i el llac baixa de debò. Al joc triga dos minuts i mig; aquí, accelerat.</p>
      <figure class="cine">
        <video controls muted playsinline preload="none" poster="/img/lluna-grisa/llac.webp" width="1280" height="720" aria-label="L'Iri mou la palanca del desguàs, l'aigua surt per darrere de la presa i el llac baixa fins que apareix una porta que era sota l'aigua. Per la ràdio, la Vet li pregunta què ha fet, i ella diu que és una fuita">
          <source src="/img/lluna-grisa/llac.mp4?v=2" type="video/mp4">
        </video>
      </figure>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Un poble on no queda ningú</h2>
        <p class="text">Les cases són obertes i hi ha les coses tal com les van deixar. El poble va marxar, i a la Kessel en diuen «trasllat voluntari».</p>
        </div>
        <figure><a class="zoom" href="/img/llunagrisa-joc.webp"><img src="/img/llunagrisa-joc.webp" width="1280" height="720" loading="lazy" alt="L'Iri, sola a la plaça del poble buit, davant d'un cartell de Kessel S.A."></a><figcaption>La plaça. <q>Kessel S.A. recorda al personal que aquí no hi ha aigua.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>A rem, en bici i volant</h2>
      <p class="text">La vall és petita, però no s'hi va només a peu. Hi ha una bicicleta per a la carretera, una barca per al llac i, més endavant, una nau de la Kessel que algú haurà de pilotar.</p>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/lluna-grisa/barca.webp"><img src="/img/lluna-grisa/barca-1280.webp" srcset="/img/lluna-grisa/barca-1280.webp 1280w, /img/lluna-grisa/barca.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="L'Iri rema en una barca vella enmig del llac, davant de la presa, que porta KESSEL pintat en lletres vermelles"></a><figcaption>El llac. <q>Vet, d'on la treuen, tota aquesta?</q></figcaption></figure>
        <figure><a class="zoom" href="/img/lluna-grisa/bici.webp"><img src="/img/lluna-grisa/bici-1280.webp" width="1280" height="720" loading="lazy" alt="L'Iri passa en bicicleta per la plaça del poble, entre cases de colors i banderetes"></a><figcaption>La bici, amb la caixa de fruita al darrere.</figcaption></figure>
        <figure><a class="zoom" href="/img/lluna-grisa/guarda.webp"><img src="/img/lluna-grisa/guarda-1280.webp" width="1280" height="720" loading="lazy" alt="Una nau rodona de la Kessel, amb quatre motors, vola arran de l'aigua del llac cap al poble; al cel, dues anelles marquen el camí"></a><figcaption>La Guarda 3, arran de l'aigua.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <h2>Tal com ho van deixar</h2>
      <p class="text">A la cuina, les tasses encara són a taula. A l'escola, a la pissarra hi ha els deures per a dilluns.</p>
      <div class="gallery">
        <figure><a class="zoom" href="/img/lluna-grisa/cuina.webp"><img src="/img/lluna-grisa/cuina-1280.webp" width="1280" height="720" loading="lazy" alt="Una cuina vella de rajoles de colors, amb la taula parada, cadires de boga i una bomba d'aigua a la paret; l'Iri, a la porta, entre les tires de la cortina"></a><figcaption>La cuina, amb la bomba de l'aigua.</figcaption></figure>
        <figure><a class="zoom" href="/img/lluna-grisa/aula.webp"><img src="/img/lluna-grisa/aula-1280.webp" width="1280" height="720" loading="lazy" alt="L'Iri, a l'aula de l'escola, entre pupitres de fusta; a la pissarra, «Per dilluns: dibuixeu un riu»"></a><figcaption>L'escola. <q>Per dilluns: dibuixeu un riu.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/lluna-grisa/cabina.webp"><img src="/img/lluna-grisa/cabina.webp" width="1280" height="720" loading="lazy" alt="La Vet, en una cabina fosca de la Kessel; per la finestra es veu la lluna i el raig que hi baixa"></a><figcaption>La Vet, a dalt.</figcaption></figure>
        <div>
        <h2>Una a baix, l'altra a dalt</h2>
        <p class="text">Primer jugues amb l'Iri, sola i amagada a la vall. Després, amb la Vet, que ha de baixar per una ruta de la Kessel fent-se passar per qui no és. Cadascuna té la seva part i la seva manera de jugar, fins que es tornen a trobar.</p>
        <dl class="conversa">
          <dt>Iri</dt><dd>Vet, aquí hi ha algú.</dd>
          <dt>Vet</dt><dd>Doncs apaga els llums.</dd>
        </dl>
        </div>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <h2>La Vet, per fora</h2>
      <p class="text">L'aigua no s'acaba a la vall. La Vet la segueix fins a Nimbus, on surt a volar amb un vestit que no és seu, i fins a Cabal, fora de la vall, on ja no s'hi respira.</p>
      <figure class="cine">
        <video controls muted playsinline preload="none" poster="/img/lluna-grisa/nimbus-video.webp" width="1280" height="720" aria-label="La Vet, amb el vestit posat, agafada a una porta de l'estació per fora. Es deixa anar, veu que no cau i vola davant de Nimbus i per sota del rètol, que diu que era una estació meteorològica. Al final mira la lluna, on brilla una cosa">
          <source src="/img/lluna-grisa/nimbus.mp4" type="video/mp4">
        </video>
      </figure>
      <figure class="cine">
        <video controls muted playsinline preload="none" poster="/img/lluna-grisa/cabal-video.webp" width="1280" height="720" aria-label="La Vet camina entre dipòsits enormes mentre l'altaveu diu que no hi ha tempesta, i la pols ho tapa tot. Amb mascareta, ulleres i un llum, avança a les palpentes parlant amb l'Iri per la ràdio, s'atura quan passa una guarda amb un fanal i desapareix dins la pols">
          <source src="/img/lluna-grisa/cabal.mp4" type="video/mp4">
        </video>
      </figure>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/lluna-grisa/nimbus.webp"><img src="/img/lluna-grisa/nimbus-1280.webp" srcset="/img/lluna-grisa/nimbus-1280.webp 1280w, /img/lluna-grisa/nimbus.webp 1920w" sizes="(max-width: 1180px) 100vw, 1150px" width="1920" height="1080" loading="lazy" alt="La Vet flota a l'espai, d'esquena, amb un vestit blanc que porta el número 41; al davant, una estació en forma de roda amb glaç a dalt de tot, i a sota, la lluna grisa"></a><figcaption>Nimbus. El vestit és del 41; qui hi va a dins, no.</figcaption></figure>
        <figure><a class="zoom" href="/img/lluna-grisa/cabal.webp"><img src="/img/lluna-grisa/cabal-1280.webp" width="1280" height="720" loading="lazy" alt="La Vet, petita, camina per un pla de pols entre dipòsits enormes: un de fusta amb cèrcols i un de metall amb una ratlla blava"></a><figcaption>Cabal, el camp de dipòsits.</figcaption></figure>
        <figure><a class="zoom" href="/img/lluna-grisa/tempesta.webp"><img src="/img/lluna-grisa/tempesta-1280.webp" width="1280" height="720" loading="lazy" alt="La Vet, amb una mascareta i un llum, enmig d'una tempesta de pols que ho tapa tot"></a><figcaption>El mateix lloc, amb tempesta.</figcaption></figure>
      </div>
      <p class="text">Lluna Grisa és una història de <a href="/jocs/vesper/">Vesper</a>, com <a href="/jocs/cota-90/">Cota 90</a> i <a href="/jocs/orbital-aqua/">Orbital Aqua</a>. No cal haver-hi jugat.</p>
    </div>
  </section>
  </JocAventura>
</template>

<style>
/* 3D: les imatges no són de píxels */
html.p-lluna .hero img, html.p-lluna dialog img { image-rendering: auto; }
.cine { margin-top: 32px; }
.cine video { display: block; width: 100%; height: auto; aspect-ratio: 16/9; border: 2px solid var(--line); background: #000; }
</style>
