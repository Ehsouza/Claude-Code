// Protótipo do primeiro acesso (redesign). Dados e cálculo das pontes, comuns às duas direções.
'use strict';
const CIDADES=[
 ['Barcelona','ES-CT',41.39,2.17],['Madri','ES-MD',40.42,-3.70],['Valência','ES-VC',39.47,-0.38],['Sevilha','ES-AN',37.39,-5.98],
 ['São Paulo','BR-SP',-23.55,-46.63],['Rio de Janeiro','BR-RJ',-22.91,-43.17],['Belo Horizonte','BR-MG',-19.92,-43.94],['Brasília','BR-DF',-15.79,-47.88],
 ['Porto Alegre','BR-RS',-30.03,-51.23],['Curitiba','BR-PR',-25.43,-49.27],['Salvador','BR-BA',-12.97,-38.50],['Recife','BR-PE',-8.05,-34.88],
 ['Lisboa','PT-11',38.72,-9.14],['Porto','PT-13',41.15,-8.61],['Paris','FR',48.86,2.35],['Londres','GB-ENG',51.51,-0.13],
 ['Berlim','DE-BE',52.52,13.40],['Munique','DE-BY',48.14,11.58],['Roma','IT',41.90,12.50],['Milão','IT',45.46,9.19],
 ['Amsterdã','NL',52.37,4.90],['Dublin','IE',53.35,-6.26],['Zurique','CH',47.38,8.54],['Viena','AT-9',48.21,16.37],
 ['Buenos Aires','AR',-34.60,-58.38],['Santiago','CL',-33.45,-70.67],['Montevidéu','UY',-34.90,-56.16],['Bogotá','CO',4.71,-74.07],
 ['Cidade do México','MX',19.43,-99.13],['Nova York','US',40.71,-74.01],['Miami','US',25.76,-80.19]
];
// destino, país, lat, lon, emoji, meses bons (1-12), estilo
const DESTINOS=[
 ['Lisboa','Portugal',38.72,-9.14,'🚋',[3,4,5,6,9,10],'cidade'],['Sevilha','Espanha',37.39,-5.98,'💃',[3,4,5,10,11],'cidade'],
 ['Roma','Itália',41.90,12.50,'🏛️',[3,4,5,9,10,11],'cidade'],['Paris','França',48.86,2.35,'🥐',[4,5,6,9,10,12],'cidade'],
 ['Viena','Áustria',48.21,16.37,'🎻',[5,6,9,12],'cidade'],['Praga','Tchéquia',50.08,14.44,'🍺',[5,6,9,12],'cidade'],
 ['Marrakech','Marrocos',31.63,-7.99,'🕌',[1,2,3,4,10,11,12],'cultura'],['Tenerife','Espanha',28.29,-16.63,'🌋',[1,2,3,4,10,11,12],'natureza'],
 ['Mallorca','Espanha',39.57,2.65,'🏖️',[5,6,7,8,9],'praia'],['Algarve','Portugal',37.02,-7.93,'🏖️',[5,6,7,8,9,10],'praia'],
 ['Creta','Grécia',35.24,24.81,'🏛️',[5,6,7,8,9,10],'praia'],['Dolomitas','Itália',46.41,11.84,'⛷️',[1,2,3,7,8],'montanha'],
 ['Chamonix','França',45.92,6.87,'🏔️',[1,2,3,7,8],'montanha'],['Edimburgo','Escócia',55.95,-3.19,'🏰',[5,6,7,8],'cidade'],
 ['Istambul','Turquia',41.01,28.98,'🕌',[4,5,9,10,11],'cultura'],['Copenhague','Dinamarca',55.68,12.57,'🚲',[5,6,7,8],'cidade'],
 ['Rio de Janeiro','Brasil',-22.91,-43.17,'🏖️',[4,5,6,7,8,9],'praia'],['Florianópolis','Brasil',-27.60,-48.55,'🏄',[1,2,3,11,12],'praia'],
 ['Paraty','Brasil',-23.22,-44.71,'⛵',[4,5,6,7,8,9],'natureza'],['Chapada Diamantina','Brasil',-12.56,-41.39,'🥾',[4,5,6,7,8,9],'natureza'],
 ['Jericoacoara','Brasil',-2.79,-40.51,'🪁',[7,8,9,10,11],'praia'],['Gramado','Brasil',-29.38,-50.88,'🍫',[5,6,7,8],'serra'],
 ['Buenos Aires','Argentina',-34.60,-58.38,'🥩',[3,4,5,9,10,11],'cidade'],['Bariloche','Argentina',-41.13,-71.31,'⛷️',[6,7,8,12,1],'montanha'],
 ['Cartagena','Colômbia',10.39,-75.48,'🌴',[1,2,3,12],'praia'],['Cancún','México',21.16,-86.85,'🏝️',[1,2,3,4,12],'praia'],
 ['Nova York','EUA',40.71,-74.01,'🗽',[4,5,9,10,12],'cidade'],['Atacama','Chile',-22.91,-68.20,'🌌',[3,4,5,9,10,11],'natureza']
];
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESESL=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const SEM=['dom','seg','ter','qua','qui','sex','sáb'];
const SEML=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const d0=s=>new Date(s+'T12:00:00');
const iso=d=>d.toISOString().slice(0,10);
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fim=d=>d.getDay()===0||d.getDay()===6;
function horas(a,b){const R=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r;
 const k=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;
 const km=2*R*Math.asin(Math.sqrt(k));return km<250?null:Math.round((km/780+0.7)*2)/2}
