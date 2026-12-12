// Direção A · "Histórias": cada passo é um campo de cor da marca, em tela cheia, como stories.
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ANO=2027,N=6;
const COR=[['var(--c0)','#fff'],['var(--bg)','var(--ink)'],['var(--c2)','#fff'],['var(--c3)','var(--ink)'],['var(--c4)','var(--ink)'],['var(--c5)','#f2f2f3']];
let at=0,cid=null,ps=[],sel=null,timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const limpa=()=>{timers.forEach(clearTimeout);timers=[]};

// barras de progresso
$('#bars').innerHTML='<i></i>'.repeat(N);
function ir(p){
 if(p===2&&!cid)p=1;if(p<0||p>=N)return;limpa();
 $$('.passo').forEach(s=>{const k=+s.dataset.p;s.classList.toggle('on',k===p);s.classList.toggle('sai',k<p)});
 $$('#bars i').forEach((b,k)=>{b.className=k<p?'ok':k===p?'at':''});
 const [bg,fg]=COR[p];const a=$('#app');a.style.background=bg;a.style.color=fg;
 $('#volta').hidden=p===0;at=p;
 requestAnimationFrame(()=>{const m=document.querySelector('meta[name=theme-color]');m.content=getComputedStyle(a).backgroundColor});
 ({0:p0,1:p1,2:p2,3:p3,4:p4,5:p5})[p]()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(b)ir(+b.dataset.ir)});
$('#volta').onclick=()=>ir(at-1);
$('#pula').onclick=()=>location.href='../';
$('#fim').onclick=()=>location.href='../';
$('#goog').onclick=()=>toast('No protótipo, o login fica de fora.');
// tema: automático → escuro → claro
let tm=0;$('#tema').onclick=()=>{tm=(tm+1)%3;document.documentElement.className=['','esc','cla'][tm];ir(at)};
// deslizar para os lados
let x0=null;$('#palco').addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
$('#palco').addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;
 if(Math.abs(dx)<60||e.target.closest('.posters,.chips,.lista'))return;if(dx<0&&at!==1)ir(at+1);else if(dx>0)ir(at-1)});

function semana(el,dias,cls){el.style.gridTemplateColumns=`repeat(${dias.length},minmax(0,1fr))`;
 el.innerHTML=dias.map(d=>{const x=d0(d.d);return `<div class="dia ${cls||''}" data-t="${d.t}"><span>${SEM[x.getDay()]}</span><em>${x.getDate()}</em><s></s></div>`}).join('')}
function revela(el,dias,arco,arcoTxt,t0){
 const ts=[...el.children];ts.forEach((t,k)=>later(()=>t.classList.add('vis'),t0+k*70));
 const t1=t0+ts.length*70+250;
 later(()=>ts.forEach(t=>{if(t.dataset.t==='fds')t.classList.add('fds')}),t1);
 later(()=>ts.forEach(t=>{if(t.dataset.t==='fer'){t.classList.add('fer');t.querySelector('s').textContent='🎉'}}),t1+450);
 later(()=>ts.forEach(t=>{if(t.dataset.t==='ferias'){t.classList.add('vac');t.querySelector('s').textContent='🗓️'}}),t1+950);
 // arco sobre os dias da ponte
 const n=dias.length,i0=dias.findIndex(d=>d.p),i1=n-1-[...dias].reverse().findIndex(d=>d.p),W=700/n;
 const xa=i0*W+8,xb=(i1+1)*W-8,xm=(xa+xb)/2;
 arco.querySelector('path').setAttribute('d',`M ${xa} 28 Q ${xm} -18 ${xb} 28`);
 const tx=arco.querySelector('text');tx.setAttribute('x',xm);tx.textContent=arcoTxt;
 arco.classList.remove('vis');later(()=>arco.classList.add('vis'),t1+1400);return t1+1400}

// 0 · abertura: uma semana de exemplo vira ponte
function p0(){const base=[['2027-06-07','x'],['2027-06-08','x'],['2027-06-09','x'],['2027-06-10','fer'],['2027-06-11','ferias'],['2027-06-12','fds'],['2027-06-13','fds']];
 const dias=base.map(([d,t])=>({d,t,p:t!=='x'}));semana($('#sem0'),dias);revela($('#sem0'),dias,$('#arco0'),'4 dias livres',350)}

// 1 · cidade
function p1(){lista('');setTimeout(()=>$('#busca').focus({preventScroll:true}),450)}
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function lista(q){const n=norm(q);const r=CIDADES.filter(c=>norm(c[0]).includes(n));
 $('#lista').innerHTML=r.length?r.map(c=>`<button class="cid" role="option" data-c="${esc(c[0])}">📍 ${esc(c[0])}<small>${esc(c[1].split('-')[0])}</small></button>`).join('')
  :`<p class="sub" style="font-size:15px;color:var(--mut);opacity:1;padding:10px">Ainda não temos os feriados de “${esc(q)}”. Tente a capital do seu estado ou país.</p>`}
$('#busca').addEventListener('input',e=>lista(e.target.value));
$('#busca').addEventListener('keydown',e=>{if(e.key==='Enter'){const b=$('#lista .cid');if(b)b.click()}});
$('#lista').addEventListener('click',async e=>{const b=e.target.closest('.cid');if(!b)return;
 cid=CIDADES.find(c=>c[0]===b.dataset.c);$('#lista').innerHTML='<div class="carrega" style="padding:14px"><i></i><i></i><i></i></div>';
 const t=Date.now();ps=pontes(await feriados(cid[1],ANO),ANO);sel=melhor(ps);
 setTimeout(()=>ir(2),Math.max(0,700-(Date.now()-t)))});

