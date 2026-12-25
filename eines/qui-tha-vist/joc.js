const CASOS=[
 ['Els torrons de Nadal','A l’hora de la migdiada, algú s’ha acabat el torró de xocolata que l’àvia guardava al menjador.','amb el torró de xocolata a la boca'],
 ['La batuta del mestre','Falta mitja hora per al concert de l’ateneu i la batuta ha desaparegut del camerino.','amb la batuta amagada a la màniga'],
 ['La clau mestra','Són les tres de la matinada a l’hotel i a la recepció falta la clau que obre totes les portes.','amb la clau mestra a la butxaca']];
const COL=['#e4572e','#2f6fde','#8a4fc9','#1c9a7b','#e58aa8','#8c6239'],PEL=['#5a2d17','#2b2118','#d9d9de','#111','#c9782b','#3d2a1c'];
const $=i=>document.getElementById(i),C=60,Ms=PLANOLS.map(prepara);
const maj=q=>(GENT[q].f?'La ':'En ')+GENT[q].nom,min=q=>GENT[q].art+GENT[q].nom;
let S={p:0,k:0,d:{},fets:{}},sel=0,notes=false,hist=[],avis='',be=false;
const M=()=>Ms[S.p],cas=()=>BANC[S.p][S.k],clau=()=>S.p+'-'+S.k;
let paper=false;const buit=()=>({pos:Array(M().n).fill(null),not:{},ment:null,net:[]});
const E=()=>paper?buit():S.d[clau()]||=buit();
const desa=()=>{try{localStorage.setItem('quithavist1',JSON.stringify(S))}catch{}};
// Cara: els ulls miren cap a qui veuen; si no veuen ningú, es tanquen.
function cara(q,mira){const p=PEL[q],[dx,dy]=mira||[0,0],ulls=mira===null?'<path d="M-10-1q4 3 8 0M2-1q4 3 8 0" fill="none" stroke="#15130e" stroke-width="1.8"/>':
 `<g fill="#fff" stroke="#15130e" stroke-width=".8"><circle cx="-6" cy="-1" r="4.6"/><circle cx="6" cy="-1" r="4.6"/></g><g fill="#15130e"><circle cx="${-6+dx*2.3}" cy="${-1+dy*2.3}" r="2.2"/><circle cx="${6+dx*2.3}" cy="${-1+dy*2.3}" r="2.2"/></g>`;
 const pel=['<path d="M-17 13V-3a17 17 0 0134 0v16h-6V-4q-11 0-16-6-2 5-6 6v17z"/>','<path d="M-15-3q-2-15 15-15T15-3q-4-6-9-6-9 0-13-1-5 2-8 7z"/>','<circle cy="-18" r="6"/><path d="M-15-2q0-15 15-15T15-2Q9-10 0-10T-15-2z"/>','<path d="M-15-4l1-11 5 3 3-7 5 5 5-6 2 7 7-2 2 11Q8-10 0-10t-15 6z"/>','<path d="M-14-3q-1-14 14-14T14-3Q6-5 2-11-4-4-14-3z"/><circle cx="-16" cy="4" r="5.5"/><circle cx="16" cy="4" r="5.5"/>','<path d="M-15-4q0-13 15-13T15-4zM15-7h7v3h-9z"/>'][q];
 return `<circle r="22" fill="${COL[q]}" stroke="#15130e" stroke-width="2"/><ellipse cy="2" rx="13.5" ry="14.5" fill="${q%2?'#e9b98f':'#f6d3b3'}"/><g fill="${p}">${pel}</g>${ulls}<path d="M-4 9q4 ${mira===null?0:3} 8 0" fill="none" stroke="#15130e" stroke-width="1.6"/>${q===3?'<path d="M-5 6.5q5-3 10 0" stroke="#111" stroke-width="2.6" fill="none"/>':''}`}
