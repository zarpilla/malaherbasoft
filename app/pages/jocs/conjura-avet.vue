<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('conjura-avet')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Negligència arbòria</h2>
        <dl class="conversa">
          <dt>Jutge Ponç</dt><dd>Per ordre del comte Bernat: l'abadessa Ingilberga, culpable de negligència arbòria.</dd>
          <dt>Jutge Ponç</dt><dd>I de bruixeria meteorològica, pendent de confirmar.</dd>
          <dt>Iri</dt><dd>Bruixeria meteorològica?</dd>
          <dt>El pare</dt><dd>Que ha fet ploure. Calla, i aparta les branques.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/conjura-avet/ordre.webp"><img src="/img/conjura-avet/ordre.webp" width="1280" height="520" loading="lazy" alt="El jutge llegeix l'ordre davant de l'avet caigut: «I de bruixeria meteorològica, pendent de confirmar.»"></a><figcaption>El matí després de la tempesta.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Tres testimonis i un segell</h2>
      <p class="text">És el que demana el jutge per a tot. I tot va per triplicat. A l'scriptorium, l'ordre d'expulsió s'ha de copiar a mà:</p>
      <ol class="copies">
        <li><small>La primera còpia</small>abade<mark>s</mark>a</li><li><small>La segona</small>a<mark>bb</mark>adessa</li><li><small>La tercera</small>a<mark>v</mark>ade<mark>s</mark>a</li>
      </ol>
      <p class="text">Els dolents són buròcrates i escrupolosos. Se'ls guanya amb papers.</p>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>La plaça de Sant Pol</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha la plaça, l'endemà de la tempesta. L'església té campanar, però li falten les parets.</p>
      <div class="toca">
      <div class="escena"><img src="/img/conjura-avet/placa.webp" width="1280" height="520" loading="lazy" alt="La plaça: un campanar, dones assegudes a la gespa sota un arbre, una creu de terme, la casa del batlle amb la reixa del celler i l'Iri al mig">
        <button type="button" tabindex="-1" aria-hidden="true" title="El campanar" style="left:7.81%;top:1.54%;width:11.25%;height:80.00%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="L'església" style="left:19.38%;top:7.69%;width:20.94%;height:42.31%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La Sança" style="left:23.12%;top:50.77%;width:4.38%;height:23.08%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La casa del batlle" style="left:48.44%;top:3.85%;width:25.00%;height:59.62%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La reixa" style="left:50.00%;top:66.15%;width:7.19%;height:9.23%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>El comte havia de pagar l'església.</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>El campanar</dt><dd>El campanar de Sant Pol. Té campana i no té corda. La corda la pagava el comte.</dd>
        <dt>L'església</dt><dd>La nau de Sant Pol, sense parets. Hi entra el sol, el vent i les dones del poble.</dd>
        <dt>La Sança</dt><dd>Quin poble? A mi ningú no m'ha preguntat res.</dd>
        <dt>La casa del batlle</dt><dd>La casa del batlle. Té vi al celler, i ara també el pare.</dd>
        <dt>La reixa</dt><dd>La reixa del celler del batlle. Hi ha el pare, a dins.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <h2>Una llegeix. L'altra coneix la fusta</h2>
      <p class="text">La mateixa llinda, a la porta de Sant Pol, vista per cada germana. L'Iri no sap llegir, però sap com s'ha tallat un arbre. La Vet llegeix, copia, calca i, si cal, falsifica. Hi ha trams on canvies de germana quan vols.</p>
      <dl class="fitxes" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">
        <div><dt>Iri, llenyatera</dt><dd>Hi ha lletres. Grosses. No les sé llegir, però hi ha molta pedra per tan poca església.</dd></div>
        <div><dt>Vet, escrivana</dt><dd>«Bernardus comes fecit.» El comte Bernat ho va fer. Fins a la llinda. Les parets les havia de pagar ell, i els diners es van quedar a Ripoll.</dd></div>
      </dl>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/conjura-avet/avet.webp"><img src="/img/conjura-avet/avet.webp" width="1280" height="520" loading="lazy" alt="L'avet caigut damunt el mur, sota el plugim, amb les arrels aixecades"></a><figcaption>L'avet de l'Emma.</figcaption></figure>
        <figure><a class="zoom" href="/img/conjura-avet/claustre.webp"><img src="/img/conjura-avet/claustre.webp" width="1280" height="520" loading="lazy" alt="El claustre del monestir: l'abadessa parla amb les germanes"></a><figcaption>L'abadessa Ingilberga. <q>El meu germà vol les meves terres, i ara té un culpable i un arbre.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/conjura-avet/pont.webp"><img src="/img/conjura-avet/pont.webp" width="1280" height="520" loading="lazy" alt="El Pont Vell: l'Iri, en Joanet amb la barca i la molinera"></a><figcaption>En Joanet, pescador d'anguiles. <q>El riu porta de tot, quan baixa així. Una vaca, l'any passat.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/conjura-avet/apotecaria.webp"><img src="/img/conjura-avet/apotecaria.webp" width="1280" height="520" loading="lazy" alt="L'apotecaria plena de flascons, amb la germana Gueraula"></a><figcaption>La germana Gueraula, a l'apotecaria.</figcaption></figure>
        <figure><a class="zoom" href="/img/conjura-avet/porteria.webp"><img src="/img/conjura-avet/porteria.webp" width="1280" height="520" loading="lazy" alt="La porteria de nit: el saig i dues figures amb hàbit"></a><figcaption>El saig, a la porteria. <q>Doble torn. De dia la plaça, de nit la porta. I el sou, el mateix.</q></figcaption></figure>
      </div>
    </div>
  </section>
  </JocAventura>
</template>
