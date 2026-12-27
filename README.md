# Mala Herba Soft

Web del segell (malaherbasoft.cat): aventures gràfiques en català, gratuïtes i per jugar al navegador.

Feta amb [Nuxt](https://nuxt.com), generada estàtica i sense el JavaScript de Vue al navegador.

- `app/pages/`: una pàgina per fitxer. `index.vue` és `/`, `avis-legal.vue` és `/avis-legal/` i `jocs/<joc>.vue` és
  `/jocs/<joc>/`, la landing de cada joc (el joc mateix és a `/<joc>/`). A les landings, les frases són les del joc,
  literals: si canvien al joc, s'han de canviar aquí. No expliquen res que reveli el final.
- `app/data/jocs.ts`: les dades de cada joc (títol, lema, fitxa, imatges…) que surten a la home, a la landing i a «Els
  altres jocs». Un joc nou s'hi ha d'afegir, i fer-ne la pàgina.
- `app/components/`: la capçalera (`Capcalera.vue`), el peu (`Peu.vue`), comuns a tot arreu, i les peces dels jocs.
- `app/assets/css/`: `base.css` (totes les pàgines) i `joc.css` (les landings de les aventures). Els estils de
  cada pàgina van dins de `:where(html.p-…)`, perquè no n'afectin cap altra.
- `public/`: els fitxers que es publiquen tal com són. `joc.js` i `verba.js` fan l'escena que es toca i les captures
  ampliades. Els camins sempre comencen per `/` (`/img/…`). En generar la web, a cada `/img/…` de l'HTML s'hi afegeix
  `?v=` amb el hash de la imatge (`nuxt.config.ts`): quan es refà una captura, el navegador la torna a baixar. Una
  imatge que no existeix fa fallar la generació.
- `public/img/<joc>/`: les captures de cada landing (1280 d'ample, escapçades on comença el tauler; es fan amb
  `eines/captures.mjs`) i `og.jpg`, la imatge per compartir.
- `public/img/og.jpg`: la imatge per compartir la portada de la web (1200×630): el logo, el lema i les `og.jpg` dels
  jocs en mosaic. Es fa amb `eines/og-portada/og.html` (vegeu [`eines/README.md`](eines/README.md)).
- L'avís legal (LSSI): les dades del titular no són al repositori. En local, copia `.env.example` a `.env` i omple'l; a
  GitHub són els secrets `LEGAL_TITULAR`, `LEGAL_NIF`, `LEGAL_DOMICILI` i `LEGAL_CORREU`.
- `public/fonts/`: Pixelify Sans i Atkinson Hyperlegible (subconjunt llatí, OFL), servides des de la web perquè cap visita passi per Google.
- `public/img/`: la portada de cada joc (la pantalla de títol sense els botons, 640×360, com els jocs) i dues captures de partida
  (`*-joc.png`, `*-joc2.png`), que es fan amb les eines d'[`eines/`](eines/README.md). Es mostren pixelades.
- `referencia/`: les fitxes de sales de cada joc (`*-sales.png`), només com a referència; la web no les fa servir.
  Es fan amb `npm run full-sales` des de `../jocs-benne/games/<joc>/`, que les escriu aquí directament.
  També hi ha la [valoració dels sis jocs](referencia/valoracio-jocs.md): puntuacions de dificultat, durada, humor,
  originalitat, coherència i altres aspectes.

```bash
nvm use          # Node 24
npm ci
npm run dev       # http://localhost:3000 (en canviar res, recarrega la pàgina)
npm run build     # la genera a .output/public
npm run preview
```

`public/tot-quadra/` és un joc sencer en un sol fitxer («Tot quadra», puzle de sumes, prototip): és a `/tot-quadra/`, amb `noindex` i
sense enllaçar-lo enlloc. Els nivells surten d'unes llavors (`SEEDS`) triades perquè tinguin una sola solució.

`public/qui-tha-vist/` és «Qui t'ha vist», un joc de lògica (qui menteix, sobre un plànol), prova de concepte en un sol fitxer: és a
`/qui-tha-vist/`, amb `noindex` i sense enllaçar-lo enlloc. No s'edita a mà: el fa `node eines/qui-tha-vist/munta.mjs`. La proposta sencera
(regles, com pot créixer, on portar-lo i què falta) és a [`eines/qui-tha-vist/README.md`](eines/qui-tha-vist/README.md).

`public/persones/` és el visor de la prova pilot de persones 3D pròpies, temporal: és a `/persones/`, amb `noindex` i sense enllaçar-lo enlloc. No
s'edita aquí: el fa `persones/eines/publica.sh`, fora d'aquest repo.

`public/cap-clar/` és «Cap clar», jocs per exercitar la memòria pensats per a gent gran (lletra que creix, sense temps ni arrossegar,
manera d'un sol botó): és a `/cap-clar/`, amb `noindex` i sense enllaçar-lo enlloc. Les paraules i les dites són a `dades.js`, els generadors a
`logica.js` i `figures.js` (geometria i lògica) (es proven amb `node eines/cap-clar/prova.mjs` i `prova-figures.mjs`) i els jocs a `jocs.js`.
Els exercicis curts (228 tipus de preguntes de matemàtiques, llengua i enginy) són a `mates.js` i `llengua.js`, i els punts, rangs i medalles a `premis.js` (`prova-premis.mjs`; res no baixa mai, a posta) i les persones de cada aparell a `gent.js` (`prova-gent.mjs`). Cada exercici és `[nom, nivell mínim, nivell màxim, generador]`, i
`cultura.js` (dites, preguntes i converses) i `mes.js` (exercicis per als temes de `mates.js` i `llengua.js`) hi afegeixen contingut: 272 exercicis en total.
Hi ha una còpia pública del codi a <https://github.com/zarpilla/cap-clar>: després d'un commit, `eines/cap-clar/puja-repo.sh` la posa al dia.
Els generadors van de l'1 al 15; la persona veu 10 nivells (`DIF` a `logica.js`). `node eines/cap-clar/prova-exercicis.mjs [mostra]` els comprova tots i n'ensenya exemples.
«Jugar amb algú» (`taula.js`) necessita el servidor de [`cap-clar-servidor/`](cap-clar-servidor/README.md), que no el publica la CI: ara és apagat (`SALA` a `app.js`). En canviar res, apuja el `?v=` a `index.html` i als `import`.

Les adreces antigues (`/verba.html`…) redirigeixen a les noves: es generen a `nuxt.config.ts`.

## Desplegament

Cada push a `main` genera la web i publica `.output/public/` a malaherbasoft.cat amb GitHub Actions
(`.github/workflows/deploy.yml`), per rsync cap a
`/var/www/malaherbasoft.cat/public_html` del servidor. Si el missatge del commit
conté `[skip deploy]`, no es desplega. També es pot llançar a mà des de la
pestanya Actions (*Run workflow*).

Els jocs (`/ni-un-ou/`, `/ferro-9/`, `/suma-zero/`, `/aigua-verne/`, `/ultima-arrel/`, `/conjura-avet/`) els publica la CI del repo dels jocs, cadascun a la
seva carpeta. `/vesper/` i `/cota-90/` els publica la CI del repo de cadascun (`zarpilla/Vesper` i `zarpilla/cota-90`). El `rsync --delete` d'aquí les exclou totes: un joc nou s'hi ha d'afegir.

## Estadístiques

`api/` és un servei petit que compta partides, actes, finals i temps de joc, de forma anònima. No es
desplega amb la web: vegeu [api/README.md](api/README.md).

Les visites de la web les envia `public/visites.js` al panell (`/api/e`): pàgina i procedència, sense galetes ni
identificadors. Es veuen a la portada del panell, a «La web».
Perquè les teves no comptin, obre un cop <https://malaherbasoft.cat/?no-em-comptis> a cada navegador (`?compta-m` ho desfà).

Pendent:
- Durada i edat de cada joc (ara són provisionals).
