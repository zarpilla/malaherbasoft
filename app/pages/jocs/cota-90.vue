<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('cota-90')
useJoc(j, 'L\'Iri i la Vet entren en una presa de la Kessel, una per cada costat. Un joc de trencaclosques, gratis i al navegador.')
useHead({ htmlAttrs: { class: 'p-cota' } })
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Una per cada costat</h2>
        <dl class="conversa">
          <dt>Iri</dt><dd>Dos-cents catorze dies sense incidents.</dd>
          <dt>Vet</dt><dd>Fins avui.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/cota-90/vespre.webp"><img src="/img/cota-90/vespre.webp" width="1280" height="720" loading="lazy" alt="La presa al capvespre, tallada pel mig: la Vet és al moll, a dalt, i l'Iri, a baix, al costat del rierol de la claveguera"></a><figcaption>Passa entre Aigua Verne i Vesper.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Una sala, un trencaclosques</h2>
      <p class="text">Tot pesa: les caixes suren o s'enfonsen, fan de pont, de contrapès o d'ombra davant d'una càmera. Si t'equivoques, vas enrere en el temps fins on vulguis. I si t'encalles, hi ha pistes.</p>
      <div class="gallery">
        <figure><a class="zoom" href="/img/cota-90/claveguera.webp"><img src="/img/cota-90/claveguera.webp" width="1280" height="720" loading="lazy" alt="Una galeria de pedra amb finestres que donen a l'aigua; l'Iri salta d'un bloc a l'altre"></a><figcaption>1. La claveguera. <q>Per què el moll l'has agafat tu?</q></figcaption></figure>
        <figure><a class="zoom" href="/img/cota-90/moll.webp"><img src="/img/cota-90/moll.webp" width="1280" height="720" loading="lazy" alt="Una sala de rajoles blanques; la Vet empeny una caixa cap a una placa groga que obre la reixa"></a><figcaption>2. El moll. <q>Aquí hi diu “Només personal autoritzat”.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/cota-90/vagoneta.webp"><img src="/img/cota-90/vagoneta.webp" width="1280" height="720" loading="lazy" alt="La Vet travessa un fossat dalt d'una vagoneta, darrere d'una caixa que tapa el raig vermell d'una càmera"></a><figcaption>14. La vagoneta. <q>D'aquí en treuen fang. Tones.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/cota-90/sostre.webp"><img src="/img/cota-90/sostre.webp" width="1280" height="720" loading="lazy" alt="Una sala de finestres rodones amb la gravetat girada: l'Iri camina cap per avall pel sostre, on també han caigut les caixes"></a><figcaption>15. Peus al sostre. <q>Una altra palanca lila.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/cota-90/corrent.webp"><img src="/img/cota-90/corrent.webp" width="1280" height="720" loading="lazy" alt="Dues sales de costat: a l'esquerra, l'Iri empeny una caixa; a la dreta, la Vet ha portat el corrent a la reixa de l'altra"></a><figcaption>26. Corrent pel sostre. <q>La meva reixa no té corrent.</q></figcaption></figure>
        <div>
        <h2>El que fa l'una, ho nota l'altra</h2>
        <p class="text">L'Iri es penja de barres i canonades. La Vet porta un fusible d'una caixa de corrent a una altra. Cap de les dues no sap fer el que fa l'altra, i hi ha sales on canvies de l'una a l'altra quan vols.</p>
        <dl class="conversa">
          <dt>Vet</dt><dd>La teva plataforma i la teva càmera van amb el mateix cable.</dd>
          <dt>Iri</dt><dd>Doncs talla'l.</dd>
          <dt>Vet</dt><dd>Quan?</dd>
        </dl>
        </div>
      </div>
    </div>
  </section>
  </JocAventura>
</template>

<style>
/* 3D: les imatges no són de píxels */
html.p-cota .hero img, html.p-cota dialog img { image-rendering: auto; }
</style>
