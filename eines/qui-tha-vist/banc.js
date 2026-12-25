// Genera casos nous a banc.json i els comprova per força bruta. Triga uns minuts. Ús: node banc.js [llavor]
const fs=require('fs');eval(fs.readFileSync(__dirname+'/motor.js','utf8')+`
let a=+process.argv[2]||99;const rnd=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const B=PLANOLS.map((p,i)=>{const M=prepara(p),o=[];const t0=Date.now();let vistos=0;
 while(o.length<9&&Date.now()-t0<170000){const c=genera(M,rnd,8000);if(!c)continue;vistos++;if(c.voltes<(i?3:2)||o.filter(x=>x.L===c.L).length>2)continue;
  const v=c.T.flat().filter(s=>s.t==='veig'||s.t==='dir'||s.t==='compta').length;if(v<(i?4:3))continue;o.push(c)}
 console.log('PLANOL',i+1,o.length,'de',vistos);o.forEach((c,k)=>{console.log('---',i,k,GENT[c.L].nom,'voltes',c.voltes,'pos',c.pos.join());c.T.forEach((ss,q)=>console.log('  ',GENT[q].nom+':',ss.map(s=>frase(M,s,q)).join(' ')))});return o});
// força bruta independent (plànols 1 i 2): exactament una solució
[0,1].forEach(i=>{const M=prepara(PLANOLS[i]);B[i].forEach((c,k)=>{let n=0;for(let L=0;L<M.n;L++){const pos=[];(function r(q){if(q===M.n){if(c.T.every((ss,j)=>ss.every(s=>cert(M,s,j,pos)===(j!==L))))n++;return}
 for(const x of M.lliures)if(!pos.includes(x)&&(M.h[x]===M.crim)===(q===L)){pos[q]=x;if(c.T[q].every(s=>!UN[s.t]||UN[s.t](M,s,x)===(q!==L)))r(q+1);pos.length=q}})(0)}console.log('brut',i,k,n)})});
fs.writeFileSync(__dirname+'/banc.json',JSON.stringify(B.map(o=>o.map(({T,L,pos})=>({T,L,pos})))))`);