const lletra=q=>`<circle cx="16" cy="16" r="8.5" fill="#15130e"/><text x="16" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${GENT[q].k}</text>`;
const L='fill="none" stroke="#15130e" stroke-width="1.8" stroke-linejoin="round"',F='fill="#15130e"';
const MOB={nevera:`<path ${L} d="M-9-14H9V14H-9zM-9-4H9M-5-10v3M-5 0v5"/>`,fogons:`<path ${L} d="M-13-13H13V13H-13z"/><g ${L}><circle cx="-6" cy="-6" r="4"/><circle cx="6" cy="-6" r="4"/><circle cx="-6" cy="6" r="4"/><circle cx="6" cy="6" r="4"/></g>`,
 torrons:`<path ${L} d="M-17-11H17V11H-17z"/><path fill="#6b3a1c" d="M-12-6H-2V6H-12z"/><path fill="#e3b268" d="M2-6H12V6H2z"/><path stroke="#fff" d="M-12 0H-2M-7-6V6"/>`,
 llit:`<path ${L} d="M-12-16H12V15H-12zM-12-5H12"/><path ${F} d="M-8-13H8v5H-8z"/>`,banyera:`<rect ${L} x="-12" y="-16" width="24" height="32" rx="7"/><rect ${L} x="-8" y="-9" width="16" height="21" rx="6"/><circle ${F} cy="-12.500" r="1.6"/>`,
 piano:`<path ${F} d="M-16 8V-6q0-9 9-9t10 6 13 5V8z"/><path fill="#fff" stroke="#15130e" d="M-16 8H16v6H-16z"/><path stroke="#15130e" d="M-10 8v6M-4 8v6M2 8v6M8 8v6"/>`,cortina:`<path fill="#d6202a" stroke="#15130e" stroke-width="1.8" d="M-17-14H17V13q-4 4-8 0-4 4-9 0-4 4-9 0-4 4-8 0z"/><path stroke="#15130e" d="M-9-14V13M0-14V13M9-14V13"/>`,
 mirall:`<ellipse ${L} cx="0" cy="-3" rx="10" ry="13"/><path ${L} d="M-4-7L3-13M-5 0L5-8M0 10v5M-8 15H8"/>`,butaques:`<g ${L}><rect x="-17" y="-11" width="15" height="20" rx="4"/><rect x="2" y="-11" width="15" height="20" rx="4"/><path d="M-17-3h15M2-3h15"/></g>`,
 barra:`<path ${F} d="M-17 0H17v5H-17z"/><path ${L} d="M-14 5v10H14V5M-9 0v-10h-2M-9-10h4V0M5-10h9l-4 5v5M10-5l-5-5"/>`,planta:`<path ${F} d="M-7 5H7L5 15H-5z"/><path fill="#1c9a7b" stroke="#15130e" stroke-width="1.3" d="M0 5Q-15 3-14-9-3-8 0 5zM0 5Q15 3 14-9 3-8 0 5zM0 5Q-7-8 0-17 7-8 0 5z"/>`,
 taulell:`<path ${L} d="M-17-3H17V13H-17z"/><path ${F} d="M-17-5H17v4H-17zM-5-6a5 5 0 0110 0zM-1-13h2v3h-2z"/>`,gandula:`<path ${L} d="M-15-10L-6 5H16M-9 5v8M12 5v8M-12-5L-3 1"/>`,llar:`<path ${L} d="M-16 14V-13H16V14H8V-3H-8V14z"/><path fill="#e4572e" d="M-5 14q-2-7 3-13 1 4 4 5 3 3 2 8z"/>`};
const ETI={nevera:'nevera',fogons:'fogons',torrons:'torrons',llit:'llit',banyera:'banyera',piano:'piano',cortina:'teló',mirall:'mirall',butaques:'butaques',barra:'barra',planta:'planta',taulell:'taulell',gandula:'gandula',llar:'llar de foc'};
function ullada(q,pos){const m=M();if(pos[q]===null)return[0,0];const V={N:[0,-1],S:[0,1],E:[1,0],O:[-1,0]};let r=null,d0=99;
 pos.forEach((b,j)=>{if(j===q||b===null)return;const k=m.veu[pos[q]][b];if(!k)return;const d=Math.abs(b%m.W-pos[q]%m.W)+Math.abs((b/m.W|0)-(pos[q]/m.W|0));if(d<d0){d0=d;r=V[k]}});return r}
