// Protótipo "O seu alcance": um círculo cresce a partir da sua cidade conforme os dias livres.
// A regra é a do ranking do app (maxH: horas de voo que valem a pena para N dias), só que visível.
'use strict';
const $=s=>document.querySelector(s);
const qs=new URLSearchParams(location.search);
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESL=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=[[3,'fim de semana longo'],[4,'ponte'],[5,'ponte longa'],[7,'uma semana'],[9,'semana e pouco'],[14,'duas semanas'],[21,'férias']];
const EMO={p:'🏖️',c:'🏛️',n:'🏞️',v:'🏔️',k:'⛷️',m:'🤿',o:'🧭'};
const maxH=off=>off<=3?2.7:off<=5?4.7:off<=6?6.6:off<=8?9:off<=9?12.5:18; // igual ao app
const kmDe=h=>Math.max(300,(h-.7)*780);
const hDe=km=>Math.round((.7+km/780)*2)/2;
function km(a,b){const r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,k=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(k))}
const bom=(d,m)=>{const t=d[5][m],r=d[6][m];return/[vk]/.test(d[4])&&!/[pc]/.test(d[4])?t<=4&&r<=12:t>=17&&t<=32&&r<=9};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const proj=d3.geoNaturalEarth1().scale(175).translate([480,250]),gp=d3.geoPath(proj);
$('#land').setAttribute('d',LAND);
let O=ORIG.find(o=>o[1]===(qs.get('o')||'BCN'))||ORIG[0],dias=+(qs.get('n')||4),mes=qs.has('m')?+qs.get('m'):(new Date().getMonth()+3)%12;
let vb=[0,0,960,500],R=0,first=true;
const svg=$('#map');
// pontos dos destinos
const P=DEST.map(d=>{const xy=proj([d[3],d[2]]);const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',xy[0]);c.setAttribute('cy',xy[1]);c.setAttribute('class','p');$('#pts').appendChild(c);return{d,c,in:false,km:0}});
function raio(){const r=vb[2]/320;P.forEach(p=>p.c.setAttribute('r',p.c.classList.contains('top')?r*1.9:p.in?r*1.25:r*.8))}
function origem(){const xy=proj([O[3],O[2]]);$('#og').innerHTML=`<circle class="orig" cx="${xy[0]}" cy="${xy[1]}" r="${vb[2]/140}"/><text class="olab" x="${xy[0]+vb[2]/90}" y="${xy[1]-vb[2]/120}" style="font-size:${vb[2]/42}px;stroke-width:${vb[2]/250}px">${esc(O[0])}</text>`}
// câmera: anima o viewBox para caber o círculo, na proporção da tela
function alvo(geo){const [[x0,y0],[x1,y1]]=gp.bounds(geo),pad=.12;let w=(x1-x0)*(1+2*pad),h=(y1-y0)*(1+2*pad);
 const a=svg.clientWidth/svg.clientHeight;if(w/h>a)h=w/a;else w=h*a;
 // o painel cobre a parte de baixo no celular: sobe o círculo um pouco
 const cx=(x0+x1)/2,cy=(y0+y1)/2+h*.06;
 if(w>1400){w=1400;h=w/a}return[cx-w/2,cy-h/2,w,h]}
function camera(to,ms){const de=vb.slice(),t0=performance.now();
 const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;vb=de.map((v,i)=>v+(to[i]-v)*e);svg.setAttribute('viewBox',vb.join(' '));raio();origem();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// o círculo cresce do raio anterior até o novo
function crescer(R1,ms){const R0=R,t0=performance.now();
 const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=1-(1-k)**3,r=R0+(R1-R0)*e;$('#reach').setAttribute('d',gp(d3.geoCircle().center([O[3],O[2]]).radius(r/111.2)()));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);R=R1}
function onda(){const xy=proj([O[3],O[2]]),c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('class','ripple');c.setAttribute('cx',xy[0]);c.setAttribute('cy',xy[1]);$('#rip').appendChild(c);
 const t0=performance.now(),rm=vb[2]*.45;const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1100));c.setAttribute('r',rm*k);c.style.opacity=.7*(1-k);if(k<1)requestAnimationFrame(f);else c.remove()};requestAnimationFrame(f)}

