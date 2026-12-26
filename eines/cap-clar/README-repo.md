# Cap clar

Jocs per exercitar la memòria i passar l'estona, pensats per a gent gran: lletra que es pot fer molt gran, botons grossos, sense
temps ni arrossegar, i una manera de jugar amb un sol botó. Hi ha 54 jocs (memòria, càlcul, llengua, lògica, geometria, cultura…),
272 menes d'exercicis i 10 nivells, de molt fàcil a molt difícil. Tot és en català.

S'hi juga a <https://malaherbasoft.cat/cap-clar/>. Els punts, les medalles, els noms i les edats es desen només al navegador de qui juga.

## Fer-lo anar

És HTML, CSS i JavaScript sense dependències ni compilació:

```bash
python3 -m http.server 8000 -d public   # i obre http://localhost:8000/cap-clar/
for f in eines/cap-clar/prova*.mjs; do node "$f" || break; done   # les proves (Node 22 o més nou)
```

La lletra de la web (`/fonts/`) no és aquí: en local surt amb la del sistema.

## Què hi ha

- `public/cap-clar/`: el joc. `app.js` (pantalles i perfils), `jocs.js` (els jocs), `logica.js` i `figures.js` (generadors),
  `mates.js`, `llengua.js` i `mes.js` (exercicis), `dades.js` i `cultura.js` (paraules, dites i preguntes), `premis.js` (punts i medalles).
- `pausa-dades.js` (nivells, repeticions i exercicis de les pauses actives: valors orientatius, per revisar amb un fisioterapeuta), `pausa.js`
  (les seves pantalles) i `pausa-dibuixos.js` (els ninots), també a `public/cap-clar/`.
- `eines/cap-clar/`: les proves.
- `cap-clar-servidor/`: un servidor petit per jugar de dos en dos. Encara no està engegat (`SALA` a `app.js`).

Aquest repositori és una còpia: el codi es treballa al de la web de Mala Herba Soft i d'allà es publica.
