// Les pantalles de la pausa activa: avís i nivell, la pilota, un exercici per pantalla i el final. Els exercicis i els valors són a pausa-dades.js.
import { h } from './jocs.js?v=20';
import * as E from './pausa-dades.js?v=20';
import { DIBUIXOS } from './pausa-dibuixos.js?v=20';

// k: { P (el que es desa de les pauses), edat, desa, llegeix (text, i què fer després si s'ha premut «Llegeix»), digues, espera, premi, surt, tornaA, canviada }
export function pausa(main, k) {
  const P = k.P; let volSeure = false, torn = 0;
  const boto = (t, f, c, mes) => h('button', { class: c, onclick: f, ...mes }, t), fila = (...b) => h('div', { class: 'fila', 'data-grup': true }, b);
  const llista = l => h('ul', { class: 'avisos' }, l.map(([ic, t]) => h('li', {}, h('span', { class: 'ic', 'aria-hidden': 'true' }, ic), h('span', {}, t))));
  // Cada pantalla nova comença a dalt de tot, i el que corria a l'anterior s'atura
  const pinta = (titol, ...q) => { torn++; k.digues(''); main.replaceChildren(h('h1', { tabindex: -1 }, titol), ...q); main.querySelector('h1').className = 'curt'; main.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); k.canviada() };

  function pregunta() {
    const t = 'T\'aixeques de la cadira sense ajudar-te amb les mans?', resp = si => { P.mans = si; P.nivell = E.proposa(k.edat, si); k.desa(); avis(true) };
    pinta('🤸 Pausa activa', h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, t), h('p', { class: 'com' }, 'És per saber per on començar. Només t\'ho preguntem un cop.'), h('div', { class: 'opcions', 'data-grup': true }, boto('Sí', () => resp(true)), boto('No', () => resp(false)))));
    k.llegeix(t);
  }

  function avis(nou) {
    const s = [['🪑', 'Posa una cadira ferma contra la paret.'], ['✋', 'Tingues a prop un suport ferm, com una taula, per agafar-t\'hi.'], ['🛑', 'Para si tens dolor, mareig o et falta l\'aire.']];
    const desc = h('p', { class: 'com', role: 'status' }), bs = Object.entries(E.NIVELLS).map(([id, n]) => boto(n.nom, () => { P.nivell = id; k.desa(); marca() }, '', { 'data-niv': id }));
    const marca = () => { bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.niv == P.nivell))); desc.textContent = E.NIVELLS[P.nivell].desc };
    marca(); const ini = () => boto('Comencem', () => { P.jocs = 0; k.desa(); pilota() }, 'gran');
    pinta('Abans de començar', h('section', { class: 'joc' }, llista(s), h('p', { class: 'com' }, 'Són 3 o 4 minuts, al teu ritme. Tot es pot fer també a la cadira.'), fila(ini(), boto('Ara no', k.surt))),
      h('section', { class: 'opc' }, h('h2', {}, 'Nivell'), nou ? h('p', { class: 'com' }, 'Et proposem aquest. El pots canviar sempre que vulguis.') : '', h('div', { class: 'fila tres', 'data-grup': true }, bs), desc));
    k.llegeix(`Abans de començar. ${s.map(x => x[1]).join(' ')} El nivell és ${E.NIVELLS[P.nivell].nom}.`);
  }

  function pilota() {
    const t = 'Tens una pilota a mà?', una = (q, com, ...b) => { pinta('🎾 La pilota', h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, q), com ? h('p', { class: 'com' }, com) : '', h('div', { class: 'opcions', 'data-grup': true }, b))); k.llegeix(`${q} ${com}`) };
    una(t, 'Va bé una pilota de tennis. Deixa-la al costat de la cadira.', boto('Sí, en tinc', () => comenca('pilota')), boto('No', () =>
      una('Vols fer servir uns mitjons?', 'Enrotlla\'n un parell ben fort, com una pilota.', boto('Sí, faré servir mitjons', () => comenca('mitjons')), boto('No, sense pilota', () => comenca('')))));
  }

  function comenca(pil) {
    let queden = E.tria(P.nivell, pil, P.abans || []), fets = {}, quants = 0; P.abans = queden.map(x => x.id); k.desa();
    const seguent = () => queden.length ? exercici(queden[0]) : final(quants);
    const canviaNivell = n => { const x = queden[0]; P.nivell = n; k.desa(); queden = E.adapta(queden, n); queden[0]?.base == x.base ? exercici(queden[0]) : seguent() };

    function exercici(x) {
      const perQue = E.seient(x, P.nivell, fets, volSeure), seu = !!perQue, f = E.fitxa(x, P.nivell, seu, pil), t = quants + 1;
      const passa = (fet) => { queden = queden.slice(1); if (fet) { quants++; fets[x.id] = seu ? 'seu' : 'dret' } else queden = E.treu(queden, x.id); seguent() };
      const nota = h('p', { class: 'nota info', role: 'status' }), diu = s => { nota.textContent = s; k.digues(s) };
      const seure = boto('Versió asseguda', () => { if (volSeure || !seu) { volSeure = !volSeure; return exercici(x) } diu(perQue == 'abans' ? 'L\'has fet a la cadira, i ara també.' : perQue == 'pilota' ? 'Amb la pilota, ara toca a la cadira.' : 'Aquest ja es fa a la cadira.') }, '', { 'aria-pressed': String(seu) });
      // El lloc del dibuix: quan es demana la sèrie, hi surten el compte, els números o els colors
      const [a, b] = DIBUIXOS[f.dibuix], dib = h('div', { class: 'postures', html: `${a}<i aria-hidden="true">→</i>${b}` }), lloc = h('div', { class: 'escena', 'data-niv': P.nivell }, dib), r = E.teEstimul(x), regles = h('div', {});
      const pintaRegla = g => { const q = E.regla(pil, g); regles.replaceChildren(...(x.repte == 'gestos' ? [h('ul', { class: 'regla' }, Object.entries(q).map(([c, s]) => h('li', {}, h('b', { class: 'color', style: `--k:${E.COLORS[c]}`, 'data-k': c }, c), h('span', {}, s))))] : [])); return Object.entries(q).map(([c, s]) => `${c}: ${s}.`).join(' ') };
      let textRegla = x.repte == 'gestos' ? pintaRegla(false) : (pintaRegla(false), ''), S = null, i = 0, corre = 0;
      const nomMotor = r ? 'Comença a mostrar' : 'Compta amb mi', atura = () => { corre = 0; motor.textContent = i ? 'Continua' : nomMotor };
      const pas = meu => {
        if (corre != meu || torn != meu) return; const z = S[i++];
        if (!z) { corre = 0; i = 0; S = null; motor.textContent = 'Torna-hi'; if (x.repte == 'gestos') textRegla = pintaRegla(false); lloc.replaceChildren(dib); lloc.parentNode.classList.remove('corrent'); return diu('Ja està! Quan vulguis, prem «Fet».') }
        if (z.girada) { atura(); textRegla = pintaRegla(true); lloc.replaceChildren(h('p', { class: 'enunciat' }, 'Atenció: ara canvia! Mira què vol dir cada color.')); motor.textContent = 'Ja ho tinc, continua'; return k.digues(`Atenció, ara canvia. ${textRegla}`) }
        lloc.replaceChildren(z.mig ? h('p', { class: 'estimul mig' }, z.mig) : z.panell ? h('p', { class: 'estimul color', style: `--k:${E.COLORS[z.panell]}`, 'data-k': z.panell }, z.t) : z.color ? h('p', { class: 'estimul paraula', style: `--k:${E.COLORS[z.color]}` }, z.t) : h('p', { class: 'estimul' }, z.t));
        if (z.diu) k.digues(z.diu); k.espera(() => pas(meu), z.s * 1000);
      };
      const engega = () => { nota.textContent = ''; S ||= E.serie(x, P.nivell, seu); motor.textContent = 'Espera un moment'; const meu = corre = ++torn, c = lloc.parentNode; c.classList.toggle('corrent', r); c.scrollIntoView({ block: 'start' }); pas(meu) }; // corrent: només el color o el número i la regla, perquè es vegi tot sense moure la pàgina
      const motor = boto(nomMotor, () => corre ? (atura(), k.digues('')) : engega());
      const nivells = h('div', { class: 'nivells', hidden: true }, h('div', { 'data-grup': true }, Object.entries(E.NIVELLS).map(([id, n]) => boto(n.nom, () => canviaNivell(id), '', { 'aria-pressed': String(id == P.nivell) }))));
      const obre = boto(`Nivell ${E.NIVELLS[P.nivell].nom.toLowerCase()} ▾`, () => { nivells.hidden = !nivells.hidden; obre.setAttribute('aria-expanded', String(!nivells.hidden)) }, 'tria-nivell', { 'aria-expanded': 'false' });
      pinta(f.nom, h('section', { class: 'joc pausa' }, lloc, h('p', { class: 'quant' }, f.quant), ...f.linies.map(l => h('p', { class: 'instruccio' }, l)), regles, nota, fila(motor)),
        h('div', { class: 'nivell', 'data-grup': true }, obre, h('span', {}, `Exercici ${t} de ${quants + queden.length}`)), nivells,
        h('div', { class: 'peu', 'data-grup': true }, boto('✓ Fet', () => passa(true), 'gran'), seure, boto('Salta', () => passa(false)), boto('Para', para)));
      k.llegeix(`${f.nom}. ${f.quant}. ${f.linies.join(' ')} ${textRegla}`, () => { if (!corre && !r) engega() });
    }

    function para() {
      const t = 'Has parat, i has fet ben fet.', c = 'Seu i descansa. Si el dolor, el mareig o la falta d\'aire no marxen, avisa algú o truca al 112.';
      fi('Descansa', t, c, quants);
    }
    seguent();
  }

  const final = quants => quants ? fi('Pausa feta!', 'Molt bé! T\'has mogut una estona.', 'Beu una mica d\'aigua i respira a poc a poc.', quants) : fi('Avui, no', 'No passa res.', 'La pots fer un altre dia, quan et vingui de gust.', 0);
  function fi(titol, t, c, quants) {
    const g = quants ? k.premi() : null;
    pinta(titol, h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, t), h('p', { class: 'com' }, c), g && h('div', { class: 'premi' + (g.festa ? ' festa' : '') }, g.nodes), fila(k.tornaA ? boto('Torna al joc', k.tornaA, 'gran') : '', boto(k.tornaA ? 'Un altre joc' : 'A la portada', k.surt, k.tornaA ? '' : 'gran'))));
    k.llegeix(`${titol} ${t} ${c} ${g?.diu || ''}`);
  }

  P.nivell in E.NIVELLS ? avis() : pregunta();
}
