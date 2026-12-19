<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('orbital-aqua')
useJoc(j, 'L\'Iri i la Vet, en una estació on la gravetat es gira amb una palanca. Un joc de trencaclosques, properament al navegador.')
useHead({ htmlAttrs: { class: 'p-orbital' } })
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>El terra és on tu vols</h2>
        <p class="text">Estires una palanca i tota la sala li fa cas: tu, les caixes, les plataformes i l'aigua. El que era una paret massa alta ara és un camí.</p>
        </div>
        <figure><a class="zoom" href="/img/orbital-aqua/paret.webp"><img src="/img/orbital-aqua/paret.webp" width="1280" height="720" loading="lazy" alt="Amb la gravetat cap a la dreta, l'Iri s'està dreta damunt d'una paret i la Vet, vora el sostre, empeny una caixa"></a><figcaption>39. La paret. <q>I si la paret fos el terra?</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Una estació sencera</h2>
      <p class="text">Les 91 sales són totes al mateix mapa, a escala, i es passa de l'una a l'altra caminant. Si t'equivoques, vas enrere en el temps fins on vulguis. I si t'encalles, hi ha pistes.</p>
      <figure class="estacio"><a class="zoom" href="/img/orbital-aqua/estacio.webp"><img src="/img/orbital-aqua/estacio.webp" width="1920" height="1080" loading="lazy" alt="L'estació sencera, tallada pel mig, davant del planeta sec: dues ales i una tija de sales enceses i, a dalt, una part rodona que encara és a les fosques"></a><figcaption>L'estació sencera, amb la partida a la sala 41. El que encara no has fet surt apagat.</figcaption></figure>
      <div class="gallery">
        <figure><a class="zoom" href="/img/orbital-aqua/cau-amunt.webp"><img src="/img/orbital-aqua/cau-amunt.webp" width="1280" height="720" loading="lazy" alt="Amb la gravetat girada, la Vet és cap per avall i una plataforma rovellada ha caigut fins al sostre"></a><figcaption>8. Cau amunt. <q>Ja no torna. Però cap on cau, això sí que ho triem.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/orbitalaqua-joc.webp"><img src="/img/orbitalaqua-joc.webp" width="1280" height="720" loading="lazy" alt="La Vet camina pel sostre i empeny una caixa; per la finestra es veu el planeta sec"></a><figcaption>11. Pel sostre. <q>La caixa no passa la paret. Per dalt, potser sí.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/orbital-aqua/diposit.webp"><img src="/img/orbital-aqua/diposit.webp" width="1280" height="720" loading="lazy" alt="L'Iri i la Vet neden en un dipòsit ple d'aigua, amb una resclosa rodona a cada costat"></a><figcaption>54. El tap de dins. <q>Un raig que l'aigua no tapa. Però la plataforma sí.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/orbital-aqua/poc-pes.webp"><img src="/img/orbital-aqua/poc-pes.webp" width="1280" height="720" loading="lazy" alt="Una sala de llum verdosa on tot pesa poc; la Vet és al sostre, al costat d'una caixa de fusibles, i tres raigs vermells tallen el pas"></a><figcaption>66. El raig curt. <q>El raig de terra és curt. Amb poc pes, se salta.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/orbital-aqua/barres.webp"><img src="/img/orbital-aqua/barres.webp" width="1280" height="720" loading="lazy" alt="Una sala sencera: l'Iri és a l'esquerra, al costat de la palanca, i la Vet, a la dreta, dalt d'un sortint, vora la caixa"></a><figcaption>32. Per sobre del raig.</figcaption></figure>
        <div>
        <h2>Primer una, després dues</h2>
        <p class="text">La Vet comença sola. Quan arriba l'Iri, canvies de l'una a l'altra quan vols: l'Iri es penja de les barres i la Vet porta els fusibles.</p>
        <dl class="conversa">
          <dt>Iri</dt><dd>Jo hi passo penjada. Tu, pel sostre.</dd>
        </dl>
        </div>
      </div>
      <p class="text">Orbital Aqua és una història de <a href="/jocs/vesper/">Vesper</a>, com <a href="/jocs/resclosa-90/">Resclosa 90</a>. No cal haver-hi jugat.</p>
    </div>
  </section>
  </JocAventura>
</template>

<style>
/* 3D: les imatges no són de píxels */
html.p-orbital .hero img, html.p-orbital dialog img { image-rendering: auto; }
.p-orbital .estacio { margin: 28px 0 0; }
</style>
