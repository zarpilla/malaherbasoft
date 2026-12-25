# Qui t'ha vist

Un joc de lògica sobre un plànol: algú ha fet una malifeta petita, tothom explica on era i què va veure, i una persona
menteix. Cal descobrir qui és i on era cadascú.

Prova de concepte (2026-12-25): <https://malaherbasoft.cat/qui-tha-vist/>, amb `noindex` i sense enllaçar-la enlloc.

## Regles

1. **Una sola persona menteix.** Tot el que diu és fals. Els altres diuen sempre la veritat.
2. **Qui menteix era al lloc dels fets**, i no hi havia ningú més.
3. **Si tu em veus, jo et veig.** Es mira en línia recta, també a través de les portes. Tapen les parets, però no els
   mobles ni les persones.
4. **Una persona per casella**, i mai damunt d'un moble. «Al costat» vol dir tocant pel costat, dins la mateixa
   habitació; «davant d'una porta», en una casella que hi toca.

## Per què pot enganxar

- **La mirada va i torna.** Si la Rosa diu que va veure en Pep i en Pep diu que no va veure ningú, un dels dos menteix.
- **La mentida també és una pista.** Quan saps qui menteix, gires les seves frases i acabes el plànol.
- **Es juga amb un llapis.** El mateix cas serveix per al paper i per al mòbil, sense comptes ni coneixements.
- **No hi ha morts.** Torrons, una batuta, una clau: és per a tota la família i ens separa dels llibres d'assassinats.

## Com pot créixer

Una sola idea nova per capítol del llibre o per mes al web. No n'hi ha cap de feta.

- **Llums apagats:** qui és a les fosques pot mirar cap enfora, però ningú no el veu.
- **Miralls:** la mirada gira en angle recte.
- **Sense ulleres:** una persona només hi veu a dues caselles.
- **Dos mentiders:** es cobreixen l'un a l'altre.
- **El cas final:** els culpables de cada capítol tornen com a sospitosos de l'últim cas.

## On ho podem portar

- **Un cas cada dia al web**, gratis, amb ratxa i un resultat per compartir.
- **Un llibre** de 60 a 80 casos ordenats per dificultat, amb pistes al final i un epíleg curt per a cada cas.
- **Edicions vestides:** Nadal, festa major, un hotel, un vaixell o els mons dels nostres jocs.
- **Diaris i revistes:** un cas cap en mitja pàgina en blanc i negre.

## Què sabem i què falta

- El públic hi és: [Murdoku](https://www.hachettebookgroup.com/titles/manuel-garand/murdoku-around-the-world/9781454968115/)
  ja té diversos volums i, de la sèrie Murdle, les llibreries n'anuncien més de quatre milions d'exemplars venuts.
- Els 27 casos tenen una sola solució i es resolen raonant, sospitós per sospitós, sense provar caselles a l'atzar.
- **Falta saber si diverteix.** Les frases encara són de màquina, i la dificultat no l'ha provada ningú.
- **Falta buscar a fons** si ja existeix un joc igual, i si el nom és lliure. En una cerca ràpida no n'ha sortit cap.
- **Pas següent:** que cinc o sis persones juguin un cas de cada plànol i ens diguin on s'encallen i si en volen més.

Idees descartades: «Tothom a taula» (seure convidats que no es parlen; massa vista) i «Aigua avall» (comportes i
basses; costa de seguir en paper i no té història).

## Fitxers

| Fitxer | Què és |
| --- | --- |
| `motor.js` | Plànols, testimonis, solucionador, generador i textos de les frases |
| `banc.json` | Els 27 casos, en l'ordre del joc. El primer té una guia escrita a mà a `joc.js`: no el canviïs sense refer-la |
| `banc.js` | Genera casos nous (sobreescriu `banc.json`) |
| `joc.js`, `pagina.html` | La partida i la pàgina |
| `munta.mjs` | Comprova els casos i fa `public/qui-tha-vist/index.html`, que no s'edita a mà |

```sh
node eines/qui-tha-vist/munta.mjs
```
