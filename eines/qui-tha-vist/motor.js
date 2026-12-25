// Motor de «Qui t'ha vist»: plànol, testimonis, solucionador i generador.
const GENT=[
 {k:'R',nom:'Rosa',art:'la ',f:1},{k:'P',nom:'Pep',art:'en ',f:0},{k:'M',nom:'Mercè',art:'la ',f:1},
 {k:'Q',nom:'Quim',art:'en ',f:0},{k:'N',nom:'Núria',art:'la ',f:1},{k:'B',nom:'Biel',art:'en ',f:0}];
const PLANOLS=[
{n:4,files:['CCCMM','CCCMM','PPPMM','DDPBB','DDPBB'],
 hab:{C:['la cuina','a la cuina'],M:['el menjador','al menjador'],P:['el passadís','al passadís'],D:['el dormitori','al dormitori'],B:['el bany','al bany']},
 crim:'M',portes:[[1,2,1,3],[1,1,2,1],[2,2,2,3],[3,1,3,2],[4,2,4,3]],
 mobles:[[0,0,'nevera','de la nevera'],[0,2,'fogons','dels fogons'],[0,4,'torrons','de la taula dels torrons'],[4,0,'llit','del llit'],[3,4,'banyera','de la banyera']]},
{n:5,files:['EEEECC','EEEECC','TTTTCC','TTTTVV','BBTTVV','BBBVVV'],
 hab:{E:["l’escenari","a l’escenari"],C:['el camerino','al camerino'],T:['la platea','a la platea'],V:['el vestíbul','al vestíbul'],B:['el bar','al bar']},
 crim:'C',portes:[[1,3,1,4],[1,1,2,1],[1,3,2,3],[2,5,3,5],[3,3,3,4],[4,1,4,2],[5,2,5,3]],
 mobles:[[0,0,'piano','del piano'],[0,3,'cortina','del teló'],[0,5,'mirall','del mirall'],[3,0,'butaques','de les butaques'],[5,0,'barra','de la barra'],[5,5,'planta','de la planta'],[3,2,'butaques','de les butaques']]},
{n:6,files:['HHSSSS','HHSSSS','HHPPPP','RRPKKK','RRPKKK','RRTTTT','TTTTTT'],
 hab:{H:['la suite','a la suite'],S:['el saló','al saló'],P:['el passadís','al passadís'],R:['la recepció','a la recepció'],K:['la cuina','a la cuina'],T:['la terrassa','a la terrassa']},
 crim:'R',portes:[[2,1,2,2],[1,3,2,3],[1,1,1,2],[3,1,3,2],[4,2,4,3],[4,4,5,4],[5,1,6,1],[4,2,5,2]],
 mobles:[[0,0,'llit','del llit'],[0,5,'piano','del piano'],[2,5,'planta','de la planta'],[3,0,'taulell','del taulell'],[3,5,'fogons','dels fogons'],[6,5,'planta','de la planta'],[6,0,'gandula','de la gandula'],[0,2,'llar','de la llar de foc']]}];
function prepara(p){
 const H=p.files.length,W=p.files[0].length,h=[],moble=Array(H*W).fill(null);
 p.files.forEach(f=>h.push(...f));p.mobles.forEach(m=>moble[m[0]*W+m[1]]=m);
 const porta=new Set();p.portes.forEach(([a,b,c,d])=>{porta.add((a*W+b)+'-'+(c*W+d));porta.add((c*W+d)+'-'+(a*W+b))});
 const pas=(a,b)=>h[a]===h[b]||porta.has(a+'-'+b);
 const veu=[...Array(H*W)].map(()=>Array(H*W).fill(''));// '' o direcció NSEO
 for(let i=0;i<H*W;i++)for(const [dr,dc,k] of [[-1,0,'N'],[1,0,'S'],[0,1,'E'],[0,-1,'O']]){
  let r=i/W|0,c=i%W,a=i;for(;;){r+=dr;c+=dc;if(r<0||c<0||r>=H||c>=W)break;const b=r*W+c;if(!pas(a,b))break;veu[i][b]=k;a=b}}
 const lliures=h.map((_,i)=>i).filter(i=>!moble[i]);
 const veins=i=>[i-W,i+W,i%W?i-1:-1,i%W<W-1?i+1:-1].filter(j=>j>=0&&j<H*W&&h[i]===h[j]);
 const vora=h.map((_,i)=>veins(i).filter(j=>moble[j]).map(j=>moble[j][2]));
 const alPas=h.map((_,i)=>[i-W,i+W,i%W?i-1:-1,i%W<W-1?i+1:-1].some(j=>porta.has(i+'-'+j)));
 return {...p,H,W,h,moble,porta,pas,veu,lliures,vora,alPas}}