function tauler(){const m=M(),e=E(),X=i=>i%m.W*C,Y=i=>(i/m.W|0)*C,focus=document.activeElement?.dataset?.c;let o='',parets='',retols='',vistes=new Set();
 const ps=sel!==null?e.pos[sel]:null;
 for(let i=0;i<m.H*m.W;i++){const veu=ps!==null&&ps!==i&&m.veu[ps][i];
  o+=`<rect x="${X(i)}" y="${Y(i)}" width="${C}" height="${C}" fill="${m.h[i]===m.crim?'#ffd21f':'#fff'}" stroke="#bdb8a8" stroke-width=".8"/>`;
  if(veu)o+=`<rect x="${X(i)+3}" y="${Y(i)+3}" width="${C-6}" height="${C-6}" rx="4" fill="${COL[sel]}" opacity=".2"/>`;
  if(m.moble[i])o+=`<g transform="translate(${X(i)+30} ${Y(i)+29}) scale(.88)">${MOB[m.moble[i][2]]}</g><text x="${X(i)+30}" y="${Y(i)+55}" text-anchor="middle" font-size="10.5" fill="#15130e">${ETI[m.moble[i][2]]}</text>`;
  if(!vistes.has(m.h[i])){vistes.add(m.h[i]);const n=m.hab[m.h[i]][0].replace(/^(la |el |l’)/,'');retols+=`<text x="${X(i)+5}" y="${Y(i)+12.5}" font-size="11.500" font-weight="750" fill="#15130e" stroke="${m.h[i]===m.crim?'#ffd21f':'#fff'}" stroke-width="3" paint-order="stroke">${n[0].toUpperCase()+n.slice(1)}</text>`}
  for(const [j,x,y,x2,y2] of [[i%m.W<m.W-1?i+1:-1,C,0,C,C],[i+m.W<m.H*m.W?i+m.W:-1,0,C,C,C]])if(j>=0&&m.h[i]!==m.h[j]){const a=X(i)+x,b=Y(i)+y,c=X(i)+x2,d=Y(i)+y2;
   if(m.porta.has(i+'-'+j)){const h=a===c;parets+=h?`M${a} ${b}V${b+11}M${a} ${d}V${d-11}`:`M${a} ${b}H${a+11}M${c} ${b}H${c-11}`}else parets+=`M${a} ${b}L${c} ${d}`}}
 o+=`<path d="${parets}" stroke="#15130e" stroke-width="5" stroke-linecap="square"/><rect width="${m.W*C}" height="${m.H*C}" fill="none" stroke="#15130e" stroke-width="6"/>`;
 e.pos.forEach((a,q)=>e.pos.forEach((b,r)=>{if(r>q&&a!==null&&b!==null&&m.veu[a][b])o+=`<path d="M${X(a)+30} ${Y(a)+30}L${X(b)+30} ${Y(b)+30}" stroke="#d6202a" stroke-width="2.500" stroke-dasharray="2 6" stroke-linecap="round"/>`}));
 for(const i in e.not)if(!e.pos.includes(+i))e.not[i].forEach(q=>o+=`<text x="${X(+i)+12+q%3*18}" y="${Y(+i)+32+(q/3|0)*18}" text-anchor="middle" font-size="15" font-weight="800" fill="${COL[q]}" stroke="#fff" stroke-width="2.500" paint-order="stroke">${GENT[q].k}</text>`);
 e.pos.forEach((a,q)=>{if(a!==null)o+=`<g transform="translate(${X(a)+30} ${Y(a)+31})">${q===sel?'<circle r="26" fill="none" stroke="#15130e" stroke-width="2.500"/>':''}${cara(q,ullada(q,e.pos))}${lletra(q)}</g>`});
 o+=retols;
 m.lliures.forEach(i=>{const q=e.pos.indexOf(i),n=m.hab[m.h[i]][0];o+=`<rect data-c="${i}" role="button" tabindex="0" aria-label="${n}, fila ${(i/m.W|0)+1}, columna ${i%m.W+1}${q>=0?', '+GENT[q].nom:''}" x="${X(i)}" y="${Y(i)}" width="${C}" height="${C}" fill="transparent" style="cursor:pointer"/>`});
 const w=m.W*C;o+=`<g transform="translate(${w+17} 22)"><path d="M0-14L6 4 0 0-6 4z" fill="#15130e"/><text y="19" text-anchor="middle" font-size="13" font-weight="800">N</text></g>`;
 $('tauler').innerHTML=`<svg viewBox="-4 -4 ${w+36} ${m.H*C+8}" font-family="Archivo,Arial,sans-serif" role="group" aria-label="Plànol">${o}</svg>`;
 if(focus)document.querySelector(`[data-c="${focus}"]`)?.focus()}