function atualiza(){const h=maxH(dias),R1=kmDe(h),geo=d3.geoCircle().center([O[3],O[2]]).radius(R1/111.2)();
 crescer(R1,first?1400:800);camera(alvo(geo),first?1400:800);onda();setTimeout(onda,350);
 let n1=0,n2=0;const cand=[];
 P.forEach(p=>{p.km=km([O[2],O[3]],[p.d[2],p.d[3]]);const dentro=p.km<=R1&&p.km>120,b=dentro&&bom(p.d,mes);
  if(dentro)n1++;if(b){n2++;cand.push(p)}
  // a onda acende os pontos de dentro para fora
  const atraso=(first?500:150)+Math.min(1,p.km/R1)*700;
  setTimeout(()=>{p.in=dentro;p.c.classList.toggle('in',dentro);p.c.classList.toggle('bom',b);p.c.classList.remove('top');raio()},dentro!==p.in?atraso:0)});
 // melhores: tempo bom, perto e variedade de países e estilos
 const nota=p=>Math.abs(p.km/R1-.6)-(/[pc]/.test(p.d[4])?.08:0);cand.sort((a,b)=>nota(a)-nota(b));
 const vis=new Set(),top=[];for(const p of cand){const k=p.d[1].split(',')[0];if(vis.has(k))continue;vis.add(k);top.push(p);if(top.length===8)break}
 setTimeout(()=>{top.forEach(p=>p.c.classList.add('top'));raio()},first?1500:900);
 conta($('#n1'),n1);conta($('#n2'),n2);$('#n2l').textContent='com tempo bom em '+MESL[mes];
 const nome=dias>=21?'3 semanas':dias>=14?'2 semanas':dias+' dias';
 $('#h').innerHTML=dias>=14?`Com <em>${nome}</em>, o mapa se abre.`:`Com <em>${nome}</em>, você chega até aqui.`;
 $('#cards').innerHTML=top.map((p,i)=>{const d=p.d,t=d[5][mes];return`<div class="card" style="animation-delay:${.08*i}s"><span class="e">${EMO[d[4][0]]||'✈️'}</span><b>${esc(d[0])}</b><small>${esc(d[1])}</small><small>✈️ ${String(hDe(p.km)).replace('.',',')} h · ☀️ ${t}° em ${MESES[mes]}</small><a href="rota.html?o=${O[1]}&d=${encodeURIComponent(d[0])}&n=${dias}&m=${mes}">Montar viagem →</a></div>`}).join('')
  ||`<p class="sub">Nenhum lugar com tempo bom ao alcance em ${MESL[mes]}. Tente outro mês ou mais dias.</p>`;
 if(first){$('#dica').textContent='Cada ponto é um destino. Os azuis cabem nos seus dias; os mais fortes têm tempo bom no mês.';setTimeout(()=>$('#dica').style.opacity=0,5000);first=false}else $('#dica').style.opacity=0}
function conta(el,n){const a=+el.textContent||0,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/700));el.textContent=Math.round(a+(n-a)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

$('#dias').innerHTML=DIAS.map(([n,l])=>`<button class="chip" data-n="${n}" aria-pressed="${n===dias}">${n} dias<small>${l}</small></button>`).join('');
$('#meses').innerHTML=MESES.map((m,i)=>`<button class="chip" data-m="${i}" aria-pressed="${i===mes}">${m}</button>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-n],[data-m]');if(!b)return;
 if(b.dataset.n){dias=+b.dataset.n;document.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 else{mes=+b.dataset.m;document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(navigator.vibrate)navigator.vibrate(8);atualiza()});
// trocar a cidade de partida
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
$('#obtn').onclick=()=>{$('#obox').hidden=!$('#obox').hidden;if(!$('#obox').hidden){$('#oq').value='';$('#oq').focus();lista('')}};
function lista(q){const n=norm(q);const r=(n?ORIG.filter(o=>norm(o[0]).startsWith(n)||norm(o[5]).startsWith(n)):['BCN','LIS','GRU','GIG','LON','PAR','BER','JFK'].map(c=>ORIG.find(o=>o[1]===c)).filter(Boolean)).slice(0,6);
 $('#olist').innerHTML=r.map(o=>`<button data-o="${o[1]}">📍 ${esc(o[0])} <small style="color:var(--mut)">${o[1]}</small></button>`).join('')}
$('#oq').addEventListener('input',e=>lista(e.target.value));
$('#olist').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;O=ORIG.find(o=>o[1]===b.dataset.o);$('#obtn').textContent='saindo de '+O[0];$('#obox').hidden=true;R=0;P.forEach(p=>{p.in=false;p.c.classList.remove('in','bom','top')});origem();atualiza()});
let tm=0;$('#tema').onclick=()=>{tm=(tm+1)%3;document.documentElement.className=['','esc','cla'][tm]};
$('#obtn').textContent='saindo de '+O[0];
requestAnimationFrame(()=>{const xy=proj([O[3],O[2]]);vb=[xy[0]-480,xy[1]-250,960,500];svg.setAttribute('viewBox',vb.join(' '));origem();raio();atualiza()});