// Testimoni: {t:tipus,v:valor}. Unaris: hab, vora, pas. Binaris: veig, noveig, amb, dir. Globals: compta, sol.
const UN={hab:(M,s,i)=>M.h[i]===s.v,vora:(M,s,i)=>M.vora[i].includes(s.v),pas:(M,s,i)=>M.alPas[i]};
const BI={veig:(M,s,a,b)=>!!M.veu[a][b],noveig:(M,s,a,b)=>!M.veu[a][b],amb:(M,s,a,b)=>M.h[a]===M.h[b],dir:(M,s,a,b)=>M.veu[a][b]===s.d};
const rel=(M,s)=>s.t==='sol'?(a,b)=>M.h[a]===M.h[b]:(a,b)=>!!M.veu[a][b];
function cert(M,s,qui,pos){
 if(UN[s.t])return UN[s.t](M,s,pos[qui]);if(BI[s.t])return BI[s.t](M,s,pos[qui],pos[s.v]);
 const R=rel(M,s);let n=0;pos.forEach((p,j)=>{if(j!==qui&&R(pos[qui],p))n++});return n===(s.t==='sol'?0:s.v)}
// Deducció pura (sense provar caselles): retorna dominis i nombre de voltes, o null si hi ha contradicció.
function dedueix(M,T,L,D){
 const n=T.length;D=D?D.map(d=>d.slice()):T.map((ss,q)=>M.lliures.filter(i=>(M.h[i]===M.crim)===(q===L)&&ss.every(s=>!UN[s.t]||UN[s.t](M,s,i)===(q!==L))));
 let voltes=0;for(;;){let canvi=false;voltes++;
  for(let q=0;q<n;q++){if(!D[q].length){dedueix.buit=q;return null}
   const treu=(k,f)=>{const m=D[k].filter(f);if(m.length<D[k].length){D[k]=m;canvi=true}};
   if(D[q].length===1)for(let k=0;k<n;k++)if(k!==q)treu(k,i=>i!==D[q][0]);
   for(const s of T[q]){const v=q!==L;
    if(BI[s.t]){const f=(a,b)=>a!==b&&BI[s.t](M,s,a,b)===v;treu(q,a=>D[s.v].some(b=>f(a,b)));treu(s.v,b=>D[q].some(a=>f(a,b)))}
    else if(!UN[s.t]){const R=rel(M,s),N=s.t==='sol'?0:s.v;
     const lim=a=>{let mi=0,ma=0;for(let k=0;k<n;k++)if(k!==q){const c=D[k].filter(b=>b!==a);if(c.some(b=>R(a,b)))ma++;if(c.length&&c.every(b=>R(a,b)))mi++}return[mi,ma]};
     treu(q,a=>{const[mi,ma]=lim(a);return v?mi<=N&&N<=ma:!(mi===N&&ma===N)});
     if(v&&N===0)for(let k=0;k<n;k++)if(k!==q)treu(k,b=>D[q].some(a=>a!==b&&!R(a,b)))}}
   const z=D.findIndex(d=>!d.length);if(z>=0){dedueix.buit=z;return null}}
  if(!canvi)return {D,voltes}}}
function solucions(M,T,L,max=2){const out=[];
 (function rec(D){if(out.length>=max)return;const r=dedueix(M,T,L,D);if(!r)return;D=r.D;
  let k=-1;D.forEach((d,i)=>{if(d.length>1&&(k<0||d.length<D[k].length))k=i});
  if(k<0){const pos=D.map(d=>d[0]);if(new Set(pos).size===pos.length&&T.every((ss,q)=>ss.every(s=>cert(M,s,q,pos)===(q!==L))))out.push(pos);return}
  for(const i of D[k]){const E=D.slice();E[k]=[i];rec(E)}})(null);return out}
// Ambigüitat d'un cas: 0 vol dir que cada sospita falsa cau per deducció i la bona ho col·loca tot.
function ambigu(M,T,L){let n=0;for(let q=0;q<T.length;q++){const r=dedueix(M,T,q);
  if(q===L)r.D.forEach(d=>n+=d.length-1);else if(r)n+=4+r.D.reduce((a,d)=>a+Math.min(d.length,4),0)/4}return n}