// El primer cas s'explica pas a pas: diu el primer pas que encara no és fet.
function guia(){const e=E(),p=e.pos;if(S.p||S.k||S.fets['0-0'])return'';
 if(p[0]!==1)return'<b>Primer cas, amb ajuda.</b> En Pep va mirar cap al nord i va veure la Rosa. Ella era al costat de la nevera, i allà només hi ha dues caselles: en una, la paret la taparia. Tria la Rosa i posa-la a l’altra.';
 if(p[2]!==7)return'La Mercè era al costat dels fogons. Només hi ha dues caselles que els toquen, i en una ja hi ha la Rosa. Tria la Mercè i posa-la a l’altra.';
 if(p[1]!==11)return'Ara en Pep: té la Rosa just al nord. Però la Mercè no va veure ningú, i a la cuina l’hauria vist. Posa’l a l’altra banda de la porta.';
 if(e.ment!==3)return'En Quim diu que era al costat de la banyera i que va veure algú. Des d’allà no podia veure cap dels altres. Ja tens qui menteix: prem «Menteix» a la seva fitxa.';
 if(p[3]!==3)return'Qui menteix era al lloc dels fets, sol. La Mercè no el va veure per la porta. I no va veure «una sola persona», perquè això també és mentida: des de la fila del passadís hauria vist en Pep. Només queda una casella.';
 return'Tothom és a lloc. Prem «Comprova».'}
function pinta(){const m=M(),e=E(),c=cas();
 $('plans').innerHTML=CASOS.map((x,i)=>`<button data-p="${i}" aria-pressed="${i===S.p}">${x[0]}</button>`).join('');
 $('nums').innerHTML=BANC[S.p].map((_,i)=>`<button data-k="${i}" class="${S.fets[S.p+'-'+i]?'fet':''}" aria-pressed="${i===S.k}" aria-label="Cas ${i+1}">${i+1}</button>`).join('');
 $('cas').textContent=CASOS[S.p][0]+', cas '+(S.k+1);$('conte').textContent=CASOS[S.p][1];
 $('gent').innerHTML=c.T.map((ss,q)=>`<div class="fitxa ${q===sel?'sel':''} ${e.ment===q?'mentida':''}" data-q="${q}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${cara(q,e.pos[q]===null?[0,0]:ullada(q,e.pos))}${lletra(q)}</svg><button class="qui" aria-pressed="${q===sel}"><b>${GENT[q].nom}</b>${ss.map(s=>`<span>${frase(m,s,q)}</span>`).join('')}${e.net.includes(q)?'<small>Diu la veritat</small>':''}</button><button class="m" aria-pressed="${e.ment===q}">Menteix</button></div>`).join('');
 $('mode').setAttribute('aria-pressed',notes);$('desfes').disabled=!hist.length;
 $('avis').className=be?'be':'';$('avis').innerHTML=avis||guia()||(notes?'Notes: toca una casella per apuntar-hi la inicial de la persona triada.':`Tria una persona i toca la casella on era. Els ulls miren cap a qui veuen; si no veuen ningú, es tanquen.`);
 tauler();desa()}
const guarda=()=>{hist.push(JSON.stringify(E()));if(hist.length>200)hist.shift();avis='';be=false};
function toca(i){const e=E(),q=e.pos.indexOf(i);
 if(notes){if(q>=0||sel===null)return;guarda();const a=e.not[i]||[];e.not[i]=a.includes(sel)?a.filter(x=>x!==sel):[...a,sel]}
 else if(q>=0&&q!==sel)sel=q;else if(q>=0){guarda();e.pos[q]=null}else if(sel!==null){guarda();const nou=e.pos[sel]===null;e.pos[sel]=i;if(nou&&e.pos.includes(null)){let s=sel;do s=(s+1)%e.pos.length;while(e.pos[s]!==null);sel=s}}
 pinta()}
