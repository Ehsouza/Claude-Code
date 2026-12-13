// Protótipo "Desbravar e montar" em carrossel: o alcance acende as ideias, o carrossel passa por elas
// e o mapa voa até cada uma desenhando o arco do voo. "Montar viagem" abre a rota ali mesmo.
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],NS='http://www.w3.org/2000/svg';
const qs=new URLSearchParams(location.search);
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESL=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIAS=[3,4,5,7,9,14,21];
const EMO={p:'🏖️',c:'🏛️',n:'🏞️',v:'🏔️',k:'⛷️',m:'🤿',o:'🧭'};
const FUNDO={p:'var(--kedu)',c:'var(--kdois)',n:'light-dark(#bfe3c4,#2f5a36)',v:'light-dark(#dfe6f2,#34405a)',k:'light-dark(#dfe6f2,#34405a)',m:'var(--kedu)',o:'light-dark(#f6d2c2,#6a3a28)'};
const COR=['var(--acc)','var(--acc2)','var(--kdois)','var(--kedu)'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hrs=x=>String(x).replace('.',',');
const maxH=off=>off<=3?2.7:off<=5?4.7:off<=6?6.6:off<=8?9:off<=9?12.5:18; // igual ao app
const kmDe=h=>Math.max(300,(h-.7)*780);
function km(a,b){const r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,k=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(k))}
const bom=(d,m)=>{const t=d[5][m],r=d[6][m];return/[vk]/.test(d[4])&&!/[pc]/.test(d[4])?t<=4&&r<=12:t>=17&&t<=32&&r<=9};
const pais=x=>(x.pais||'').split(',')[0].trim();
function hop(a,b){const k=km([a.lat,a.lon],[b.lat,b.lon]);if(k>700)return{m:'voo',ic:'✈️',h:Math.round((2.5+k/750)*2)/2,km:k};
 const rd=k*1.25,tr=TREM.has(pais(a))&&TREM.has(pais(b))&&k>60;return{m:tr?'trem':'carro',ic:tr?'🚆':'🚗',h:Math.max(.5,Math.round((tr?.6+rd/105:.3+rd/75)*2)/2),km:k}}
const P=d=>({nome:d[0],pais:d[1],lat:d[2],lon:d[3],d});
const espera=ms=>new Promise(r=>setTimeout(r,ms));

const proj=d3.geoNaturalEarth1().scale(175).translate([480,250]),gp=d3.geoPath(proj);
$('#land').setAttribute('d',LAND);
const svg=$('#map'),xy=p=>proj([p.lon,p.lat]);
const O0=ORIG.find(o=>o[1]===(qs.get('o')||'BCN'))||ORIG[0],O={nome:O0[0],lat:O0[2],lon:O0[3]};
O.pais=DEST.reduce((a,b)=>km([O.lat,O.lon],[b[2],b[3]])<km([O.lat,O.lon],[a[2],a[3]])?b:a)[1];
let dias=+(qs.get('n')||4),mes=qs.has('m')?+qs.get('m'):(new Date().getMonth()+3)%12,vb=[0,0,960,500],R=0,ideias=[],ativo=-1,run=0,paradas=[],alt={};

// ---- câmera: enquadra pontos na faixa visível (o topo e o carrossel/painel cobrem parte da tela)
function enquadra(pts,ms,o={}){const ps=pts.map(p=>Array.isArray(p)?p:xy(p)),xs=ps.map(p=>p[0]),ys=ps.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),mn=o.min||14;
 const vis=document.getElementById('app').classList.contains('monta')?[.1,.42]:[.24,.7],fr=vis[1]-vis[0];
 let w=Math.max(mn,(x1-x0)*1.5),h=Math.max(mn*.6,(y1-y0)*1.35)/fr;const a=svg.clientWidth/svg.clientHeight;if(w/h>a)h=w/a;else w=h*a;
 if(w>1500){w=1500;h=w/a}
 const to=[(x0+x1)/2-w/2,(y0+y1)/2-h*((vis[0]+vis[1])/2),w,h],de=vb.slice(),t0=performance.now();
 return new Promise(res=>{const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;vb=de.map((v,i)=>v+(to[i]-v)*e);svg.setAttribute('viewBox',vb.join(' '));escala();if(k<1)requestAnimationFrame(f);else res()};requestAnimationFrame(f)})}
