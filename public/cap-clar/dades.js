// Paraules, dites i preguntes. Les categories no comparteixen cap paraula amb la seva «propera» (L'intrús).
const p = s => s.split(',').map(x => { const [e, w] = x.trim().split(' '); return { e, w } });
export const DIBUIXOS = {
  fruita: p('🍎 poma,🍐 pera,🍊 taronja,🍋 llimona,🍌 plàtan,🍉 síndria,🍇 raïm,🍓 maduixa,🍒 cirera,🍑 préssec,🍍 pinya,🍈 meló'),
  menjar: p('🍞 pa,🥚 ou,🧀 formatge,🍫 xocolata,🍯 mel,🥛 llet,🍪 galeta,🍰 pastís,🍚 arròs,🍷 vi,🥕 pastanaga,🥔 patata,🍆 albergínia,🥒 cogombre'),
  mamifers: p('🐶 gos,🐱 gat,🐴 cavall,🐮 vaca,🐷 porc,🐰 conill,🐑 ovella,🐐 cabra,🦁 lleó,🐯 tigre,🐘 elefant,🐻 ós,🐺 llop,🦊 guineu,🐭 ratolí,🐪 camell'),
  ocells: p('🐔 gallina,🦆 ànec,🦉 mussol,🦅 àguila,🐧 pingüí'),
  transports: p('🚗 cotxe,🚌 autobús,🚲 bicicleta,🚂 tren,✈️ avió,🚢 vaixell,🚁 helicòpter,🚕 taxi,🚜 tractor,🚑 ambulància'),
  roba: p('👗 vestit,👖 pantalons,👔 camisa,👒 barret,👞 sabata'),
  musica: p('🎸 guitarra,🎹 piano,🎻 violí,🎺 trompeta,🥁 tambor,🎷 saxòfon'),
  casa: p('🚪 porta,🔑 clau,📺 televisor,☎️ telèfon,🛁 banyera,💡 bombeta,⏰ despertador,✂️ tisores,☂️ paraigua,📷 càmera'),
  natura: p('🌹 rosa,🌲 avet,☀️ sol,🌙 lluna,⭐ estrella,🍄 bolet,🔥 foc'),
};
export const NOM = {
  fruita: 'Fruites', menjar: 'Coses de menjar', mamifers: 'Mamífers', ocells: 'Ocells', transports: 'Transports', roba: 'Roba i calçat',
  musica: 'Instruments de música', casa: 'Coses de casa', natura: 'Natura', verdura: 'Verdures i hortalisses', rius: 'Rius',
  ciutats: 'Ciutats catalanes', capitals: 'Capitals d\'Europa', paisos: 'Països d\'Europa', pintors: 'Pintors', escriptors: 'Escriptors catalans',
  corda: 'Instruments de corda', vent: 'Instruments de vent', arbres: 'Arbres', flors: 'Flors', eines: 'Eines', mobles: 'Mobles',
  oficis: 'Oficis', peixos: 'Peixos', insectes: 'Insectes',
};
const t = s => s.split(' ');
export const PARAULES = {
  verdura: t('enciam col espinacs carxofa pebrot ceba mongeta pastanaga bròquil carbassó'),
  rius: t('Ebre Segre Ter Llobregat Fluvià Besòs Francolí'),
  ciutats: t('Girona Lleida Tarragona Vic Reus Manresa Figueres Olot Igualada'),
  capitals: t('París Roma Londres Lisboa Madrid Berlín Viena Atenes Praga'),
  paisos: t('França Itàlia Portugal Grècia Alemanya Suècia Noruega Polònia'),
  pintors: t('Miró Dalí Picasso Goya Velázquez Casas Fortuny'),
  escriptors: t('Rodoreda Verdaguer Maragall Pla Espriu Guimerà Oller'),
  corda: t('guitarra violí violoncel contrabaix arpa mandolina'),
  vent: t('trompeta flauta clarinet saxòfon trombó oboè tenora'),
  arbres: t('pi alzina roure faig avet pollancre om'),
  flors: t('rosa clavell margarida lliri tulipa gerani gessamí rosella'),
  eines: t('martell serra tornavís alicates tenalles aixada'),
  mobles: t('cadira taula armari sofà calaixera prestatge butaca'),
  oficis: t('fuster forner paleta metge mestra pagès sabater barber modista'),
  ocells: t('gallina ànec mussol àguila pingüí oreneta gavina merla cigonya perdiu'),
  peixos: t('sardina lluç tonyina bacallà rap orada seitó'),
  insectes: t('mosca formiga abella papallona mosquit escarabat grill'),
};
for (const k in DIBUIXOS) PARAULES[k] ??= DIBUIXOS[k].map(x => x.w);
export const PROPERES = [['rius', 'ciutats'], ['capitals', 'paisos'], ['pintors', 'escriptors'], ['corda', 'vent'], ['arbres', 'flors'],
  ['eines', 'mobles'], ['fruita', 'verdura'], ['mamifers', 'ocells'], ['peixos', 'insectes'], ['oficis', 'eines']];