function genera(M,rnd,temps=4000){
 const ri=n=>rnd()*n|0,tria=a=>a[ri(a.length)],t0=Date.now(),n=M.n;
 while(Date.now()-t0<temps){
  const L=ri(n),crim=M.lliures.filter(i=>M.h[i]===M.crim),fora=M.lliures.filter(i=>M.h[i]!==M.crim),pos=[];
  for(let q=0;q<n;q++){let i;do i=tria(q===L?crim:fora);while(pos.includes(i));pos.push(i)}
  const mobles=[...new Set(M.mobles.map(m=>m[2]))],habs=Object.keys(M.hab);
  const opcions=pos.map((_,q)=>{const o=[];habs.forEach(v=>o.push({t:'hab',v}));mobles.forEach(v=>o.push({t:'vora',v}));o.push({t:'pas'},{t:'sol'},{t:'compta',v:0},{t:'compta',v:1},{t:'compta',v:2});
   for(let k=0;k<n;k++)if(k!==q){o.push({t:'veig',v:k},{t:'noveig',v:k},{t:'amb',v:k});for(const d of 'NSEO')o.push({t:'dir',v:k,d})}
   return o.filter(s=>cert(M,s,q,pos)===(q!==L))});
  const pes={hab:4,vora:4,pas:1,sol:1,compta:5,veig:5,noveig:2,amb:2,dir:2};
  const agafa=(q,ja)=>{const o=opcions[q].filter(s=>!ja.some(j=>j.t===s.t||(BI[j.t]&&BI[s.t]&&j.v===s.v)||(j.t==='compta'&&BI[s.t]&&s.t!=='amb'&&j.v===0)||(s.t==='compta'&&s.v===0&&BI[j.t]&&j.t!=='amb')||(j.t==='sol'&&s.t==='amb')||(j.t==='amb'&&s.t==='sol')));
   const ts=[...new Set(o.map(s=>s.t))];if(!ts.length)return null;let x=rnd()*ts.reduce((a,t)=>a+pes[t],0),t=ts[0];for(t of ts){x-=pes[t];if(x<0)break}return tria(o.filter(s=>s.t===t))};
  const plausible=ss=>M.lliures.some(i=>M.h[i]!==M.crim&&ss.every(s=>!UN[s.t]||UN[s.t](M,s,i)))&&!ss.some(s=>s.t==='pas');
  const nou=q=>{for(let x=0;x<20;x++){const ss=[];for(let k=0;k<2;k++){const s=agafa(q,ss);if(s)ss.push(s)}if(q!==L||plausible(ss))return ss}return null};
  const T=pos.map((_,q)=>nou(q));if(T.some(x=>!x))continue;
  let a=ambigu(M,T,L);
  for(let pas=0;pas<220&&a>0;pas++){const q=ri(n),vell=T[q],x=nou(q);if(!x)continue;T[q]=x;const b=ambigu(M,T,L);if(b<=a)a=b;else T[q]=vell}
  if(a>0)continue;
  const ordre=pos.map((_,q)=>q).sort(()=>rnd()-.5);
  for(const q of ordre)for(let k=T[q].length-1;k>=0&&T[q].length>1;k--){const vell=T[q];T[q]=vell.filter((_,j)=>j!==k);if(ambigu(M,T,L)>0)T[q]=vell}
  const culp=T.map((_,q)=>solucions(M,T,q).length);if(culp.some((c,q)=>c!==(q===L?1:0)))continue;
  return {T,L,pos,voltes:dedueix(M,T,L).voltes}}
 return null}
const DIR={N:'al nord',S:'al sud',E:'a l’est',O:'a l’oest'};
function frase(M,s,q){const g=GENT[q],x=GENT[s.v],nom=x&&x.art+x.nom;switch(s.t){
 case'hab':return`Era ${M.hab[s.v][1]}.`;case'vora':return`Era just al costat ${M.mobles.find(m=>m[2]===s.v)[3]}.`;
 case'pas':return'Era just davant d’una porta.';case'sol':return`Era ${g.f?'sola':'sol'} a l’habitació.`;
 case'compta':return['No vaig veure ningú.','Vaig veure una sola persona.','Vaig veure dues persones, ni més ni menys.'][s.v];
 case'veig':return`Vaig veure ${nom}.`;case'noveig':return`No vaig veure ${nom}.`;case'amb':return`Era a la mateixa habitació que ${nom}.`;
 case'dir':return`Vaig mirar cap ${DIR[s.d]} i hi vaig veure ${nom}.`}}
