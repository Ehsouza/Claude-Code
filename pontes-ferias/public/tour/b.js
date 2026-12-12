// Direção B · "Calendário vivo": o ano em pontos (um por dia) fica na tela o tour inteiro
// e ganha cor e zoom a cada passo: feriados, a ponte, o ano todo, o destino.
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ANO=2027,N=6,NS='http://www.w3.org/2000/svg',FULL=[0,0,330,128];
let at=0,cid=null,ps=[],sel=null,timers=[],vb=FULL.slice(),plano=null;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const limpa=()=>{timers.forEach(clearTimeout);timers=[]};
const svg=$('#ano');
const X=d=>20+(d.getDate()-1)*10+5,Y=d=>d.getMonth()*10+9;
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};

// desenha o ano uma vez
const gBar=el('g',{}),gDot=el('g',{}),gTxt=el('g',{}),DOT={};
MESES.forEach((m,i)=>{const t=el('text',{x:2,y:i*10+10.4,class:'mlab'},gTxt);t.textContent=m});
for(let d=new Date(ANO,0,1,12);d.getFullYear()===ANO;d=add(d,1)){const k=iso(d),x=X(d),y=Y(d);
 const c=el('circle',{cx:x,cy:y,r:3.3,class:'d'+(fim(d)?' fds':''),'data-k':k},gDot);
 const n=el('text',{x,y:y+.15,class:'num'},gTxt);n.textContent=d.getDate();
 const l=el('text',{x,y:y-5,class:'zl'},gTxt);l.textContent=SEM[d.getDay()].slice(0,3);DOT[k]={c,n,l,wave:(d.getMonth()+d.getDate())}}
const gPin=el('g',{class:'pin'});

// zoom: anima o viewBox
function zoom(alvo,ms=900){const de=vb.slice(),t0=performance.now();
 const f=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-(-2*k+2)**2/2;vb=de.map((v,i)=>v+(alvo[i]-v)*e);svg.setAttribute('viewBox',vb.join(' '));if(k<1)requestAnimationFrame(f)};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){vb=alvo;svg.setAttribute('viewBox',alvo.join(' '));return}requestAnimationFrame(f)}
function alvoPonte(p,margem){const a=add(d0(p.ini),-margem),b=add(d0(p.fim),margem);
 if(a.getMonth()!==b.getMonth()){const y0=Math.min(Y(a),Y(b))-9;return[10,y0,320,30]}
 const x0=X(a)-6,w=X(b)-X(a)+12;return[x0,Y(a)-11,w,20]}
function zoomEm(p,margem){svg.classList.add('zoom');
 const dias=[];for(let d=add(d0(p.ini),-margem);d<=add(d0(p.fim),margem);d=add(d,1))dias.push(iso(d));
 $$('.num.on,.zl.on,.foco').forEach(t=>t.classList.remove('on','foco'));dias.forEach(k=>{if(DOT[k]){DOT[k].n.classList.add('on');DOT[k].l.classList.add('on');DOT[k].c.classList.add('foco')}});$$(`.bar[data-k="${ps.indexOf(p)}"]`).forEach(r=>r.classList.add('foco'));
 zoom(alvoPonte(p,margem))}
function zoomFora(){svg.classList.remove('zoom');$$('.foco').forEach(t=>t.classList.remove('foco'));zoom(FULL)}

// barras das pontes (uma por mês que a ponte toca)
function barras(){gBar.innerHTML='';ps.forEach((p,k)=>{const seg={};p.dias.forEach(d=>{const x=d0(d.d),m=x.getMonth();(seg[m]=seg[m]||[]).push(x)});
 Object.values(seg).forEach(ds=>{const a=ds[0],b=ds[ds.length-1];const r=el('rect',{x:X(a)-4.8,y:Y(a)-4.8,height:9.6,width:9.6,rx:4.8,class:'bar','data-k':k,'data-w':X(b)-X(a)+9.6},gBar)})})}
function mostraBarra(k,cls){$$(`.bar[data-k="${k}"]`).forEach(r=>{r.classList.add('vis');if(cls)r.classList.add(cls);r.setAttribute('width',r.dataset.w)})}
function cor(p){p.dias.forEach(d=>{const o=DOT[d.d];if(!o)return;if(d.t==='fer')o.c.classList.add('fer');if(d.t==='ferias')o.c.classList.add('vac')})}

// navegação
$('#dots').innerHTML='<i></i>'.repeat(N);
function ir(p){if(p===2&&!cid)p=1;if(p<0||p>=N)return;limpa();at=p;
 $$('#dots i').forEach((d,k)=>d.classList.toggle('on',k===p));svg.classList.toggle('dim',p===1);
 ({0:p0,1:p1,2:p2,3:p3,4:p4,5:p5})[p]();
 requestAnimationFrame(()=>document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor)}