function escala(){const u=vb[2]/100;
 $$('.p').forEach(c=>c.setAttribute('r',u*(c.classList.contains('ativo')?1.6:c.classList.contains('ideia')?1.1:.55)));
 $$('.orig').forEach(c=>c.setAttribute('r',u*1.1));$$('.pin').forEach(c=>c.setAttribute('r',u*1.4));
 $$('.lab').forEach(t=>{t.style.fontSize=u*3.6+'px';t.style.strokeWidth=u*.8+'px';t.setAttribute('x',+t.dataset.x+u*2.2);t.setAttribute('y',+t.dataset.y-u*1.6)});
 $('#veh').style.fontSize=u*5.5+'px';$$('.arco').forEach(p=>{p.style.strokeWidth=u*.7;if(p.dataset.ok&&p.dataset.voo)p.style.strokeDasharray=`${u*1.4} ${u*1.6}`})}
function rotulo(p,txt,sub,cls){const[x,y]=xy(p),t=document.createElementNS(NS,'text');t.setAttribute('class','lab '+(cls||''));t.dataset.x=x;t.dataset.y=y;t.innerHTML=esc(txt)+(sub?` <tspan>${esc(sub)}</tspan>`:'');$('#labs').appendChild(t);escala()}
function bola(p,cls){const[x,y]=xy(p),c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('class',cls);$('#pins').appendChild(c);escala()}
function curva(a,b,voo){const[x1,y1]=xy(a),[x2,y2]=xy(b),dx=x2-x1,dy=y2-y1,c=voo?.26:.08;return`M${x1},${y1} Q${(x1+x2)/2-dy*c},${(y1+y2)/2+dx*c} ${x2},${y2}`}
function anda(path,ic,ms,id){return new Promise(r=>{const L=path.getTotalLength(),v=$('#veh');v.textContent=ic;path.style.strokeDasharray=L;path.style.strokeDashoffset=L;const t0=performance.now();
 const f=t=>{if(id!==run){r();return}const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2,p=path.getPointAtLength(L*e);path.style.strokeDashoffset=L*(1-e);v.setAttribute('x',p.x);v.setAttribute('y',p.y);
  if(k<1)requestAnimationFrame(f);else{v.textContent='';path.style.strokeDasharray='';path.style.strokeDashoffset=0;path.dataset.ok=1;escala();r()}};requestAnimationFrame(f)})}
function limpa(){$('#segs').innerHTML='';$('#pins').innerHTML='';$('#labs').innerHTML='';$('#veh').textContent='';bola(O,'orig');rotulo(O,O.nome)}
function conta(el,n){const a=+String(el.textContent).replace(/\./g,'').replace(',','.')||0,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/600)),v=a+(n-a)*(1-(1-k)**3);el.textContent=n%1?hrs(Math.round(v*2)/2):Math.round(v).toLocaleString('pt-BR');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

// ---- pontos dos destinos e o alcance
const PT=DEST.map(d=>{const[x,y]=proj([d[3],d[2]]),c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('class','p');$('#pts').appendChild(c);return{d,c,km:km([O.lat,O.lon],[d[2],d[3]])}});
function crescer(R1,ms){const R0=R,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),r=R0+(R1-R0)*(1-(1-k)**3);$('#reach').setAttribute('d',gp(d3.geoCircle().center([O.lon,O.lat]).radius(r/111.2)()));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);R=R1}
async function alcance(primeira){const id=++run,R1=kmDe(maxH(dias));svg.classList.remove('foco');limpa();
 const geo=d3.geoCircle().center([O.lon,O.lat]).radius(R1/111.2)(),[[x0,y0],[x1,y1]]=gp.bounds(geo);
 crescer(R1,primeira?1300:800);enquadra([[x0,y0],[x1,y1]],primeira?1300:800,{min:40});
 const cand=[];PT.forEach(p=>{const dentro=p.km<=R1&&p.km>120,b=dentro&&bom(p.d,mes);if(b)cand.push(p);
  setTimeout(()=>{p.c.classList.toggle('in',dentro);p.c.classList.toggle('bom',b);p.c.classList.remove('ideia','ativo')},(primeira?400:120)+Math.min(1,p.km/R1)*700)});
 const nota=p=>Math.abs(p.km/R1-.6)-(/[pc]/.test(p.d[4])?.08:0);cand.sort((a,b)=>nota(a)-nota(b));
 const vis=new Set();ideias=[];for(const p of cand){const k=p.d[1].split(',')[0];if(vis.has(k))continue;vis.add(k);ideias.push(p);if(ideias.length===10)break}
 $('#resumo').innerHTML=`Com <b>${dias} dias</b> em ${MESL[mes]}: <b>${cand.length}</b> lugares com tempo bom ao alcance`;
 carrossel();await espera(primeira?1500:950);if(id!==run)return;
 ideias.forEach(p=>p.c.classList.add('ideia'));escala();ativo=-1;$('#trilho').scrollLeft=0;ativa(0)}

