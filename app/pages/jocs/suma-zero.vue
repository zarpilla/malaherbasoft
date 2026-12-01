<script setup lang="ts">
import '~/assets/css/joc.css'
import { joc } from '~/data/jocs'
const j = joc('suma-zero')
useJoc(j)
</script>

<template>
  <JocAventura :joc="j">
  <section class="banda">
    <div class="wrap">
      <h2>El pla</h2>
      <p class="text">A la seu de Ginebra hi ha un servidor de 1984 que encara porta el registre de tots els comptes del sistema. No està connectat a internet: per això no l'ha hackejat mai ningú. S'hi ha d'entrar en persona.</p>
      <ol class="passos">
        <li><a class="zoom" href="/img/suma-zero/pis.webp"><img src="/img/suma-zero/pis.webp" width="1280" height="520" loading="lazy" alt="L'Iri, al pis, davant dels ordinadors: «Vet? VET! Ho he trobat! Podem entrar a la banca mundial!»"></a><h3>Trobar l'escletxa</h3><p>Al pis, amb un tres per cent de bateria, el gat pel mig i nou dies de plats bruts.</p></li>
        <li><a class="zoom" href="/img/suma-zero/bar.webp"><img src="/img/suma-zero/bar.webp" width="1280" height="520" loading="lazy" alt="La Vet, al bar La Propina: «Bona nit, Tomàs. Bona nit, Marcel. Bona nit, gent que no paga.»"></a><h3>Parlar amb en Marcel</h3><p>El van fer fora del banc i ho sap tot. Parlarà si la Vet li porta tres coses de l'amo del bar.</p></li>
        <li><a class="zoom" href="/img/suma-zero/aeroport.webp"><img src="/img/suma-zero/aeroport.webp" width="1280" height="520" loading="lazy" alt="A l'aeroport, l'Iri parla amb la Vet: «Això encara no. Jo vaig a la porta de personal. Tu fes que el guàrdia se'n vagi.»"></a><h3>Passar per l'aeroport</h3><p>Cal una acreditació i un motiu perquè el vigilant se'n vagi. Un fill perdut, per exemple. Encara que no existeixi.</p></li>
        <li><a class="zoom" href="/img/suma-zero/vestibul-entrada.webp"><img src="/img/suma-zero/vestibul-entrada.webp" width="1280" height="520" loading="lazy" alt="La Vet, vestida d'auditora, al vestíbul del banc: «Com sempre: tu pel darrere i jo per la façana.»"></a><h3>Entrar al banc</h3><p>L'Iri, pel moll de càrrega. La Vet, per la porta gran, d'auditora.</p></li>
      </ol>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Mira què hi ha al vestíbul</h2>
      <p class="text">Al joc es toca tot, i tot té resposta. Aquí hi ha el vestíbul del banc. Toca-hi el que vulguis: són les frases del joc.</p>
      <div class="toca">
      <div class="escena"><img src="/img/suma-zero/vestibul.webp" width="1280" height="520" loading="lazy" alt="El vestíbul del banc: terra d'escacs, retrats, una font de marbre, la recepció amb el Director i una porta daurada; la Vet, vestida d'auditora, és a la dreta">
        <button type="button" tabindex="-1" aria-hidden="true" title="El cartell" style="left:46.41%;top:10.00%;width:24.53%;height:15.77%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La font" style="left:25.94%;top:40.00%;width:19.38%;height:30.77%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="El retrat" style="left:40.78%;top:14.23%;width:5.47%;height:24.23%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La recepció" style="left:53.12%;top:45.38%;width:13.28%;height:27.31%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="La màquina d'entrepans" style="left:69.38%;top:30.77%;width:7.34%;height:40.77%"></button>
        <button type="button" tabindex="-1" aria-hidden="true" title="Les plantes" style="left:19.69%;top:31.15%;width:6.25%;height:35.77%"></button>
      </div>
      <p class="diu" aria-live="polite"><span>La Vet acaba d'entrar.</span></p>
      <div class="noms"></div>
      <dl class="frases">
        <dt>El cartell</dt><dd>«Aquí construïm el futur de tothom». «Tothom» deu ser una paraula molt gran per a tan poca gent.</dd>
        <dt>La font</dt><dd>Una font de marbre, seca. Té un rètol: «Tancada per estalvi de costos». A casa tenim el problema contrari: una pica amb deu dies de plats.</dd>
        <dt>El retrat</dt><dd>Hi ha una placa: «El Director Bonfill i en Rockefeller». El gos té millor perruqueria que jo.</dd>
        <dt>La recepció</dt><dd>La recepció, buida. Un cartell: «Som a la reunió de benestar laboral».</dd>
        <dt>La màquina d'entrepans</dt><dd>Una màquina d'entrepans. 8,50 €. A Ginebra fins i tot l'entrepà cotitza.</dd>
        <dt>Les plantes</dt><dd>Plantes de plàstic. Aquí ni les plantes fan la fotosíntesi gratis.</dd>
      </dl>
      </div>
    </div>
  </section>

  <section class="banda">
    <div class="wrap">
      <div class="costat">
        <div>
        <h2>Ara necessites les dues</h2>
        <p class="text">Es canvia de protagonista quan vols. A les escenes grosses, una distreu i l'altra fa la feina, per torns: cada acció en gasta un, i mirar i pensar no en gasta cap. No es pot perdre ni quedar-se encallat sense sortida: si alguna cosa surt malament, es torna a provar. I si no saps què fer, el joc dona pistes quan les demanes.</p>
        <dl class="conversa">
          <dt>Vet</dt><dd>Primer, tu vas fer de dona d'en Tomàs. Ara, jo m'invento un fill.</dd>
          <dt>Iri</dt><dd>Per no existir, som una família molt gran.</dd>
        </dl>
        </div>
        <figure><a class="zoom" href="/img/suma-zero/seguretat.webp"><img src="/img/suma-zero/seguretat.webp" width="1280" height="520" loading="lazy" alt="La sala de seguretat, plena de pantalles: el Director, entre la Vet i el cap de seguretat, diu que té una reunió sobre sostenibilitat"></a><figcaption>El Director té una reunió. <q>Ens fa molta il·lusió, la sostenibilitat.</q></figcaption></figure>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <h2>Més captures</h2>
      <div class="gallery">
        <figure class="full"><a class="zoom" href="/img/suma-zero/ginebra.webp"><img src="/img/suma-zero/ginebra.webp" width="1280" height="720" loading="lazy" alt="La seu del banc, de nit, amb el rètol BCMU il·luminat"></a><figcaption>La seu del Banc Central Mundial Unificat.</figcaption></figure>
        <figure><a class="zoom" href="/img/suma-zero/cuina.webp"><img src="/img/suma-zero/cuina.webp" width="1280" height="520" loading="lazy" alt="La Vet, a la cuina del pis, amb la pica plena de plats"></a><figcaption><q>Torn de nit al bar d'aquí a mitja hora. Abans, sobreviure a l'Iri.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/suma-zero/moll.webp"><img src="/img/suma-zero/moll.webp" width="1280" height="520" loading="lazy" alt="El moll de càrrega: la Rius s'adreça a l'Iri al costat d'un toro mecànic"></a><figcaption>La Rius, encarregada. <q>I no em diguis senyora.</q></figcaption></figure>
        <figure><a class="zoom" href="/img/suma-zero/oficina.webp"><img src="/img/suma-zero/oficina.webp" width="1280" height="520" loading="lazy" alt="L'Iri, a l'oficina de facturació de l'aeroport, entre arxivadors i un ordinador vell"></a><figcaption>L'oficina de l'aeroport, on s'imprimeixen les acreditacions.</figcaption></figure>
        <figure><a class="zoom" href="/img/suma-zero/avio.webp"><img src="/img/suma-zero/avio.webp" width="1280" height="520" loading="lazy" alt="L'avió: la Rius, asseguda, i les protagonistes dretes al passadís entre seients blaus"></a><figcaption>De camí a Ginebra, amb la subcontracta.</figcaption></figure>
      </div>
    </div>
  </section>
  </JocAventura>
</template>