export const DITES = `Qui no vulgui pols,|que no vagi a l'era.
Qui matina,|fa farina.
A poc a poc|i bona lletra.
De mica en mica|s'omple la pica.
Qui canta,|els seus mals espanta.
Val més boig conegut|que savi per conèixer.
Tal faràs,|tal trobaràs.
Qui dia passa,|any empeny.
Per l'abril,|cada gota val per mil.
A l'estiu,|tota cuca viu.
Pel juny,|la falç al puny.
Cel rogent,|pluja o vent.
Gat escaldat,|amb aigua tèbia en té prou.
Qui té boca,|s'equivoca.
Qui té padrins,|es bateja.
Roda el món|i torna al Born.
Pagant,|Sant Pere canta.
Al pot petit|hi ha la bona confitura.
No diguis blat|fins que no sigui al sac i ben lligat.
Quan el mal ve d'Almansa,|a tots alcança.
Qui paga,|mana.
Feta la llei,|feta la trampa.
Els testos|s'assemblen a les olles.
D'on no n'hi ha,|no en pot rajar.
Bon vent|i barca nova.
Qui la fa,|la paga.
Més val tard|que mai.
Més val prevenir|que curar.
Qui avisa|no és traïdor.
Una flor|no fa estiu.
Ull per ull,|dent per dent.
Qui tot ho vol,|tot ho perd.
A cavall regalat,|no li miris el dentat.
Mans fredes,|cor calent.
Si la Candelera plora,|l'hivern és fora.
Aigua passada|no mou molí.
Qui busca,|troba.
De Joans, Joseps i ases,|n'hi ha a totes les cases.
Cada terra|fa sa guerra.
Com més serem,|més riurem.
Fes bé|i no miris a qui.
Qui no s'arrisca,|no pisca.
Gos que lladra|no mossega.
Any de neu,|any de Déu.
Pel gener,|tanca la porta i encén el braser.
L'home proposa|i Déu disposa.
Tants caps,|tants barrets.
Barcelona és bona|si la bossa sona.
Hostes vingueren|que de casa ens tragueren.
Qui no té cap,|ha de tenir cames.`.split('\n').map(x => x.split('|'));
export const CONVERSES = `Quin era el teu joc preferit quan eres petit o petita?
Què es menjava a casa teva els dies de festa?
Com era el carrer on vas créixer?
Quina cançó et fa venir ganes de ballar?
Quina va ser la teva primera feina?
Recordes algun mestre o alguna mestra? Com era?
Com passàveu els estius?
Quin plat et surt millor? Com es fa?
Quin viatge recordes amb més ganes?
Quina pel·lícula tornaries a veure?
Què feies els diumenges quan eres jove?
Quina olor et porta un bon record?
Qui t'ha fet riure més a la vida?
Com es celebrava la festa major al teu poble o barri?
Quin invent t'ha canviat més la vida?
Recordes la primera vegada que vas veure el mar?
Quin animal has tingut o hauries volgut tenir?
Com vas conèixer el teu millor amic o la teva millor amiga?
Quin consell donaries a algú de vint anys?
Què t'agradava més de l'escola? I què menys?
Quina roba et posaves per anar a mudar?
Quin arbre o quina flor t'agrada més? Per què?
Com escalfàveu la casa a l'hivern?
Quin programa de ràdio o de televisió no et perdies mai?
Quina és la cosa més bonica que t'han regalat?
Si demà poguessis anar on volguessis, on aniries?
Què has après a fer amb les mans?
Quina estació de l'any t'agrada més? Què hi fas?
Quina dita deien sempre a casa teva?
Què t'ha fet contenta o content aquesta setmana?`.split('\n');
