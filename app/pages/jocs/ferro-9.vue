<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('ferro-9')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <h2>El mateix lloc, dues vegades</h2>
      <p class="text">La fàbrica es va tancar, i la van pujar a l'òrbita peça a peça. La cambra de l'Iri és ara darrere la paret de la cel·la 9.</p>
      <div class="pair">
        <figure><a class="zoom" href="/img/ferro-9/cambra.webp"><img src="/img/ferro-9/cambra.webp" width="1280" height="520" loading="lazy" alt="L'Iri davant de la cambra de ressonància: «Una palanca, un botó vermell i un vidre gruixut. Què podria anar malament?»"></a><figcaption><strong>Fa 120 anys.</strong> L'Iri, a la cambra de ressonància.</figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/cella-vibra.webp"><img src="/img/ferro-9/cella-vibra.webp" width="1280" height="520" loading="lazy" alt="La Vet a la cel·la, davant d'un panell rovellat: «I ara, a sobre, la paret vibra.»"></a><figcaption><strong>Avui.</strong> La Vet, a l'altra banda de la paret.</figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/magatzem.webp"><img src="/img/ferro-9/magatzem.webp" width="1280" height="520" loading="lazy" alt="El magatzem de la fàbrica: un robot nou saluda l'Iri i li recorda que sense formulari no hi ha material"></a><figcaption><strong>Fa 120 anys.</strong> El Cargol, acabat d'estrenar. <q>Recordi: sense formulari, no hi ha material.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/memoria.webp"><img src="/img/ferro-9/memoria.webp" width="1280" height="520" loading="lazy" alt="La Sala de la Memòria: l'holograma del Director, una vitrina i un robot vell"></a><figcaption><strong>Avui.</strong> La Sala de la Memòria. <q>On la corporació explica la seva versió.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Cartes a través de la paret</h2>
        <p class="text">Per la finestra hi passa un objecte cada vegada. Ha de pesar menys de dos quilos. No hi passen ni persones, ni veu, ni imatge. Per tant, s'escriuen, i no sempre s'entenen: entre l'una i l'altra han canviat les mides i les paraules.</p>
        </div>
        <dl class="fitxes" style="grid-template-columns:1fr;margin:0">
          <div><dt>La primera nota</dt><dd>Ei, qui ets?? Soc a la cel·la 9 de La Gavina. Gràcies per la clau, ets brutal-plus. Però no entenc res. Ajuda'm, d'aquí a 3 dies em reciclen. —La de la cel·la 9</dd></div>
          <div><dt>El glossari de l'Iri</dt><dd>Brutal-plus: molt bona. Fer òrbita: ? Filtre: moneda? Zero-g: ?</dd></div>
        </dl>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>La cel·la 9</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha la cel·la de la Vet. Són les frases del joc.</p>
      <div class="toca">
      <div class="escena"><img src="/img/ferro-9/cella.webp" width="1280" height="520" loading="lazy" alt="La cel·la: un altaveu en forma de cor, una finestreta amb la Terra, un panell rovellat, una safata amb sopa verda i dos presos amb granota taronja">
        <button type="button" tabindex="-1" aria-hidden="true" title="L'altaveu" style="left:40.31%;top:9.23%;width:5.62%;height:12.31%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El Senyor Bigotis" style="left:38.12%;top:54.62%;width:5.31%;height:7.69%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La sopa" style="left:55.00%;top:61.54%;width:7.50%;height:10.77%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La finestreta" style="left:60.62%;top:13.08%;width:9.06%;height:21.54%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La llitera" style="left:69.69%;top:30.77%;width:19.06%;height:43.08%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El panell" style="left:50.94%;top:32.31%;width:6.88%;height:19.23%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>La Vet hi passarà tres dies. Després, la «reciclaran».</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>L'altaveu</dt><dd>L'altaveu de la MARE. Té forma de cor. És el detall més sinistre de la presó.</dd>
        <dt>El Senyor Bigotis</dt><dd>El Senyor Bigotis, el meu escarabat. Viu a la cantonada. Paga lloguer amb companyia.</dd>
        <dt>La sopa</dt><dd>Sopa de reinserció. Fa bombolles soles. No n'hi he vist mai cap ingredient.</dd>
        <dt>La finestreta</dt><dd>Per la finestreta es veu la Terra, blava i petita. La Gavina dona voltes al planeta com una mosca pesada.</dd>
        <dt>La llitera</dt><dd>La meva llitera. Sota el coixí hi ha un fullet de reeducació. Ideal per a quan no puc dormir.</dd>
        <dt>El panell</dt><dd>Un panell rovellat a la paret. Vibra. Com si tingués son. O ganes de molestar.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/ferro-9/calderes.webp"><img src="/img/ferro-9/calderes.webp" width="1280" height="720" loading="lazy" alt="La sala de calderes amb la interfície: la caldera encesa, el capatàs adormit i, a sota, nou verbs"></a><figcaption><q>La clau la té el Cargol. I el Cargol només dona coses amb paperassa.</q></figcaption></figure>
        <div>
        <h2>Amb els nou verbs</h2>
        <p class="text">Ferro-9 és l'aventura més clàssica de totes: dona, agafa, usa, obre, parla, empeny, tanca, mira i estira. No es pot perdre ni quedar-se encallat sense sortida: si alguna cosa surt malament, es torna a provar. I si no saps què fer, el joc dona pistes quan les demanes.</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/ferro-9/fabrica.webp"><img src="/img/ferro-9/fabrica.webp" width="1280" height="720" loading="lazy" alt="La fàbrica Aldaia de nit, amb les finestres enceses"></a><figcaption><q>Aquí, la Corporació Aldaia fabrica el ferro-9: el metall que no s'oxida mai.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/despatx.webp"><img src="/img/ferro-9/despatx.webp" width="1280" height="520" loading="lazy" alt="L'Iri, de nit, al despatx del Director"></a><figcaption><q>De nit, sense ell, fa menys por. Una mica menys.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/passadis.webp"><img src="/img/ferro-9/passadis.webp" width="1280" height="520" loading="lazy" alt="La Vet, al passadís de La Gavina, sota un rètol de reciclatge amb una cara somrient"></a><figcaption><q>Ara només em falta sortir d'una presó orbital. Bufar i fer ampolles.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/moll.webp"><img src="/img/ferro-9/moll.webp" width="1280" height="520" loading="lazy" alt="El moll de càrrega de la fàbrica, amb la llançadora i el pilar 7"></a><figcaption><strong>Fa 120 anys.</strong> El moll de càrrega i el pilar 7.</figcaption></figure>
        <figure><a class="zoom" href="/img/ferro-9/hangar.webp"><img src="/img/ferro-9/hangar.webp" width="1280" height="520" loading="lazy" alt="L'hangar de La Gavina, amb el mateix pilar 7"></a><figcaption><strong>Avui.</strong> L'hangar de La Gavina i el pilar 7.</figcaption></figure>
      </div>
    </div>
  </section>
  </JocAventura>
</template>