const painel=h=>{$('#painel').innerHTML=`<div class="troca">${h}</div>`};
const pe=(txt,prox,cls='')=>`<div class="pe">${at>0?'<button class="volta" data-ir="'+(at-1)+'" aria-label="Voltar">‹</button>':''}<button class="cta ${cls}" data-ir="${prox}">${txt}</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(b)ir(+b.dataset.ir)});
$('#pula').onclick=()=>location.href='../';
let tm=0;$('#tema').onclick=()=>{tm=(tm+1)%3;document.documentElement.className=['','esc','cla'][tm]};

// 0 · abertura: o ano aparece em onda
function p0(){zoomFora();
 Object.values(DOT).forEach(o=>later(()=>o.c.classList.add('vis'),o.wave*28));$$('.mlab').forEach((t,i)=>later(()=>t.classList.add('vis'),i*60));
 painel(`<h1>Mais folga com<br>menos férias.</h1><p class="sub">Cada ponto é um dia de ${ANO}. O Bora? acha as <b>pontes</b> do seu ano: feriado + fim de semana + poucos dias de férias.</p>${pe('Começar',1)}`)}

// 1 · cidade
function p1(){zoomFora();painel(`<span class="kick">1 pergunta só</span><h2>Onde você mora?</h2><p class="sub">Os feriados e a cidade de partida das viagens vêm daí.</p>
 <input class="busca" id="busca" placeholder="Buscar cidade" autocomplete="off" aria-label="Cidade"><div class="lista" id="lista"></div>`);
 lista('');$('#busca').addEventListener('input',e=>lista(e.target.value));
 $('#busca').addEventListener('keydown',e=>{if(e.key==='Enter'){const b=$('#lista .cid');if(b)b.click()}})}
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function lista(q){const n=norm(q),r=CIDADES.filter(c=>norm(c[0]).includes(n));
 $('#lista').innerHTML=r.length?r.map(c=>`<button class="cid" data-c="${esc(c[0])}">📍 ${esc(c[0])}<small>${esc(c[1].split('-')[0])}</small></button>`).join('')
  :`<p class="sub" style="padding:8px">Ainda não temos os feriados de “${esc(q)}”. Tente a capital do seu estado ou país.</p>`}
document.addEventListener('click',async e=>{const b=e.target.closest('.cid');if(!b)return;cid=CIDADES.find(c=>c[0]===b.dataset.c);
 $$('.d.fer,.d.vac').forEach(c=>c.classList.remove('fer','vac'));
 const fer=await feriados(cid[1],ANO);ps=pontes(fer,ANO);sel=melhor(ps);barras();
 window._fer=fer;ir(2)});

// 2 · o truque: feriados acendem, zoom na melhor ponte
function p2(){const p=melhor(ps),x=d0(p.fd);
 painel(`<span class="kick">O truque da ponte</span><h2>${esc(p.f)} cai numa ${SEML[x.getDay()]}.</h2>
  <div class="leg"><span><i style="background:var(--acc2)"></i>feriado</span><span><i style="background:var(--fds)"></i>fim de semana</span><span><i style="background:var(--acc)"></i>dia de férias</span></div>
  <div class="big" id="big" style="opacity:0;transition:opacity .5s"><big id="bn">0</big><span>dias livres com ${p.vac===1?'1 dia':p.vac+' dias'} de férias</span></div>${pe('Ver o ano todo',3)}`);
 zoomFora();
 _fer.forEach((f,i)=>{const o=DOT[f.d];if(o)later(()=>o.c.classList.add('fer'),200+i*90)});
 later(()=>zoomEm(p,2),400+_fer.length*90);
 const t=1500+_fer.length*90;
 later(()=>p.dias.forEach(d=>{if(d.t==='ferias')DOT[d.d].c.classList.add('vac')}),t);
 later(()=>mostraBarra(ps.indexOf(p),'sel'),t+500);
 later(()=>{$('#big').style.opacity=1;conta($('#bn'),p.livres,700)},t+900)}
function conta(e,n,ms){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);e.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

// 3 · o ano todo
function p3(){zoomFora();
 painel(`<span class="kick">${esc(cid[0])} · ${ANO}</span><h2>${ps.length} pontes no seu ano.</h2>
  <div class="nums"><div><b id="na">0</b><small>pontes</small></div><div><b id="nb">0</b><small>dias livres</small></div><div><b id="nc">0</b><small>de férias</small></div></div>
  <div class="chips" id="chips">${ps.map((p,k)=>`<button class="chip${p===sel?' sel':''}" data-k="${k}">${p.vac?'🗓️':'🎉'} ${dataCurta(p.ini)}–${dataCurta(p.fim)}<small>${p.livres} livres · ${p.vac?p.vac+' de férias':'sem férias'}</small></button>`).join('')}</div>
  ${pe('Para onde ir?',4)}`);
 ps.forEach((p,k)=>later(()=>{cor(p);mostraBarra(k,p===sel?'sel':'')},300+k*170));
 later(()=>{conta($('#na'),ps.length,600);conta($('#nb'),ps.reduce((s,p)=>s+p.livres,0),900);conta($('#nc'),ps.reduce((s,p)=>s+p.vac,0),900)},300);
 const c=$('#chips .sel');if(c)c.scrollIntoView({inline:'center',block:'nearest'})}
document.addEventListener('click',e=>{const b=e.target.closest('#chips .chip');if(!b)return;sel=ps[+b.dataset.k];
 $$('#chips .chip').forEach(c=>c.classList.toggle('sel',c===b));$$('.bar').forEach(r=>r.classList.toggle('sel',+r.dataset.k===+b.dataset.k));if(navigator.vibrate)navigator.vibrate(8)});

// 4 · para onde: zoom na ponte escolhida, destinos embaixo
function p4(){const p=sel,m=d0(p.ini).getMonth();zoomEm(p,4);const ds=destinosPara(p,cid);
 painel(`<span class="kick">Ponte de ${dataCurta(p.ini)} a ${dataCurta(p.fim)} · ${p.livres} dias</span><h2>Para onde em ${MESESL[m]}?</h2>
  <div class="dest">${ds.map(d=>`<div class="dl"><span class="e">${d.e}</span><div><b>${esc(d.n)}</b><small>✈️ ${String(d.h).replace('.',',')} h · ~${preco(d.h)} € · ${d.s}</small></div><button class="pp" data-n="${esc(d.n)}" data-e="${d.e}">Pôr no plano</button></div>`).join('')}</div>
  <p class="sub" style="font-size:14px">No app são cerca de 1.000 destinos, com clima, fotos e roteiro.</p>${pe('Continuar',5)}`)}
document.addEventListener('click',e=>{const b=e.target.closest('.pp');if(!b)return;
 $$('.pp.ok').forEach(o=>{if(o!==b){o.classList.remove('ok');o.textContent='Pôr no plano'}});
 const ok=b.classList.toggle('ok');b.textContent=ok?'✓ No plano':'Pôr no plano';plano=ok?{n:b.dataset.n,e:b.dataset.e}:null;pino();
 if(ok){if(navigator.vibrate)navigator.vibrate(12);const r=b.getBoundingClientRect();
  for(let i=0;i<10;i++){const s=document.createElement('span');s.className='burst';s.textContent=['🎉','✈️','🌉','✨','🧳'][i%5];
   s.style.left=r.left+r.width/2+'px';s.style.top=r.top+'px';s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.setProperty('--y',(-60-Math.random()*120)+'px');s.style.setProperty('--r',(Math.random()*80-40)+'deg');
   document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}});
// etiqueta do destino em cima da ponte, no calendário
function pino(){gPin.innerHTML='';gPin.classList.remove('vis');if(!plano)return;const a=d0(sel.ini);
 const t=el('text',{x:X(a)-4,y:Y(a)-5.6,class:'fl vis'},gPin);t.textContent=plano.e+' '+plano.n;requestAnimationFrame(()=>gPin.classList.add('vis'))}

// 5 · o que vem depois
function p5(){zoomFora();
 painel(`<span class="kick">E depois</span><h2>O Bora? cuida do resto.</h2>
  <div class="mini"><div class="mc"><span class="e">🧳</span><b>Viagem e roteiro</b><small>Paradas, noites, roteiro dia a dia e custos.</small></div>
  <div class="mc"><span class="e">💘</span><b>Match</b><small>Cada um vota; o app mostra onde vocês combinam.</small></div>
  <div class="mc"><span class="e">📅</span><b>Plano do ano</b><small>O que vai em cada ponte e as férias de cada um.</small></div>
  <div class="mc"><span class="e">📔</span><b>Diário</b><small>Mapa de onde já foram, conquistas e retrospectiva.</small></div></div>
  <div class="pe"><button class="volta" data-ir="4" aria-label="Voltar">‹</button><button class="cta az" id="fim">Abrir o meu ${ANO}${cid?' em '+esc(cid[0]):''}</button></div>
  <button class="goog" id="goog">Entrar com Google para salvar e convidar</button>`);
 $('#fim').onclick=()=>location.href='../';$('#goog').onclick=()=>alert('No protótipo, o login fica de fora.')}
ir(0);
