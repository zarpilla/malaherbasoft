<script setup lang="ts">
// Les dades del titular no són al repositori: vegeu .env.example
const { legal } = useRuntimeConfig()
useHead({ title: 'Avís legal i privacitat · Mala Herba Soft' })
useSeoMeta({ description: 'Avís legal i política de privacitat de Mala Herba Soft.' })
useHead({ htmlAttrs: { class: 'p-legal' } })
</script>

<template>
  <div class="wrap legal">
  <h1>Avís legal i privacitat</h1>
  <p class="upd">Darrera actualització: 27 de desembre de 2026</p>

  <h2>Qui hi ha darrere</h2>
  <p>En compliment de l'article 10 de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI), aquestes són les dades del titular de malaherbasoft.cat:</p>
  <dl>
    <dt>Titular</dt><dd>{{ legal.titular }}</dd>
    <dt>Nom comercial</dt><dd>WebCoop</dd>
    <dt>NIF</dt><dd>{{ legal.nif }}</dd>
    <dt>Domicili</dt><dd>{{ legal.domicili }}</dd>
    <dt>Correu</dt><dd><a :href="`mailto:${legal.correu}`">{{ legal.correu }}</a></dd>
  </dl>

  <h2>Condicions d'ús</h2>
  <p>Mala Herba Soft publica aventures gràfiques en català per jugar al navegador. Els jocs són gratuïts, no tenen anuncis i no cal registrar-se per jugar-hi.</p>
  <p>Si vols donar suport al projecte, ho pots fer a través de Buy Me a Coffee. Les aportacions són voluntàries i no donen accés a cap contingut extra. Buy Me a Coffee és un servei extern, amb les seves pròpies condicions i política de privacitat: les dades que hi facis servir les tracta Buy Me a Coffee, no aquesta web.</p>
  <p>La web i els jocs s'ofereixen tal com són. Es fa el possible perquè funcionin bé, però no es pot garantir que estiguin sempre disponibles ni lliures d'errors.</p>

  <h2>Propietat intel·lectual</h2>
  <p>Els jocs, els textos, les il·lustracions i el disseny d'aquesta web són obra del titular, llevat que s'indiqui el contrari. Hi pots jugar i en pots compartir l'enllaç tant com vulguis. Per copiar-ne, modificar-ne o distribuir-ne el contingut, cal permís per escrit.</p>
  <p>Les tipografies Pixelify Sans i Atkinson Hyperlegible es fan servir sota la llicència SIL Open Font License 1.1.</p>

  <h2>Privacitat</h2>
  <p>La responsable del tractament de les dades és la persona titular indicada a dalt. En resum: aquesta web no fa servir galetes, no té anuncis i no et segueix. Només guardem dades que t'identifiquin si tu ens les dones: quan ens escrius o quan crees un compte.</p>

  <h3>Visites a la web</h3>
  <p>Per saber quanta gent passa per la web, quan n'obres una pàgina s'envia un avís anònim al nostre servidor: quina pàgina és i si hi arribes des d'aquesta mateixa web, directament, des d'un cercador, d'una xarxa social, d'itch.io o d'un altre lloc. També comptem quants cops es clica el botó de convidar-nos a un cafè. Només es guarda un comptador per dia, pàgina i procedència, i un altre per als clics. No es desa res al teu dispositiu, no es guarda cap adreça IP, identificador ni hora exacta, i no hi intervé cap servei de tercers.</p>
  <p>Si el teu navegador té activat Global Privacy Control o Do Not Track, només es compta que algú ha entrat a la web, sense dir a quina pàgina ni des d'on, i els clics no es compten.</p>

  <h3>Estadístiques de joc</h3>
  <p>Els jocs envien avisos anònims quan comences o continues una partida, quan hi avances (un acte, una missió, una fase, una sala o un final), quan valores una missió, quan demanes una pista a Cota 90 o a Orbital Aqua, i quanta estona hi has jugat. Cada avís diu també si jugues des d'aquesta web, des d'itch.io, amb la versió d'escriptori o des d'un altre lloc. Al servidor només es guarda un comptador per dia, joc, lloc i esdeveniment. No es guarda cap adreça IP, identificador, galeta ni hora exacta, i amb aquestes dades no se't pot identificar.</p>
  <p>Si el teu navegador té activat Global Privacy Control o Do Not Track, els jocs només envien un avís quan comences o continues una partida, per saber quantes se'n juguen. No envien ni fins on arribes, ni quanta estona jugues, ni les valoracions, ni les pistes. Aquest avís tampoc porta res que t'identifiqui, i no venem ni compartim aquestes dades amb ningú. A Verba, en aquest cas no es compta res.</p>

  <h3>Seguretat del servidor</h3>
  <p>Per evitar abusos, el servei d'estadístiques té l'adreça IP de qui hi envia avisos en memòria durant un minut com a màxim, per limitar el nombre de crides. No s'escriu enlloc i s'esborra sola. La base legal és l'interès legítim de mantenir el servei segur (article 6.1.f del RGPD).</p>
  <p>El servidor web que allotja aquesta web no guarda registres d'accés: ni adreces IP, ni quines pàgines visita cadascú, ni dades del navegador.</p>

  <h3>Partides desades</h3>
  <p>Les partides i les preferències del joc es desen al teu navegador, al teu dispositiu. Si no tens compte, no s'envien enlloc (tret de Verba, que ho explica més avall), i les pots esborrar quan vulguis netejant les dades del lloc al navegador. És un emmagatzematge necessari perquè el joc funcioni, i per això no requereix consentiment (article 22.2 de la LSSI).</p>

  <h3>Verba</h3>
  <p>A Verba les ciutats no es desen al navegador, sinó al nostre servidor, a la Unió Europea. Sense correu, guardem les teves ciutats i un nom inventat, lligats al navegador des d'on jugues, i s'esborren soles al cap d'un temps sense jugar-hi. Si hi poses el correu, el guardem perquè puguis entrar-hi des d'altres dispositius.</p>
  <p>El que dius o escrius a l'Artífex s'envia a proveïdors d'intel·ligència artificial perquè et pugui respondre (Anthropic i, si falla, Z.ai; per a la veu, ElevenLabs), que el poden tractar fora de la Unió Europea. Guardem les teves ordres 30 dies. També comptem quins dies hi jugues i quanta estona, per saber com es juga. La base legal és prestar-te el servei que demanes (article 6.1.b del RGPD) i, per al recompte, l'interès legítim de millorar el joc (article 6.1.f). L'avís de privadesa sencer és a les Opcions del joc.</p>

  <h3>El compte, si en vols tenir</h3>
  <p>A Vesper pots desar la partida al teu compte de Mala Herba Soft, per continuar-la des d'un altre navegador. És opcional. Guardem la teva adreça de correu, la partida i quan es va desar, i el dia que es va crear i es va fer servir per última vegada cada sessió. Només ho fem servir perquè puguis recuperar la partida i entrar-hi amb un codi que t'enviem per correu. No t'enviarem publicitat. La base legal és prestar-te el servei que demanes (article 6.1.b del RGPD).</p>
  <p>Ho guardem fins que esborres el compte. Des del mateix joc pots baixar les teves dades i esborrar el compte, que és el mateix per a tots els nostres jocs. En esborrar-lo se'n va tot el que hi tens. Les còpies de seguretat s'esborren soles al cap de 14 dies. Per evitar abusos, durant un dia es guarda quants codis s'han demanat des de cada connexió, sense desar-ne l'adreça IP en clar.</p>

  <h3>Si ens escrius</h3>
  <p>Si escrius a <a :href="`mailto:${legal.correu}`">{{ legal.correu }}</a>, es farà servir la teva adreça i el teu missatge només per respondre't, i no es guardaran més temps del necessari.</p>

  <h3>Els teus drets</h3>
  <p>Pots exercir els drets d'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a <a :href="`mailto:${legal.correu}`">{{ legal.correu }}</a>. Si creus que no s'han respectat, pots presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (<a href="https://www.aepd.es/" rel="noopener">aepd.es</a>).</p>
  </div>
</template>

<style>
:where(html.p-legal) {
body { line-height: 1.65; }
main a { color: var(--sap); }
.legal { padding-block: 24px 48px; }
.legal > * { max-width: 728px; } /* línies curtes, perquè es llegeixi bé */
h1 { font: 600 clamp(1.9rem, 5vw, 2.6rem)/1.1 var(--display); margin: 0 0 8px; }
.upd { color: var(--ink-dim); margin: 0 0 32px; }
h2 { font: 600 1.35rem/1.25 var(--display); margin: 40px 0 10px; padding-top: 24px; border-top: 1px solid var(--line); }
h3 { font-size: 1.05rem; margin: 24px 0 6px; }
p, ul { margin: 0 0 14px; }
ul { padding-left: 1.2em; }
li { margin-bottom: 6px; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 6px 18px; margin: 0 0 14px; }
dt { color: var(--ink-dim); }
dd { margin: 0; overflow-wrap: anywhere; }
@media (max-width: 480px) { dl { grid-template-columns: 1fr; gap: 0; } dd { margin-bottom: 10px; } }
}
</style>
