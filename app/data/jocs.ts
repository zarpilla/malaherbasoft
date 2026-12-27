// Els jocs, en l'ordre en què surten a la home. Aquí hi ha tot el que es repeteix (home, landing, «Els altres jocs»);
// el contingut propi de cada landing és a app/pages/jocs/<slug>.vue.
export interface Imatge { src: string; alt: string; w: number; h: number }
export interface Joc {
  /** La landing és a /jocs/<slug>/ i el joc, a /<slug>/ (o a `url`) */
  slug: string
  /** On es juga, si no és a /<slug>/ */
  url?: string
  titol: string
  /** Curt, per als enllaços */
  nom: string
  accent: string
  jugable: boolean
  /** Art de píxels: les imatges no se suavitzen */
  pixel: boolean
  genere: string
  lema: string
  desc: string
  metadesc: string
  captura: Imatge
  portada: Imatge
  captura2: Imatge
  fitxa: [string, string][]
  /** Files que només surten a la landing */
  fitxaExtra?: [string, string][]
}

export const jocs: Joc[] = [
  {
    slug: "suma-zero",
    titol: "Suma Zero",
    nom: "Suma Zero",
    accent: "#5fd4c4",
    jugable: true,
    pixel: true,
    genere: "Atracament amb cor polític",
    lema: "Repartir tots els diners del món. Què podria sortir malament?",
    desc: "L'Iri és hacker; la Vet, cambrera i mentidera professional. No tenen ni per pizzes. Volen colar-se al Banc Central Mundial Unificat i repartir tots els diners del món a parts iguals. El pla és un desastre. Funciona massa bé.",
    metadesc: "Suma Zero, una aventura gràfica en català i gratuïta: una hacker i una cambrera volen colar-se al banc mundial i repartir tots els diners. Es juga al navegador.",
    captura: { src: "/img/sumazero-joc.png", alt: "Partida a Suma Zero: al bar La Propina, la Vet mira el cartell: «Aquí no es fia, demà sí. La filosofia d'en Tomàs. I la de la banca mundial.»", w: 640, h: 360 },
    portada: { src: "/img/sumazero-portada.png", alt: "Portada de Suma Zero: un pis amb una finestra il·luminada, la ciutat de nit i la torre del banc al fons", w: 640, h: 360 },
    captura2: { src: "/img/sumazero-joc2.png", alt: "L'Iri, al pis d'estudiant, davant dels ordinadors, amb el gat al costat i caixes de pizza per terra", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "4–6 hores"], ["Edat recomanada", "A partir de 12 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [["Finals", "Tres"]],
  },
  {
    slug: "aigua-verne",
    titol: "Aigua Verne",
    nom: "Aigua Verne",
    accent: "#e8a94e",
    jugable: true,
    pixel: true,
    genere: "Comèdia espacial especulativa",
    lema: "L'aigua no s'ha acabat. Està guardada.",
    desc: "Al sistema de Vesper, el Magnat Aurelià Verne bomba l'aigua de tres planetes cap a uns dipòsits en òrbita i la torna a vendre gota a gota, cada dilluns una mica més cara. L'Iri, pilot, i la Vet, enginyera, no volen salvar ningú: volen el pou de la granja del pare. Per tenir-lo, hauran d'obrir els dipòsits el dia que el Magnat s'ho juga tot.",
    metadesc: "Aigua Verne, una aventura gràfica en català i gratuïta: una pilot i una enginyera contra el Magnat que guarda l'aigua de tres planetes. Es juga al navegador.",
    captura: { src: "/img/aiguaverne-joc.png", alt: "Aigua Verne: al saló del palau orbital, l'Aurelià Verne presideix la subhasta davant dels inversors; a la pantalla, el preu de l'aigua s'enfila fins a 112 cèntims el litre", w: 640, h: 360 },
    portada: { src: "/img/aiguaverne-portada.png", alt: "Portada d'Aigua Verne: una etiqueta d'ampolla d'aigua penjada sobre un desert a la posta de sol, amb la Cantimplora aparcada a terra", w: 640, h: 360 },
    captura2: { src: "/img/aiguaverne-joc2.png", alt: "La galeria del palau orbital del Magnat: piscines buides en filera sota una vidriera que dona a l'espai, i un aquari amb els últims peixos d'Aqua", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "5–7 hores"], ["Edat recomanada", "A partir de 12 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [],
  },
  {
    slug: "ultima-arrel",
    titol: "L'Última Arrel",
    nom: "L'Última Arrel",
    accent: "#6fd39a",
    jugable: true,
    pixel: true,
    genere: "Misteri i rebel·lia al bosc",
    lema: "El bosc no té Wi-Fi. Té arrels.",
    desc: "Al Bosc de la Coma, l'empresa NaturaPlus vol plantar arbres de plàstic amb Wi-Fi i vendre aire pur embotellat a l'entrada. Les excavadores han tallat la Xarxa Miceli, l'internet dels fongs que lliga les arrels. La Iri i la Vet, de nenes, tenen un cap de setmana per tornar-la a encendre, abans que arribi el formigó.",
    metadesc: "L'Última Arrel, una aventura gràfica en català i gratuïta, per a tots els públics a partir de 8 anys: dues germanes, un bosc i l'internet dels fongs. Es juga al navegador.",
    captura: { src: "/img/ultimaarrel-joc.png", alt: "L'Última Arrel: la Iri, a la vora del Bosc de la Coma, al costat d'una porteta al peu d'un roure gros; a l'altra banda de la tanca, les excavadores i un cartell de «Bosc 2.0»", w: 640, h: 360 },
    portada: { src: "/img/ultimaarrel-portada.png", alt: "Portada de L'Última Arrel: un roure vell al capvespre, amb una porteta a la soca i, sota terra, les arrels lligades per fils de llum turquesa", w: 640, h: 360 },
    captura2: { src: "/img/ultimaarrel-joc2.png", alt: "La Zona Zero: la gent del poble davant de l'escenari de NaturaPlus, amb una pantalla de «Bosc 2.0» i ampolles gegants d'«Aire Pur»", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "1–1,5 hores"], ["Edat recomanada", "Per a tots els públics, a partir de 8 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [],
  },
  {
    slug: "ni-un-ou",
    titol: "Ni un ou",
    nom: "Ni un ou",
    accent: "#7aaee0",
    jugable: true,
    pixel: true,
    genere: "Thriller amb humor en alta mar",
    lema: "Enmig de l'Atlàntic, ningú pot baixar del vaixell. Tampoc qui menteix.",
    desc: "L'Iri és la maquinista de l'Arenga, el vaixell més petit d'una ONG que mesura la salut de l'Atlàntic Nord. La Vet és la metgessa nova, contractada a última hora. Una nit, la biòloga treu del fons un pot de fang gris: la Mostra 7. A partir d'aleshores, el vaixell té «avaries». Algú de bord menteix, i d'aquí no se'n pot anar ningú.",
    metadesc: "Ni un ou, una aventura gràfica en català i gratuïta: un thriller amb humor en un vaixell enmig de l'Atlàntic, on algú menteix. Es juga al navegador.",
    captura: { src: "/img/niunou-joc.png", alt: "Partida a Ni un ou: l'Iri, a la sala de màquines del vaixell, entre els motors i el quadre de comandament; dalt d'una canonada, en Diu, el gat", w: 640, h: 360 },
    portada: { src: "/img/niunou-portada.png", alt: "Portada de Ni un ou: un vaixell petit de nit en alta mar i, a l'horitzó, una plataforma il·luminada", w: 640, h: 360 },
    captura2: { src: "/img/niunou-joc2.png", alt: "La Vet, al pont, mira pels vidres: «El mar. Gris, de nit i de dia.»", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "3–5 hores"], ["Edat recomanada", "A partir de 12 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [["Finals", "Tres"]],
  },
  {
    slug: "ferro-9",
    titol: "Ferro-9",
    nom: "Ferro-9",
    accent: "#e0894a",
    jugable: true,
    pixel: true,
    genere: "Ciència-ficció retrofuturista",
    lema: "Tres dies per escapar. Cent vint anys per preparar-ho.",
    desc: "L'Iri fa el torn de nit en una fàbrica de ferro-9. La Vet és presonera a La Gavina, una presó en òrbita feta amb les restes d'aquella mateixa fàbrica, i d'aquí a tres dies la «reciclaran». Una finestra de fase les connecta: el que una amaga al passat, l'altra ho troba al present.",
    metadesc: "Ferro-9, una aventura gràfica en català i gratuïta: dues dones separades per 120 anys es passen objectes per una finestra de fase. Es juga al navegador.",
    captura: { src: "/img/ferro9-joc.png", alt: "Partida a Ferro-9: l'Iri, a la sala de calderes de la fàbrica, davant de la caldera encesa; al fons, el capatàs Tul dorm a la cadira", w: 640, h: 360 },
    portada: { src: "/img/ferro9-portada.png", alt: "Portada de Ferro-9: una fàbrica de maó de nit i, a l'altra banda d'una esquerda, una estació en òrbita sobre la Terra", w: 640, h: 360 },
    captura2: { src: "/img/ferro9-joc2.png", alt: "La Vet, a la cel·la de La Gavina, amb un altre pres a la llitera; per la finestreta es veu la Terra", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "3–4 hores"], ["Edat recomanada", "A partir de 12 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [["Finals", "Tres"]],
  },
  {
    slug: "conjura-avet",
    titol: "La Conjura de l'Avet",
    nom: "La Conjura de l'Avet",
    accent: "#e5645c",
    jugable: true,
    pixel: true,
    genere: "Misteri medieval amb humor buròcrata",
    lema: "L'avet ha caigut aquesta nit. L'ordre és d'ahir.",
    desc: "Sant Joan de les Abadesses, any 1017. Una nit de tramuntana, l'avet que l'abadessa Emma va plantar fa 130 anys cau damunt el mur del monestir. Al matí, el jutge del comte ja té escrita l'ordre contra les monges, i el llenyataire és al celler del batlle. Les seves filles, l'Iri, també llenyataire, i la Vet, escrivana del monestir, saben que l'arbre no l'ha tombat el vent.",
    metadesc: "La Conjura de l'Avet, una aventura gràfica en català: un avet caigut, un jutge amb massa papers i dues germanes, l'any 1017. Gratis i al navegador.",
    captura: { src: "/img/conjuraavet-joc.png", alt: "La Conjura de l'Avet: l'avet gegant ajagut damunt el mur del monestir, amb les arrels aixecades; davant l'absis, el jutge del comte al faristol amb l'ordre i la gent del poble sota el plugim", w: 640, h: 360 },
    portada: { src: "/img/conjuraavet-portada.png", alt: "Portada de La Conjura de l'Avet: el monestir de nit sota la tempesta, amb l'avet caigut damunt el mur i un segell de cera vermella entre les arrels", w: 640, h: 360 },
    captura2: { src: "/img/conjuraavet-joc2.png", alt: "L'scriptorium a mitjanit: la Vet entre faristols amb pergamins segellats de vermell, a la llum de les espelmes, davant d'una porta ferrada", w: 640, h: 360 },
    fitxa: [["Tipus", "Aventura gràfica"], ["Durada", "3–4 hores"], ["Edat recomanada", "A partir de 12 anys"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [],
  },
  {
    slug: "vesper",
    titol: "Vesper",
    nom: "Vesper",
    accent: "#7ef0d0",
    jugable: true,
    pixel: false,
    genere: "Naus, núvols i una pilot nova",
    lema: "La pilot nova acaba d'arribar. Ets tu.",
    desc: "Quatre anys després d'Aigua Verne, Kessel S.A. té els drets de l'aire, i amb ells els núvols. La Draga xucla l'aire de les llunes, se'n queda l'aigua i llença la resta. Ets la pilot nova de la Confraria dels Fars, al Moll 7 de Terra-2, i voles amb l'Iri i la Vet d'estació en estació: remolcs, rescats, atracades i sabotatges entre roques. Aquí no disparem mai primer contra ningú.",
    metadesc: "Vesper, un joc de naus en 3D en català: una pilot nova, l'Iri i la Vet contra la Draga que xucla l'aire de les llunes. Gratis i al navegador.",
    captura: { src: "/img/vesper-joc.webp", alt: "Vesper: una nau surt volant de l'hangar del Moll 7, entre bastides i caixes, cap a la pols daurada de Terra-2", w: 1280, h: 720 },
    portada: { src: "/img/vesper-portada.webp", alt: "La Draga, una nau vermella de Kessel S.A., xucla un raig blavós d'aire d'una lluna", w: 1280, h: 720 },
    captura2: { src: "/img/vesper-joc2.webp", alt: "Partida a Vesper: la Bessona, acoblada en ple vol a la mànega de la Cantimplora, sobre Ferrum, amb l'Estació Rovell al fons", w: 1280, h: 720 },
    fitxa: [["Tipus", "Naus i exploració en 3D"], ["Temporades", "2, «Respira» i «El peatge»"], ["Juga a", "Navegador, millor a l'ordinador"]],
  },
  {
    slug: "verba",
    url: "https://verba.malaherbasoft.cat/?lang=ca",
    titol: "Verba: Ningú enrere",
    nom: "Verba",
    accent: "#b79be8",
    jugable: true,
    pixel: false,
    genere: "Utopia feta de paraules",
    lema: "Al principi era el Verb. Ara et toca a tu.",
    desc: "Una illa petita enmig del Llim, el mar gris en què s'ha desfet el món, i una ciutat per fer. No col·loques blocs: els demanes, parlant o escrivint, a l'Artífex, una IA que t'ensenya el que farà i ho construeix quan li dius que sí. No hi ha policia ni guerres. Es tracta que tothom hi visqui bé i que ningú quedi enrere.",
    metadesc: "Verba: Ningú enrere, un joc de construir ciutats on no col·loques blocs: els demanes, parlant o escrivint. Nou arquitectures, en català i al navegador.",
    captura: { src: "/img/verba-joc.webp", alt: "Verba: una ciutat de dos milions d'habitants, amb torres piramidals cobertes de jardins, blocs de teulada vermella, un riu i un llac", w: 1280, h: 720 },
    portada: { src: "/img/verba-portada.webp", alt: "Una ciutat de 50.000 habitants al voltant d'un llac amb passeigs arbrats, i torres fins a la boira", w: 1280, h: 720 },
    captura2: { src: "/img/verba-joc2.webp", alt: "La ciutat de nit, en l'estil Neó del Vel: finestres enceses i places violetes", w: 1280, h: 720 },
    fitxa: [["Tipus", "Construcció de ciutats"], ["Arquitectures", "9, de la mediterrània a la submarina"], ["Juga a", "Navegador, millor a l'ordinador"]],
  },
  {
    slug: "cota-90",
    titol: "Cota 90",
    nom: "Cota 90",
    accent: "#e4cf9f",
    jugable: true,
    pixel: false,
    genere: "Trencaclosques en una presa",
    lema: "Dos-cents catorze dies sense incidents. Fins avui.",
    desc: "Als mapes no té nom: hi posa «cota 90». És una presa de Kessel S.A. amb un poble sencer sota l'aigua, i la Kessel jura que l'embassament és buit. L'Iri hi entra per la claveguera i la Vet, pel moll, a endur-se els plànols de la Draga. Cada sala és un trencaclosques amb caixes, aigua, corrent i càmeres, i de vegades el que fa l'una obre pas a l'altra.",
    metadesc: "Cota 90, un joc de trencaclosques en 3D en català: l'Iri i la Vet entren en una presa de la Kessel, una per cada costat. Gratis i al navegador.",
    captura: { src: "/img/cota90-joc.webp", alt: "Partida a Cota 90: l'Iri, penjada d'una canonada sobre un dipòsit d'aigua que fa passar el corrent, i la Vet, al pis de sota, al costat de les caixes de fusibles", w: 1280, h: 720 },
    portada: { src: "/img/cota90-portada.webp", alt: "Portada de Cota 90: una presa tallada pel mig, de vespre, amb un poble sota l'aigua a l'esquerra, la Vet al moll de dalt i l'Iri a la claveguera de baix", w: 1280, h: 720 },
    captura2: { src: "/img/cota90-joc2.webp", alt: "Partida a Cota 90: l'Iri en una cisterna de pedra que s'omple d'aigua, amb les caixes que comencen a surar", w: 1280, h: 720 },
    fitxa: [["Tipus", "Trencaclosques en 3D"], ["Sales", "90, en nou capítols"], ["Juga a", "Navegador"]],
    fitxaExtra: [],
  },
  {
    slug: "orbital-aqua",
    titol: "Orbital Aqua",
    nom: "Orbital Aqua",
    accent: "#d9a866",
    jugable: true,
    pixel: false,
    genere: "Trencaclosques de gravetat",
    lema: "Cap on cau, això sí que ho triem.",
    desc: "A Aqua ja no hi ha mar. Al voltant hi gira una estació de Kessel S.A., vella i buida, segons la Kessel. La Vet hi entra sola i l'Iri l'atrapa més endavant. A dins, la gravetat va amb palanca: el sostre fa de terra, la paret fa de terra i les caixes cauen cap on tu dius.",
    metadesc: "Orbital Aqua, un joc de trencaclosques en 3D en català: l'Iri i la Vet, en una estació en òrbita on la gravetat es gira amb una palanca. Gratis i al navegador.",
    captura: { src: "/img/orbitalaqua-joc.webp", alt: "Partida a Orbital Aqua: la Vet camina cap per avall pel sostre d'una sala de formigó i empeny una caixa; per la finestra es veu el planeta sec", w: 1280, h: 720 },
    portada: { src: "/img/orbitalaqua-portada.webp", alt: "Portada d'Orbital Aqua: una estació tallada pel mig, amb la Vet a l'entrada, i a sota, entre estrelles, el planeta Aqua sense mar", w: 1280, h: 720 },
    captura2: { src: "/img/orbitalaqua-joc2.webp", alt: "Partida a Orbital Aqua: l'Iri empeny una caixa cap a tres raigs vermells que tallen el pas, amb la Vet al darrere", w: 1280, h: 720 },
    fitxa: [["Tipus", "Trencaclosques en 3D"], ["Sales", "91, en un sol mapa"], ["Juga a", "Navegador"]],
    fitxaExtra: [],
  },
  {
    slug: "lluna-grisa",
    titol: "Lluna Grisa",
    nom: "Lluna Grisa",
    accent: "#b8c4cc",
    jugable: false,
    pixel: false,
    genere: "Exploració en una lluna que no surt als mapes",
    lema: "Aquí no hi ha aigua. Això diu la Kessel.",
    desc: "L'Iri cau a la Lluna Grisa, on segons la Kessel no hi ha res. Hi troba un poble buit, una presa i un raig de llum que aboca aigua al llac. No l'ha de veure ningú. Des de dalt, la Vet l'escolta per la ràdio, fins que la perd i ha de baixar ella.",
    metadesc: "Lluna Grisa, un joc d'exploració en 3D en català: l'Iri i la Vet, per torns, en una lluna on la Kessel amaga aigua robada. Properament, gratis i al navegador.",
    captura: { src: "/img/llunagrisa-joc.webp", alt: "Partida a Lluna Grisa: l'Iri, sola a la plaça d'un poble buit de cases de colors, davant d'un cartell de Kessel S.A. que diu «Trasllat voluntari»; al fons, les muntanyes grises i el raig vermell", w: 1280, h: 720 },
    portada: { src: "/img/llunagrisa-portada.webp", alt: "Portada de Lluna Grisa: l'Iri, amb el vestit i el casc, entre l'herba d'una vall grisa, al costat de la seva nau estavellada; al fons, un poble, un llac i un raig de llum que hi cau del cel", w: 1280, h: 720 },
    captura2: { src: "/img/lluna-grisa/barca-1280.webp", alt: "Partida a Lluna Grisa: l'Iri rema en una barca vella enmig del llac, davant de la presa, que porta KESSEL pintat en lletres vermelles", w: 1280, h: 720 },
    fitxa: [["Tipus", "Exploració i trencaclosques en 3D"], ["Protagonistes", "L'Iri i la Vet, per torns"], ["Juga a", "Navegador, ordinador"]],
    fitxaExtra: [],
  },
]

export function joc(slug: string): Joc {
  const j = jocs.find((j) => j.slug === slug)
  if (!j) throw new Error(`No hi ha cap joc «${slug}»`)
  return j
}
