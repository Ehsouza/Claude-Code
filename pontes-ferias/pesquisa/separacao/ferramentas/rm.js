// remove destinos separados e reescreve referências. uso: node rm.js  (lê b*_map.json)
const fs=require('fs'),P=process.env.P||'/home/user/Claude-Code/pontes-ferias/public/index.html';let s=fs.readFileSync(P,'utf8');
const maps=fs.readdirSync(__dirname).filter(f=>new RegExp(process.env.MAPRE||'^b\\d_.*_map\\.json$').test(f)).map(f=>JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8')));
const SPL=maps.flatMap(m=>m.split||[]);const REN={};SPL.forEach(x=>{REN[x.old]=x.primary});
function span(start){// start = índice do { ou [ ; devolve fim exclusivo
 let d=0,i=start,q=null;for(;i<s.length;i++){const c=s[i];if(q){if(c==='\\'){i++;continue}if(c===q)q=null;continue}
  if(c==='"'||c==="'"||c==='`'){q=c;continue}if(c==='{'||c==='[')d++;else if(c==='}'||c===']'){d--;if(!d)return i+1}}throw 'sem fim'}
const PF={D:'const D=',PR:'const PR=',ECLX:'const ECLX=',GUIDE:'const GUIDE=',ALIAS:'const ALIAS=',DIVE:',DIVE=',ILHA:'const ILHA=',OJ:'const OJ=',PROP:'const PROP=',REC27:'const REC27=',ECL:'const ECL='};
function lit(name){const k=s.indexOf(PF[name]);if(k<0||s.indexOf(PF[name],k+1)>=0)throw 'prefixo '+name;const a=s.indexOf('=',k)+1;const b0=s.slice(a).search(/\S/)+a;return [b0,span(b0)]}
function edit(name,fn){const [a,b]=lit(name);const v=(0,eval)('('+s.slice(a,b)+')');const nv=fn(v);s=s.slice(0,a)+nv+s.slice(b)}
const J=x=>JSON.stringify(x);
const D0=(()=>{const [a,b]=lit('D');return (0,eval)('('+s.slice(a,b)+')')})();const names=new Set(D0.map(d=>d[0]));
// checagens
let bad=0;SPL.forEach(x=>{if(!names.has(x.old)){console.log('old não existe',x.old);bad++}x.parts.forEach(p=>{if(!names.has(p)){console.log('parte não existe',p,'de',x.old);bad++}});if(!x.parts.includes(x.primary)){console.log('primary fora',x.old);bad++}if(x.parts.includes(x.old)){console.log('parte = old',x.old);bad++}});
if(bad&&!process.argv.includes('--force'))process.exit(1);
const OLD=new Set(SPL.map(x=>x.old).filter(n=>names.has(n)));
edit('D',v=>'[\n'+v.filter(d=>!OLD.has(d[0])).map(d=>' '+J(d)).join(',\n')+'\n]');
['PR','ECLX','GUIDE'].forEach(n=>edit(n,v=>{OLD.forEach(o=>delete v[o]);return J(v)}));
edit('ALIAS',v=>{SPL.forEach(x=>{if(!OLD.has(x.old))return;const p=x.primary;v[p]=((v[p]||'')+' '+x.old.toLowerCase().replace(/[,]/g,' ')).trim();delete v[x.old]});return J(v)});
edit('DIVE',v=>{OLD.forEach(o=>{if(v[o])console.log('aviso: DIVE do antigo removido',o);delete v[o]});return J(v)});
edit('ILHA',v=>{SPL.forEach(x=>{if(v[x.old]){const c=v[x.old];delete v[x.old];x.parts.forEach(p=>{if(!(p in v))v[p]=c})}});return J(v)});
edit('OJ',v=>{OLD.forEach(o=>delete v[o]);return J(v)});
['PROP','REC27','ECL'].forEach(n=>edit(n,v=>{const f=x=>typeof x==='string'&&REN[x]?REN[x]:Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,y])=>[k,f(y)])):x;return J(f(v))}));
// RENAME (somando ao que já existir)
const RA=s.indexOf('var RENAME={');const RB=span(RA+11);const R0=(0,eval)('('+s.slice(RA+11,RB)+')');Object.assign(R0,REN);
for(const k in R0){let t=R0[k],g=0;while(R0[t]&&g++<9)t=R0[t];R0[k]=t}
s=s.slice(0,RA+11)+J(R0)+s.slice(RB);
// sobrou algum nome antigo citado?
OLD.forEach(o=>{const c=s.split(J(o)).length-1+s.split("'"+o.replace(/'/g,"\\'")+"'").length-1;if(c>1)console.log('ainda citado',c,o)});
fs.writeFileSync(P,s);console.log('removidos',OLD.size,'renomes',Object.keys(R0).length);