function obre(p,k){S.p=p;S.k=k;sel=0;hist=[];avis='';be=false;pinta()}
// El següent cas per resoldre: primer els del mateix plànol, després els altres.
function seguent(){for(let i=0;i<CASOS.length;i++){const p=(S.p+i)%CASOS.length,n=BANC[p].length;for(let j=1;j<=n;j++){const k=((i?-1:S.k)+j+n)%n;if(!S.fets[p+'-'+k])return[p,k]}}return null}
function comprova(){const m=M(),e=E(),c=cas(),mal=[];be=false;
 if(e.pos.includes(null)){avis='Encara falta col·locar algú.';return pinta()}
 if(e.ment===null){avis='Falta marcar qui menteix.';return pinta()}
 e.pos.forEach((x,q)=>{const alloc=m.h[x]===m.crim,q0=q===e.ment;if(q0&&!alloc)mal.push(`${maj(q)} menteix, però no és al lloc dels fets.`);if(!q0&&alloc)mal.push(`${maj(q)} és al lloc dels fets i no menteix.`);
  c.T[q].forEach(s=>{const v=cert(m,s,q,e.pos);if(v===q0)mal.push(`${maj(q)}: «${frase(m,s,q)}» hauria de ser ${q0?'fals':'veritat'} i no ho és.`)})});
 if(mal.length)avis='Encara no quadra.<ul>'+mal.map(x=>`<li>${x}</li>`).join('')+'</ul>';
 else{be=true;S.fets[clau()]=1;const q=e.ment;avis=`<b>Cas resolt.</b> ${maj(q)} era ${GENT[q].f?'sola':'sol'} ${m.hab[m.crim][1]}, ${CASOS[S.p][2]}.${seguent()?'<button id="seg">Cas següent</button>':' Ja els tens tots!'}`}
 pinta()}
function pista(){const m=M(),e=E(),c=cas();guarda();
 let q=c.T.findIndex((_,i)=>i!==c.L&&!e.net.includes(i)&&e.ment===i);if(q<0)q=c.T.findIndex((_,i)=>i!==c.L&&!e.net.includes(i));
 if(q>=0&&e.ment!==c.L){dedueix(m,c.T,q);const b=dedueix.buit;e.net.push(q);if(e.ment===q)e.ment=null;
  avis=`Suposa que ${min(q)} menteix i segueix les altres frases: arribaràs a un punt on no queda cap casella per ${GENT[b].f?'a la ':'a en '}${GENT[b].nom}. Per tant, ${min(q)} diu la veritat.`}
 else if(e.ment!==c.L){e.ment=c.L;avis=`Tots els altres diuen la veritat. Només pot mentir ${min(c.L)}.`}
 else{const r=c.pos.findIndex((x,i)=>e.pos[i]!==x);if(r<0){hist.pop();avis='Ja ho tens tot. Prem «Comprova».'}else{const o=e.pos.indexOf(c.pos[r]);if(o>=0)e.pos[o]=null;e.pos[r]=c.pos[r];avis=`${maj(r)} era ${m.hab[m.h[c.pos[r]]][1]}. Ja és al plànol.`}}
 pinta()}
$('plans').onclick=e=>{const b=e.target.closest('[data-p]');if(b)obre(+b.dataset.p,0)};
$('nums').onclick=e=>{const b=e.target.closest('[data-k]');if(b)obre(S.p,+b.dataset.k)};
$('gent').onclick=e=>{const f=e.target.closest('[data-q]');if(!f)return;const q=+f.dataset.q,m=e.target.closest('.m');if(m){guarda();E().ment=E().ment===q?null:q}else sel=q;pinta();document.querySelector(`[data-q="${q}"] ${m?'.m':'.qui'}`).focus({preventScroll:true})};
$('tauler').onclick=e=>{const r=e.target.closest('[data-c]');if(r)toca(+r.dataset.c)};
$('tauler').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.c){e.preventDefault();toca(+e.target.dataset.c)}};
$('avis').onclick=e=>{if(e.target.id==='seg'){obre(...seguent());$('plans').scrollIntoView({block:'start'})}};
$('paper').onclick=()=>{const s=sel;paper=true;sel=null;pinta();window.print();paper=false;sel=s;pinta()};
$('mode').onclick=()=>{notes=!notes;avis='';pinta()};$('prova').onclick=comprova;$('pista').onclick=pista;
$('desfes').onclick=()=>{if(hist.length){S.d[clau()]=JSON.parse(hist.pop());avis='';be=false;pinta()}};
$('buida').onclick=()=>{guarda();delete S.d[clau()];pinta()};
try{const x=JSON.parse(localStorage.getItem('quithavist1'));if(x&&BANC[x.p]?.[x.k])S=x}catch{}
pinta();
}</script></body></html>