// 2 · o truque da ponte, com a melhor ponte da cidade
function p2(){const p=melhor(ps);const x=d0(p.fd);
 $('#t2').textContent=`${p.f} cai numa ${SEML[x.getDay()]}, ${x.getDate()} de ${MESESL[x.getMonth()]}.`;
 const dias=[{d:iso(add(d0(p.ini),-1)),t:'x'},...p.dias.map(d=>({...d,p:1})),{d:iso(add(d0(p.fim),1)),t:'x'}];
 semana($('#sem2'),dias);$('#conta2').classList.remove('vis');$('#c2n').textContent='0';
 const tf=revela($('#sem2'),dias,$('#arco2'),'',300);
 later(()=>{$('#conta2').classList.add('vis');conta($('#c2n'),p.livres,700);
  $('#c2t').textContent=`dias livres com ${p.vac===1?'1 dia':p.vac+' dias'} de férias`},tf+500)}
function conta(el,n,ms){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

// 3 · o ano inteiro
function p3(){$('#k3').textContent=`${cid[0]} · ${ANO}`;$('#t3').textContent=`O seu ano tem ${ps.length} pontes.`;
 $('#ano').innerHTML=MESES.map((m,i)=>`<div class="mes"><div class="col">${ps.map((p,k)=>[p,k]).filter(([p])=>d0(p.ini).getMonth()===i)
  .map(([p,k])=>`<i class="pt${p===sel?' sel':''}" data-k="${k}" style="height:${p.livres*11}px" title="${esc(p.f)}"></i>`).join('')}</div><span>${m[0].toUpperCase()}</span></div>`).join('');
 $$('#ano .pt').forEach((b,k)=>later(()=>b.classList.add('vis'),250+k*120));
 later(()=>{conta($('#n3a'),ps.length,600);conta($('#n3b'),ps.reduce((s,p)=>s+p.livres,0),900);conta($('#n3c'),ps.reduce((s,p)=>s+p.vac,0),900)},250);
 $('#chips').innerHTML=ps.map((p,k)=>`<button class="chip${p===sel?' sel':''}" data-k="${k}">${p.vac?'🗓️':'🎉'} ${dataCurta(p.ini)}–${dataCurta(p.fim)}<small>${p.livres} livres · ${p.vac?p.vac+' de férias':'sem férias'}</small></button>`).join('');
 const c=$('#chips .sel');if(c)c.scrollIntoView({inline:'center',block:'nearest'})}
document.addEventListener('click',e=>{const b=e.target.closest('#chips .chip,#ano .pt');if(!b)return;sel=ps[+b.dataset.k];
 $$('#chips .chip').forEach(c=>c.classList.toggle('sel',ps[+c.dataset.k]===sel));$$('#ano .pt').forEach(c=>c.classList.toggle('sel',ps[+c.dataset.k]===sel));
 if(navigator.vibrate)navigator.vibrate(8)});

// 4 · para onde
function p4(){const p=sel;const m=d0(p.ini).getMonth();
 $('#k4').textContent=`Ponte de ${dataCurta(p.ini)} a ${dataCurta(p.fim)} · ${p.livres} dias`;$('#t4').textContent=`Para onde em ${MESESL[m]}?`;
 const ds=destinosPara(p,cid);
 $('#posters').innerHTML=ds.map(d=>`<article class="post"><div class="em">${d.e}</div><div><h3>${esc(d.n)}</h3><p>${esc(d.p)} · ${d.s}</p></div><p>✈️ ${String(d.h).replace('.',',')} h de voo · ~${preco(d.h)} € ida e volta</p><button class="pp">Pôr no plano</button></article>`).join('')
  ||'<p class="sub">Nenhum destino de exemplo perto o bastante neste protótipo.</p>';
 $$('.post').forEach((b,k)=>later(()=>b.classList.add('vis'),200+k*160))}
document.addEventListener('click',e=>{const b=e.target.closest('.pp');if(!b)return;const ok=b.classList.toggle('ok');b.textContent=ok?'✓ No plano':'Pôr no plano';
 if(ok){if(navigator.vibrate)navigator.vibrate(12);const r=b.getBoundingClientRect();
  for(let i=0;i<10;i++){const s=document.createElement('span');s.className='burst';s.textContent=['🎉','✈️','🌉','✨','🧳'][i%5];
   s.style.left=r.left+r.width/2+'px';s.style.top=r.top+'px';s.style.setProperty('--x',(Math.random()*200-100)+'px');s.style.setProperty('--y',(-60-Math.random()*120)+'px');s.style.setProperty('--r',(Math.random()*80-40)+'deg');
   document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}});

// 5 · o que vem depois
function p5(){$$('.carta').forEach(c=>c.classList.remove('vis'));$$('.carta').forEach((c,k)=>later(()=>c.classList.add('vis'),150+k*130));
 $('#fim').textContent=cid?`Abrir o meu ${ANO} em ${cid[0]}`:'Abrir o Bora?'}

function toast(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-size:14px;z-index:9';document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
ir(0);
