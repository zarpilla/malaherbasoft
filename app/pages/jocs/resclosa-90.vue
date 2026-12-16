<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('resclosa-90')
useJoc(j, 'L\'Iri i la Vet entren en una presa de la Kessel, una per cada costat. Un joc de trencaclosques, gratis i al navegador.')
useHead({ htmlAttrs: { class: 'p-resclosa' } })
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Una per cada costat</h2>
        <dl class="conversa">
          <dt>Vet</dt><dd>Soc al moll. No hi ha ningú.</dd>
          <dt>Iri</dt><dd>A la claveguera tampoc. M'estranya, amb la pudor que fa.</dd>
          <dt>Vet</dt><dd>Entrem, agafem els plànols de la Draga i sortim.</dd>
          <dt>Iri</dt><dd>Dit així sembla fàcil.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/resclosa-90/vespre.webp"><img src="/img/resclosa-90/vespre.webp" width="1280" height="720" loading="lazy" alt="La presa al capvespre, tallada pel mig: la Vet és al moll, a dalt, i l'Iri, a baix, al costat del rierol de la claveguera"></a><figcaption>Passa entre Aigua Verne i Vesper.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Una sala, un trencaclosques</h2>
      <p class="text">Tot pesa: les caixes suren o s'enfonsen, fan de pont, de contrapès o d'ombra davant d'una càmera. Si t'equivoques, vas enrere en el temps fins on vulguis. I si t'encalles, hi ha pistes.</p>
      <div class="gallery">
        <figure><a class="zoom" href="/img/resclosa-90/claveguera.webp"><img src="/img/resclosa-90/claveguera.webp" width="1280" height="720" loading="lazy" alt="Una galeria de pedra amb finestres que donen a l'aigua; l'Iri salta d'un bloc a l'altre"></a><figcaption>1. La claveguera. <q>Per què el moll l'has agafat tu?</q></figcaption></figure>
        <figure><a class="zoom" href="/img/resclosa-90/moll.webp"><img src="/img/resclosa-90/moll.webp" width="1280" height="720" loading="lazy" alt="Una sala de rajoles blanques; la Vet empeny una caixa cap a una placa groga que obre la reixa"></a><figcaption>2. El moll. <q>Aquí hi diu “Només personal autoritzat”.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/resclosa-90/vagoneta.webp"><img src="/img/resclosa-90/vagoneta.webp" width="1280" height="720" loading="lazy" alt="La Vet travessa un fossat dalt d'una vagoneta, darrere d'una caixa que tapa el raig vermell d'una càmera"></a><figcaption>14. La vagoneta. <q>D'aquí en treuen fang. Tones.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/resclosa-90/paraigues.webp"><img src="/img/resclosa-90/paraigues.webp" width="1280" height="720" loading="lazy" alt="L'Iri empeny una caixa per una passarel·la, sota els raigs vermells de dues càmeres que miren des del sostre"></a><figcaption>15. Paraigües. <q>Càmeres al sostre. Fa dia de paraigua.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/resclosa-90/cami.webp"><img src="/img/resclosa-90/cami.webp" width="1280" height="720" loading="lazy" alt="Dues sales, una damunt de l'altra: a dalt, l'Iri arriba a una barra; a baix, la Vet ha donat corrent amb un fusible i ja és a la porta"></a><figcaption>26. A mig camí.</figcaption></figure>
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
html.p-resclosa .hero img, html.p-resclosa dialog img { image-rendering: auto; }
</style>
