<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('ultima-arrel')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Dues germanes i dos walkies</h2>
        <p class="text">La Iri té onze anys i ho apunta tot. La Vet en té nou i s'enfila on calgui. Cada escena la juga una de les dues, i es parlen pels walkies de l'avi.</p>
        <dl class="conversa">
          <dt>La Urtica</dt><dd>Gegant. Alta. Identifica't.</dd>
          <dt>Vet</dt><dd>Vet. Nou anys. Porto melmelada.</dd>
          <dt>La Card</dt><dd>És una trampa.</dd>
          <dt>La Pica</dt><dd>Brutal.</dd>
          <dt>Vet</dt><dd>Iri. Tres fades. M'apunten amb una catapulta. Canvi.</dd>
          <dt>Iri</dt><dd>Sigues educada. Canvi.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/ultima-arrel/fades.webp"><img src="/img/ultima-arrel/fades.webp" width="1280" height="520" loading="lazy" alt="La Vet, dalt d'una branca, davant de les fades d'ortiga: «Vet. Nou anys. Porto melmelada.»"></a><figcaption>El campament de les Fades d'Ortiga.</figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Observació número u</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha la vora del bosc, el primer dia. Són les frases de la Iri.</p>
      <div class="toca">
      <div class="escena"><img src="/img/ultima-arrel/vora.webp" width="1280" height="520" loading="lazy" alt="La vora del bosc al capvespre: un roure gros amb una porteta, i una tanca amb un cartell de «Bosc 2.0»; la Iri és al peu del roure">
        <button type="button" tabindex="-1" aria-hidden="true" title="El cartell" style="left:75.62%;top:13.46%;width:21.56%;height:30.38%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La bústia" style="left:40.94%;top:68.46%;width:4.38%;height:15.38%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La gespa" style="left:58.75%;top:71.54%;width:19.06%;height:15.00%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="L'excavadora" style="left:67.19%;top:43.08%;width:15.62%;height:26.92%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La campaneta" style="left:28.12%;top:60.77%;width:4.06%;height:11.54%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="Els bolets" style="left:15.62%;top:63.46%;width:10.94%;height:12.69%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>La Iri ha vingut a omplir la llibreta de camp.</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>El cartell</dt><dd>«BOSC 2.0 — Parc Natural Intel·ligent i Climatitzat. NaturaPlus: la natura, però millor.» Observació: la natura ja era la natura.</dd>
        <dt>La bústia</dt><dd>A la bústia hi ha una nota escrita a mà: «CENTRALETA TANCADA PER AVARIA. NO INSISTIU.» Observació: algú hi viu. Hipòtesi: insistiré.</dd>
        <dt>La gespa</dt><dd>Rotllos de gespa artificial. Diu l'etiqueta: «No s'ha de regar».</dd>
        <dt>L'excavadora</dt><dd>Té les rodes plenes de fang i de bolets aixafats.</dd>
        <dt>La campaneta</dt><dd>Una campaneta de bronze, de la mida d'un didal.</dd>
        <dt>Els bolets</dt><dd>Bolets turquesa, apagats. Com si s'haguessin quedat sense pila.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <h2>La llibreta de camp</h2>
      <p class="text">Els gripaus funcionaris són inventats; la ciència, no. Quan una cosa del joc té una base real, la Iri ho apunta. Hi ha dotze observacions per trobar.</p>
      <dl class="fitxes">
        <div><dt>El bolet</dt><dd>el bolet no és tot el fong. Només n'és la fruita. El fong de debò és sota terra, i n'hi ha de més grans que un camp de futbol.</dd></div>
        <div><dt>Els fils</dt><dd>els fongs i les arrels fan tractes. L'arbre dona sucre, i el fong li porta aigua. Hipòtesi: és el mercat més antic del món.</dd></div>
        <div><dt>El toll</dt><dd>els gripaus no beuen amb la boca. Beuen per la pell de la panxa.</dd></div>
        <div><dt>Els aglans</dt><dd>Els esquirols enterren aglans per a l'hivern i se n'obliden la meitat. D'aquí surten els roures nous.</dd></div>
        <div><dt>L'ampolla</dt><dd>una ampolla de plàstic triga uns quatre-cents anys a desfer-se. Aquesta acabarà sent més vella que el roure gros.</dd></div>
        <div><dt>La gespa</dt><dd>en una cullerada de terra de bosc hi viuen més éssers que persones a tot el món. En una cullerada de gespa de plàstic, cap.</dd></div>
        
      </dl>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/ultima-arrel/roure.webp"><img src="/img/ultima-arrel/roure.webp" width="1280" height="720" loading="lazy" alt="El roure gros i, sota terra, les arrels lligades per fils de llum turquesa; l'Espora, un gnom, surt de la porteta"></a><figcaption>L'Espora, gnom i micòleg, i la seva xarxa. <q>Hmf. Ja en tenim, de xarxa.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ultima-arrel/centraleta.webp"><img src="/img/ultima-arrel/centraleta.webp" width="1280" height="520" loading="lazy" alt="Dins del roure, la Iri i l'Espora davant de la centraleta de fusta"></a><figcaption><q>Necessito un llamp. Però em conformo amb el que portis a la motxilla.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ultima-arrel/toll.webp"><img src="/img/ultima-arrel/toll.webp" width="1280" height="520" loading="lazy" alt="El toll sec: la Iri davant de dos gripaus i el registre del bosc"></a><figcaption><q>No els diré granotes. Canvi.</q> <q>Gripaus.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ultima-arrel/caseta.webp"><img src="/img/ultima-arrel/caseta.webp" width="1280" height="520" loading="lazy" alt="La caseta d'obra de NaturaPlus, amb una maqueta: la Senyora Pla parla per videotrucada i la Vet la mira"></a><figcaption>La Senyora Pla, de NaturaPlus. <q>No, no, el somriure és natural.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/ultima-arrel/mati.webp"><img src="/img/ultima-arrel/mati.webp" width="1280" height="520" loading="lazy" alt="La Zona Zero al matí: l'escenari, la parada de melmelada de l'àvia i la Vet amb el walkie"></a><figcaption><q>Hi ha més gespa de plàstic que a un camp de futbol. Canvi.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Per a nenes i nens, i per a qui els acompanya</h2>
      <p class="text">A cada escena hi ha dues o tres coses per fer, i tot el que cal és allà mateix. La lupa dona pistes: uns fils turquesa assenyalen on mirar. No es pot perdre. Les paraules difícils s'expliquen quan surten.</p>
    </div>
  </section>
  </JocAventura>
</template>
