<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('aigua-verne')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section>
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Tornar a casa</h2>
        <dl class="conversa">
          <dt>Vet</dt><dd>Fa sis anys que no venim.</dd>
          <dt>Iri</dt><dd>Fa sis anys que no plou.</dd>
          <dt>Vet</dt><dd>No és el mateix.</dd>
          <dt>Iri</dt><dd>Aquí, sí.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/aigua-verne/granja.webp"><img src="/img/aigua-verne/granja.webp" width="1280" height="520" loading="lazy" alt="El pati de la granja, sec: la casa, el pou i el panell del preu; l'Iri diu «Fa sis anys que no plou.»"></a><figcaption>Al fons, la Canonada: la columna blanca que se n'endú l'aigua.</figcaption></figure>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <h2>Quatre planetes i una nau cisterna</h2>
      <p class="text">La Cantimplora portava aigua d'un planeta a l'altre. Fa tres mesos que no vola, perquè no hi ha res per portar. Es pot tornar a qualsevol planeta, i qui hi torna el troba canviat.</p>
      <fieldset class="tabs">
        <legend>Planeta</legend>
        <input type="radio" name="t" id="t1" checked><input type="radio" name="t" id="t2"><input type="radio" name="t" id="t3"><input type="radio" name="t" id="t4">
        <div class="tria"><label for="t1">Terra-2</label><label for="t2">Aqua</label><label for="t3">Ferrum</label><label for="t4">Verdant</label></div>
        <div class="panells">
          <figure><a class="zoom" href="/img/aigua-verne/terra2.webp"><img src="/img/aigua-verne/terra2.webp" width="1280" height="520" loading="lazy" alt="El port de Terra-2: la Cantimplora, una nau rodona i verda, aparcada al desert"></a><figcaption>El planeta pagès. La Cantimplora, on la van deixar: rovellant-se.</figcaption></figure>
          <figure><a class="zoom" href="/img/aigua-verne/aqua.webp"><img src="/img/aigua-verne/aqua.webp" width="1280" height="520" loading="lazy" alt="El port d'Aqua, amb la grua i el fons sec; l'Iri pregunta «On és el mar?»"></a><figcaption>El planeta del mar. <q>On és el mar?</q> <q>A baix. Molt a baix.</q></figcaption></figure>
          <figure><a class="zoom" href="/img/aigua-verne/ferrum.webp"><img src="/img/aigua-verne/ferrum.webp" width="1280" height="520" loading="lazy" alt="El carrer de Ferrum: maó fosc, un piquet al voltant d'un bidó amb foc i una font de Verne"></a><figcaption>Les mines, de vaga. A la pancarta, <q>QUI NO TREBALLA NO BEU</q>, ratllat. A sota: <q>QUI NO BEU NO TREBALLA</q>.</figcaption></figure>
          <figure><a class="zoom" href="/img/aigua-verne/verdant-arribada.webp"><img src="/img/aigua-verne/verdant-arribada.webp" width="1280" height="520" loading="lazy" alt="Verdant: gespa brillant, la residència blanca i la Cantimplora aparcada"></a><figcaption><q>Verdant. On viuen els que poden pagar l'aigua. La gespa és de plàstic, les flors són de plàstic, i l'olor de gespa és d'esprai.</q></figcaption></figure>
        </div>
      </fieldset>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Passeja per Verdant</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha el jardí de la residència d'estiu del Magnat. Són les frases del joc.</p>
      <div class="toca">
      <div class="escena"><img src="/img/aigua-verne/verdant.webp" width="1280" height="520" loading="lazy" alt="El jardí de Verdant: la residència blanca i daurada, el cobert del jardiner, el panell del preu i les protagonistes sobre la gespa">
        <button type="button" tabindex="-1" aria-hidden="true" title="La residència" style="left:49.38%;top:32.31%;width:9.69%;height:33.85%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="Les flors" style="left:42.97%;top:76.15%;width:16.09%;height:9.23%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="Els aspersors" style="left:59.38%;top:75.38%;width:14.84%;height:11.54%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El cobert" style="left:81.25%;top:36.92%;width:18.59%;height:44.62%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El panell del preu" style="left:29.84%;top:38.46%;width:6.88%;height:19.23%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>L'Iri i la Vet acaben d'aterrar.</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>La residència</dt><dd>La residència d'estiu del Magnat. Una porta de vidre i, davant, un robot amb llacet.</dd>
        <dt>Les flors</dt><dd>Flors de plàstic. No es moren. Per això el Magnat les estima.</dd>
        <dt>Els aspersors</dt><dd>Aspersors. No reguen: perfumen. Gasten aigua per fer olor d'aigua.</dd>
        <dt>El cobert</dt><dd>El cobert del jardiner. L'única cosa de fusta de debò de tot Verdant.</dd>
        <dt>El panell del preu</dt><dd>AIGUA VERNE. Un litre: 64 crèdits. I la fletxa, cap amunt.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat gira">
        <figure><a class="zoom" href="/img/aigua-verne/magnat.webp"><img src="/img/aigua-verne/magnat.webp" width="1280" height="520" loading="lazy" alt="El Magnat, al despatx del palau orbital, grava un anunci al costat d'una piscina buida"></a><figcaption><q>A Verne S.A. creiem que l'aigua és massa important per deixar-la en mans de la pluja.</q></figcaption></figure>
        <div>
        <h2>El preu puja</h2>
        <p class="text">El Magnat no ven tota l'aigua, perquè si en vengués més el preu baixaria. Hi ha un panell a cada planeta, i la xifra es mou mentre jugues.</p>
        <ol class="preu" aria-label="Crèdits per litre"><li style="--v:48">48</li><li style="--v:64">64</li><li style="--v:97">97</li><li style="--v:112">112</li></ol>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/aigua-verne/desert.webp"><img src="/img/aigua-verne/desert.webp" width="1280" height="720" loading="lazy" alt="El desert al capvespre: una canonada puja del terra fins a un dipòsit en òrbita"></a><figcaption>La Canonada de Terra-2.</figcaption></figure>
        <figure><a class="zoom" href="/img/aigua-verne/pont.webp"><img src="/img/aigua-verne/pont.webp" width="1280" height="520" loading="lazy" alt="El pont de la Cantimplora: l'Iri parla amb la Capitana"></a><figcaption>La Capitana Or. <q>Encara em cobres el carburador?</q> <q>Amb interessos.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/aigua-verne/fons.webp"><img src="/img/aigua-verne/fons.webp" width="1280" height="520" loading="lazy" alt="El fons del mar d'Aqua: sorra blanca, una espina de peix i una casa feta amb un casc de vaixell"></a><figcaption>El fons del mar, sense mar.</figcaption></figure>
        <figure><a class="zoom" href="/img/aigua-verne/juana.webp"><img src="/img/aigua-verne/juana.webp" width="1280" height="520" loading="lazy" alt="Una casa de fusta plena de llibres i mapes"></a><figcaption>A casa d'una científica que mesura com baixa el mar.</figcaption></figure>
        <figure><a class="zoom" href="/img/aigua-verne/graner.webp"><img src="/img/aigua-verne/graner.webp" width="1280" height="520" loading="lazy" alt="El graner, amb sacs de llavors i un tractor vermell"></a><figcaption>El graner del pare, que ho guarda tot.</figcaption></figure>
      </div>
    </div>
  </section>
  </JocAventura>
</template>