// ---- carrossel
function carrossel(){$('#trilho').innerHTML=ideias.map((p,i)=>{const d=p.d,h=Math.round((2.5+p.km/750)*2)/2,t=d[5][mes],tg=d[4][0];
 return`<article class="cd" data-i="${i}"><div class="ph" style="background:${FUNDO[tg]||'var(--pan)'}">${EMO[tg]||'✈️'}</div><div class="bd"><span class="n">${i+1} de ${ideias.length}</span><b>${esc(d[0])}</b><small>${esc(d[1])}</small><small>✈️ ${hrs(h)} h · ☀️ ${t}° em ${MESES[mes]}</small><button class="mt" data-monta="${i}">Montar viagem →</button></div></article>`}).join('')
  ||`<article class="cd on"><div class="bd"><b>Nada com tempo bom ao alcance</b><small>Tente outro mês ou mais dias.</small></div></article>`;
 $('#pontos').innerHTML=ideias.map(()=>'<i></i>').join('')}
let st=null;$('#trilho').addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const tr=$('#trilho'),c=tr.scrollLeft+tr.clientWidth/2;let best=0,bd=1e9;
 $$('.cd').forEach((e,i)=>{const m=e.offsetLeft+e.offsetWidth/2,dd=Math.abs(m-c);if(dd<bd){bd=dd;best=i}});ativa(best)},90)},{passive:true});
async function ativa(i){if(i===ativo||!ideias[i])return;ativo=i;const id=++run,p=ideias[i],dst=P(p.d);
 $$('.cd').forEach((e,k)=>e.classList.toggle('on',k===i));$$('#pontos i').forEach((e,k)=>e.classList.toggle('on',k===i));
 ideias.forEach((q,k)=>q.c.classList.toggle('ativo',k===i));svg.classList.add('foco');if(navigator.vibrate)navigator.vibrate(6);
 limpa();await enquadra([O,dst],700,{min:20});if(id!==run)return;
 const hp=hop(O,dst),pa=document.createElementNS(NS,'path');pa.setAttribute('d',curva(O,dst,hp.m==='voo'));pa.setAttribute('class','arco');if(hp.m==='voo')pa.dataset.voo=1;$('#segs').appendChild(pa);escala();
 await anda(pa,hp.ic,900,id);if(id!==run)return;bola(dst,'pin');rotulo(dst,dst.nome,`${hp.ic} ${hrs(hp.h)} h`)}
$('#trilho').addEventListener('click',e=>{const m=e.target.closest('[data-monta]');if(m){monta(+m.dataset.monta);return}const c=e.target.closest('.cd');if(c){const i=+c.dataset.i;c.scrollIntoView({inline:'center',behavior:'smooth',block:'nearest'});ativa(i)}});

// ---- montar: a rota com paradas, ali mesmo
const alvoN=n=>n>=14?4:n>=9?3:n>=5?2:1;
function vizinhas(i){const a=paradas[i-1]||paradas[0],us=new Set(paradas.map(p=>p.nome));
 return DEST.filter(d=>!us.has(d[0])||d[0]===(paradas[i]||{}).nome).map(d=>({d,k:km([a.lat,a.lon],[d[2],d[3]])})).filter(x=>x.k>=60&&x.k<=450&&paradas.every((p,j)=>j===i||km([p.lat,p.lon],[x.d[2],x.d[3]])>60))
  .sort((x,y)=>(bom(y.d,mes)-bom(x.d,mes))||(x.k-y.k)).slice(0,6).map(x=>P(x.d))}
function noites(){const tot=dias-1,k=paradas.length,b=Math.floor(tot/k);return paradas.map((p,i)=>b+(i<tot-b*k?1:0))}
function monta(i){paradas=[P(ideias[i].d)];alt={};while(paradas.length<alvoN(dias)){const v=vizinhas(paradas.length);if(!v.length)break;paradas.push(v[0])}
 document.getElementById('app').classList.add('monta');svg.classList.remove('foco');$$('.p').forEach(c=>c.style.opacity=.12);desenha(false)}
