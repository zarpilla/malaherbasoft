<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('ni-un-ou')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>No ha estat una fuita</h2>
        <dl class="conversa">
          <dt>Capitana</dt><dd>Aquesta nit hem tingut una fuita a popa. Per seguretat, farem escala a Port Hallen. Inspecció del buc.</dd>
          <dt>Iri</dt><dd>No ha estat una fuita. Algú ha obert la vàlvula.</dd>
          <dt>Bastida</dt><dd>L'Arenga té quaranta anys, Iri. Les vàlvules velles fan coses.</dd>
          <dt>Capitana</dt><dd>Si l'Ernest diu que és vella, és vella. Port Hallen.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/ni-un-ou/popa.webp"><img src="/img/ni-un-ou/popa.webp" width="1280" height="520" loading="lazy" alt="La tripulació a la coberta de popa, amb una plataforma a l'horitzó; l'Iri diu «No ha estat una fuita. Algú ha obert la vàlvula.»"></a><figcaption>La coberta de popa, l'endemà al matí.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Qui hi ha a bord</h2>
      <p class="text">Una metgessa pot citar qui vulgui a la infermeria i parlar-hi a soles. El que veu la Vet, i el que se'n diu a bord:</p>
      <dl class="fitxes">
        <div><dt>La Capitana Roig</dt><dd><small>Mana a bord</small>La Capitana. Tensió perfecta, mirada de paret.</dd></div>
        <div><dt>Ernest Bastida</dt><dd><small>El contramestre, segons l'Iri</small>El que em va treure de l'aigua.</dd></div>
        <div><dt>Juana Ferrer</dt><dd><small>La biòloga, segons la Capitana</small>És com una planta, però amb més ansietat.</dd></div>
        <div><dt>Nadia Vidal</dt><dd><small>La periodista</small>Diu que té mareig. Però a l'esmorzar ha repetit croissant.</dd></div>
        <div><dt>Marcel</dt><dd><small>Mariner de coberta</small>Té pèls de gat al jersei. I fa olor de sardina.</dd></div>
        <div><dt>Tomàs</dt><dd><small>El cuiner</small>En Tomàs. Farina fins a les orelles.</dd></div>
        
      </dl>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>La consulta és oberta</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha la infermeria de l'Arenga. Són les frases de la Vet.</p>
      <div class="toca">
      <div class="escena"><img src="/img/ni-un-ou/infermeria.webp" width="1280" height="520" loading="lazy" alt="La infermeria del vaixell: l'armari de medicaments, la llitera de rescat, la cafetera i la Vet, amb bata, a la dreta">
        <button type="button" tabindex="-1" aria-hidden="true" title="L'armari" style="left:29.22%;top:15.00%;width:10.94%;height:48.08%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="Les fitxes mèdiques" style="left:41.88%;top:30.00%;width:11.25%;height:17.69%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El cartell" style="left:71.56%;top:18.46%;width:6.88%;height:19.23%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La cafetera" style="left:87.97%;top:36.54%;width:7.66%;height:15.00%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El llum" style="left:63.75%;top:14.62%;width:6.88%;height:16.92%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La cortina" style="left:0.62%;top:9.23%;width:9.06%;height:73.46%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>La Vet és de guàrdia.</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>L'armari</dt><dd>L'armari de la infermeria. Gases, iode, benes. I el jersei de llana del Ferran, que ara porto jo.</dd>
        <dt>Les fitxes mèdiques</dt><dd>Les fitxes mèdiques de la tripulació. Encara no n'he passat cap per la revisió.</dd>
        <dt>El cartell</dt><dd>Com fer un embenat, en sis dibuixos. Els dibuixos fan més por que les ferides.</dd>
        <dt>La cafetera</dt><dd>La cafetera de la infermeria. Fa un cafè que no recomanaria a cap pacient.</dd>
        <dt>El llum</dt><dd>El llum de cures, plegat contra la paret com un ocell adormit.</dd>
        <dt>La cortina</dt><dd>La cortina per separar la llitera. Aquí dins, la intimitat és una tela de plàstic.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/ni-un-ou/maquines.webp"><img src="/img/ni-un-ou/maquines.webp" width="1280" height="520" loading="lazy" alt="La sala de màquines inundada: l'Iri, amb dos dits d'aigua al terra, entre motors i canonades"></a><figcaption><q>La sentina de popa està plena. I l'alarma no ha sonat.</q></figcaption></figure>
        <div>
        <h2>A sota, l'Iri. A dalt, la Vet</h2>
        <p class="text">L'Iri llegeix els sabotatges: com s'ha tret un volant, com s'ha tallat un cable. La Vet llegeix la gent. Es canvia de l'una a l'altra per lligar les dues coses. No es pot perdre ni quedar-se encallat sense sortida: si alguna cosa surt malament, es torna a provar. I si no saps què fer, el joc dona pistes quan les demanes.</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/ni-un-ou/punt7.webp"><img src="/img/ni-un-ou/punt7.webp" width="1280" height="720" loading="lazy" alt="L'Arenga de nit, amb els llums encesos, i una plataforma a l'horitzó"></a><figcaption>Tres de la matinada, al Punt 7.</figcaption></figure>
        <figure><a class="zoom" href="/img/ni-un-ou/camarot.webp"><img src="/img/ni-un-ou/camarot.webp" width="1280" height="520" loading="lazy" alt="El camarot de l'Iri, en penombra"></a><figcaption>En Diu, el gat, viatja de polissó. <q>Si et troba la Capitana, ets sopa de peix.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ni-un-ou/proa.webp"><img src="/img/ni-un-ou/proa.webp" width="1280" height="520" loading="lazy" alt="La coberta de proa, de dia, amb el molinet i la campana"></a><figcaption>La coberta de proa.</figcaption></figure>
        <figure><a class="zoom" href="/img/ni-un-ou/cuina.webp"><img src="/img/ni-un-ou/cuina.webp" width="1280" height="520" loading="lazy" alt="La cuina del vaixell: en Tomàs al forn i la Vet a la dreta"></a><figcaption>La cuina d'en Tomàs.</figcaption></figure>
        <figure><a class="zoom" href="/img/ni-un-ou/laboratori.webp"><img src="/img/ni-un-ou/laboratori.webp" width="1280" height="520" loading="lazy" alt="El laboratori, amb la nevera de les mostres"></a><figcaption>El laboratori i la nevera de les mostres.</figcaption></figure>
      </div>
    </div>
  </section>
  </JocAventura>
</template>