async function feriados(cod,ano){
 const r=await fetch('../feriados/'+cod+'.json');const j=await r.json();
 return (j[String(ano)]||[]).filter(f=>f[3]!=='fac').map(f=>({d:f[0],n:f[2]||f[1]}))}
// Para cada feriado em dia útil, a melhor janela com até 2 dias de férias.
function pontes(fer,ano){
 const off=new Set(fer.map(f=>f.d)),nome={};fer.forEach(f=>nome[f.d]=f.n);
 const livre=d=>fim(d)||off.has(iso(d));const out=[],visto=new Set();
 for(const f of fer){const h=d0(f.d);if(h.getFullYear()!==ano||fim(h)||visto.has(f.d))continue;
  let best=null;
  for(let a=-5;a<=0;a++)for(let b=0;b<=5;b++){
   const A=add(h,a),B=add(h,b);if(livre(add(A,-1))||livre(add(B,1)))continue;
   let dias=[],vac=0;for(let x=new Date(A);x<=B;x=add(x,1)){const t=fim(x)?'fds':off.has(iso(x))?'fer':'ferias';if(t==='ferias')vac++;dias.push({d:iso(x),t,n:nome[iso(x)]||''})}
   if(vac>2||dias.length<3)continue;
   const sc=dias.length-vac*1.6;if(!best||sc>best.sc)best={sc,dias,vac,livres:dias.length,ini:iso(A),fim:iso(B),f:f.n,fd:f.d}}
  if(best){best.dias.forEach(x=>{if(x.t==='fer')visto.add(x.d)});out.push(best)}}
 out.sort((x,y)=>x.ini<y.ini?-1:1);return out}
// A ponte que melhor mostra o truque: a que mais rende com 1 dia de férias (senão, a que mais rende).
function melhor(ps){const um=ps.filter(p=>p.vac===1).sort((a,b)=>b.livres-a.livres);
 return um[0]||ps.slice().sort((a,b)=>(b.livres/(b.vac+.6))-(a.livres/(a.vac+.6))||b.livres-a.livres)[0]}
function destinosPara(p,cid){const m=d0(p.ini).getMonth()+1;
 return DESTINOS.filter(d=>d[5].includes(m)&&d[0]!==cid[0]).map(d=>({n:d[0],p:d[1],e:d[4],s:d[6],h:horas([cid[2],cid[3]],[d[2],d[3]])}))
  .filter(d=>d.h!==null).sort((a,b)=>a.h-b.h).slice(0,3)}
function dataCurta(s){const d=d0(s);return d.getDate()+' '+MESES[d.getMonth()]}
function preco(h){return Math.round((60+h*55)/10)*10}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