async function desenha(rapido){const id=++run,nt=noites(),seq=[O,...paradas,O];limpa();$('#trechos').innerHTML='';$('#vd').innerHTML='';svg.classList.remove('ov');
 ['#nh','#nk','#nn'].forEach(q=>$(q).textContent='0');
 $('#k').textContent=`🧳 Montar · ${dias} dias em ${MESL[mes]} · saindo de ${O.nome}`;
 $('#h').textContent=paradas.map(p=>p.nome).join(', ').replace(/, ([^,]*)$/,' e $1');
 let H=0,K=0,NN=0;await enquadra([O,...paradas],rapido?300:700,{min:20});
 for(let i=0;i<seq.length-1;i++){if(id!==run)return;const a=seq[i],b=seq[i+1],hp=hop(a,b),volta=i===seq.length-2;
  await enquadra([a,b],rapido?250:600,{min:12});if(id!==run)return;
  const pa=document.createElementNS(NS,'path');pa.setAttribute('d',curva(a,b,hp.m==='voo'));pa.setAttribute('class','arco');if(hp.m==='voo')pa.dataset.voo=1;$('#segs').appendChild(pa);escala();
  $('#trechos').insertAdjacentHTML('beforeend',`<div class="tr"><span class="i">${hp.ic}</span>${esc(a.nome)} → ${esc(b.nome)}<small>${hp.m} · ${hrs(hp.h)} h</small></div>`);
  await anda(pa,hp.ic,rapido?350:Math.min(1700,700+hp.km/3),id);if(id!==run)return;
  H+=hp.h;K+=hp.km;conta($('#nh'),H);conta($('#nk'),Math.round(K));
  if(!volta){NN+=nt[i];conta($('#nn'),NN);bola(b,'pin');rotulo(b,b.nome,nt[i]+(nt[i]===1?' noite':' noites'));if(navigator.vibrate)navigator.vibrate(8);
   $('#trechos').insertAdjacentHTML('beforeend',`<div class="tr st"><span class="i" style="color:${COR[i%4]}">●</span>${esc(b.nome)} · ${nt[i]} ${nt[i]===1?'noite':'noites'}<small>☀️ ${b.d[5][mes]}°</small><button data-troca="${i}">trocar</button></div>`)}}
 svg.classList.add('ov');enquadra([O,...paradas],900,{min:20});
 let dh='',dia=1;paradas.forEach((p,i)=>{for(let k=0;k<nt[i];k++)dh+=`<i style="background:${COR[i%4]};animation-delay:${dia*.05}s">${dia++}</i>`});$('#vd').innerHTML=dh+`<i style="background:var(--bd);color:var(--ink);animation-delay:${dia*.05}s">${dia}</i>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-troca],#mais,#volta');if(!t)return;
 if(t.id==='volta'){document.getElementById('app').classList.remove('monta');$$('.p').forEach(c=>c.style.opacity='');const i=ativo;ativo=-1;ativa(i);return}
 if(t.id==='mais'){const v=vizinhas(paradas.length);if(v.length){paradas.push(v[0]);desenha(true)}return}
 const i=+t.dataset.troca;if(i===0)return;const v=vizinhas(i).filter(p=>p.nome!==paradas[i].nome);if(v.length){alt[i]=((alt[i]||0)+1)%v.length;paradas[i]=v[alt[i]];desenha(true)}});

// ---- filtros
$('#dias').innerHTML=DIAS.map(n=>`<button class="chip" data-n="${n}" aria-pressed="${n===dias}">${n} dias</button>`).join('');
$('#meses').innerHTML=MESES.map((m,i)=>`<button class="chip" data-m="${i}" aria-pressed="${i===mes}">${m}</button>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-n],[data-m]');if(!b)return;
 if(b.dataset.n){dias=+b.dataset.n;$$('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b))}else{mes=+b.dataset.m;$$('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 alcance(false)});
let tm=0;$('#tema').onclick=()=>{tm=(tm+1)%3;document.documentElement.className=['','esc','cla'][tm]};
requestAnimationFrame(()=>{const p=xy(O);vb=[p[0]-480,p[1]-250,960,500];svg.setAttribute('viewBox',vb.join(' '));const c=$('[data-m][aria-pressed=true]');if(c)c.scrollIntoView({inline:'center',block:'nearest'});alcance(true)});
