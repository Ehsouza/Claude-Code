// Protótipo "A rota se desenhando": a linha sai da sua cidade e passa por cada parada, com o meio de transporte andando nela.
// Trocar uma parada refaz o caminho e reconta tempo e distância. Os modos seguem a regra do app (vgHop): voo acima de 700 km, trem entre países com trem, senão carro.
'use strict';
const $=s=>document.querySelector(s),NS='http://www.w3.org/2000/svg';
const qs=new URLSearchParams(location.search);
const MESES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESL=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const COR=['var(--acc)','var(--acc2)','var(--kdois)','var(--kedu)'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hrs=x=>String(x).replace('.',',');
function km(a,b){const r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,k=Math.sin(dl/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(k))}
const pais=x=>(x.pais||'').split(',')[0].trim();
function hop(a,b){const k=km([a.lat,a.lon],[b.lat,b.lon]);
 if(k>700)return{m:'voo',ic:'✈️',h:Math.round((2.5+k/750)*2)/2,km:k};
 const rd=k*1.25,tr=TREM.has(pais(a))&&TREM.has(pais(b))&&k>60;
 return{m:tr?'trem':'carro',ic:tr?'🚆':'🚗',h:Math.max(.5,Math.round((tr?.6+rd/105:.3+rd/75)*2)/2),km:k}}
const bom=(d,m)=>{const t=d[5][m],r=d[6][m];return t>=15&&t<=32&&r<=10};
const P=d=>({nome:d[0],pais:d[1],lat:d[2],lon:d[3],d});
const O0=ORIG.find(o=>o[1]===(qs.get('o')||'BCN'))||ORIG[0],O={nome:O0[0],pais:'',lat:O0[2],lon:O0[3]};
// o país da cidade de partida vem do destino mais perto dela
O.pais=(DEST.reduce((a,b)=>km([O.lat,O.lon],[b[2],b[3]])<km([O.lat,O.lon],[a[2],a[3]])?b:a)[1]);
const N=+(qs.get('n')||5),M=qs.has('m')?+qs.get('m'):2;
const D1=DEST.find(d=>d[0]===qs.get('d'))||DEST.find(d=>d[0]==='Lisboa');
let paradas=[P(D1)],alt={};
// paradas vizinhas: 60 a 450 km da anterior, longe das outras, tempo bom no mês
function vizinhas(i){const a=paradas[i-1]||paradas[0],us=new Set(paradas.map(p=>p.nome));
 return DEST.filter(d=>!us.has(d[0])||d[0]===(paradas[i]||{}).nome).map(d=>({d,k:km([a.lat,a.lon],[d[2],d[3]])})).filter(x=>x.k>=60&&x.k<=450&&paradas.every((p,j)=>j===i||km([p.lat,p.lon],[x.d[2],x.d[3]])>60))
  .sort((x,y)=>(bom(y.d,M)-bom(x.d,M))||(x.k-y.k)).slice(0,6).map(x=>P(x.d))}
const alvoN=n=>n>=14?4:n>=9?3:n>=5?2:1;
while(paradas.length<alvoN(N)){const v=vizinhas(paradas.length);if(!v.length)break;paradas.push(v[0])}
function noites(){const tot=N-1,k=paradas.length,base=Math.floor(tot/k);return paradas.map((p,i)=>base+(i<tot-base*k?1:0))}

const proj=d3.geoNaturalEarth1().scale(175).translate([480,250]);
$('#land').setAttribute('d',LAND);
const svg=$('#map');let vb=[0,0,960,500],run=0;
const xy=p=>proj([p.lon,p.lat]);
function camera(ms,lista){const pts=(lista||[O,...paradas]).map(xy),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const mn=lista&&lista.length===2?16:40;let w=Math.max(mn,(x1-x0)*1.9),h=Math.max(mn*.75,(y1-y0)*1.9);const a=svg.clientWidth/svg.clientHeight;if(w/h>a)h=w/a;else w=h*a;
 const to=[(x0+x1)/2-w/2+w*.06,(y0+y1)/2-h/2+h*.08,w,h],de=vb.slice(),t0=performance.now();
 const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;vb=de.map((v,i)=>v+(to[i]-v)*e);svg.setAttribute('viewBox',vb.join(' '));escala();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function escala(){const u=vb[2]/100;document.querySelectorAll('.pin').forEach(c=>c.setAttribute('r',u*(c.classList.contains('o')?1.1:1.5)));
 document.querySelectorAll('.plab').forEach(t=>{t.style.fontSize=u*3.4+'px';t.style.strokeWidth=u*.7+'px';t.setAttribute('x',+t.dataset.x+u*2.4);t.setAttribute('y',+t.dataset.y-u*1.6)});$('#veh').style.fontSize=u*5+'px';document.querySelectorAll('.seg').forEach(p=>{p.style.strokeWidth=u*.7;if(p.classList.contains('voo')&&p.dataset.ok)p.style.strokeDasharray=`${u*1.4} ${u*1.6}`})}
function curva(a,b,voo){const[x1,y1]=a,[x2,y2]=b,dx=x2-x1,dy=y2-y1,c=voo?.28:.08,mx=(x1+x2)/2-dy*c,my=(y1+y2)/2+dx*c;return`M${x1},${y1} Q${mx},${my} ${x2},${y2}`}
function pin(p,cls,lab,sub){const[x,y]=xy(p),c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('class','pin '+(cls||''));$('#pins').appendChild(c);
 const t=document.createElementNS(NS,'text');t.setAttribute('class','plab');t.dataset.x=x;t.dataset.y=y;t.innerHTML=esc(lab)+(sub?` <tspan>${esc(sub)}</tspan>`:'');$('#labs').appendChild(t);escala()}
function conta(el,n){const a=+String(el.textContent).replace(/\./g,'').replace(',','.')||0,t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/600));const v=a+(n-a)*(1-(1-k)**3);el.textContent=n%1?hrs(Math.round(v*2)/2):Math.round(v).toLocaleString('pt-BR');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// anda com o emoji pelo trecho enquanto a linha se desenha
function anda(path,ic,ms){return new Promise(r=>{const L=path.getTotalLength(),v=$('#veh');v.textContent=ic;path.style.strokeDasharray=L;path.style.strokeDashoffset=L;const t0=performance.now();
 const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=k<.5?2*k*k:1-(-2*k+2)**2/2,p=path.getPointAtLength(L*e);path.style.strokeDashoffset=L*(1-e);v.setAttribute('x',p.x);v.setAttribute('y',p.y);if(k<1)requestAnimationFrame(f);else{v.textContent='';path.style.strokeDasharray='';path.dataset.ok=1;escala();r()}};requestAnimationFrame(f)})}

async function desenha(rapido){const id=++run,nt=noites(),seq=[O,...paradas,O];
 $('#segs').innerHTML='';$('#pins').innerHTML='';$('#labs').innerHTML='';$('#trechos').innerHTML='';$('#dias').innerHTML='';$('#leg').innerHTML='';$('#sdias').hidden=true;$('#pronta').hidden=true;
 ['#nh','#nk','#nn'].forEach(q=>$(q).textContent='0');
 $('#k').textContent=`🧳 Montar · ${N} dias em ${MESL[M]} · saindo de ${O.nome}`;
 $('#h').textContent=paradas.map(p=>p.nome).join(paradas.length>2?', ':' e ').replace(/, ([^,]*)$/,' e $1');
 camera(rapido?500:1100);pin(O,'o',O.nome);await espera(rapido?300:900);let H=0,K=0,NN=0;
 for(let i=0;i<seq.length-1;i++){if(id!==run)return;const a=seq[i],b=seq[i+1],hp=hop(a,b),volta=i===seq.length-2;
  const p=document.createElementNS(NS,'path');p.setAttribute('d',curva(xy(a),xy(b),hp.m==='voo'));p.setAttribute('class','seg '+(hp.m==='voo'?'voo':'chao'));$('#segs').appendChild(p);escala();
  $('#trechos').insertAdjacentHTML('beforeend',`<div class="tr"><span class="i">${hp.ic}</span>${esc(a.nome)} → ${esc(b.nome)}<small>${hp.m} · ${hrs(hp.h)} h</small></div>`);
  svg.classList.remove('ov');camera(rapido?250:650,[a,b]);await espera(rapido?150:500);if(id!==run)return;await anda(p,hp.ic,rapido?350:Math.min(1800,700+hp.km/3));if(id!==run)return;
  H+=hp.h;K+=hp.km;conta($('#nh'),H);conta($('#nk'),Math.round(K));
  if(!volta){NN+=nt[i];conta($('#nn'),NN);pin(b,'',b.nome,nt[i]+(nt[i]===1?' noite':' noites'));if(navigator.vibrate)navigator.vibrate(8);
   $('#trechos').insertAdjacentHTML('beforeend',`<div class="tr st"><span class="i" style="color:${COR[i%4]}">●</span>${esc(b.nome)} · ${nt[i]} ${nt[i]===1?'noite':'noites'}<small>☀️ ${b.d[5][M]}° em ${MESES[M]}</small><button data-troca="${i}">trocar</button></div>`)}
  await espera(rapido?60:220)}
 svg.classList.add('ov');camera(900);
 // os dias da viagem, coloridos por parada
 $('#sdias').hidden=false;let dh='',dia=1;paradas.forEach((p,i)=>{for(let k=0;k<nt[i];k++)dh+=`<i style="background:${COR[i%4]};animation-delay:${dia*.05}s">${dia++}</i>`});dh+=`<i style="background:var(--bd);animation-delay:${dia*.05}s;color:var(--ink)">${dia}</i>`;
 $('#dias').innerHTML=dh;$('#leg').innerHTML=paradas.map((p,i)=>`<span><i style="background:${COR[i%4]}"></i>${esc(p.nome)}</span>`).join('')+'<span><i style="background:var(--bd)"></i>volta</span>';
 await espera(500);$('#pronta').hidden=false;pronta()}
const feito=new Set([0]);
function pronta(){const n=feito.size;$('#anv').style.strokeDashoffset=150.8*(1-n/4);$('#ant').textContent=n+'/4';$('#prt').textContent=n===4?'Viagem pronta! 🎉':`Viagem ${n} de 4 pronta`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-troca],[data-r],#mais');if(!t)return;
 if(t.dataset.troca!=null){const i=+t.dataset.troca,v=vizinhas(i).filter(p=>p.nome!==paradas[i].nome);if(i===0){const w=DEST.filter(d=>d[0]!==paradas[0].nome&&bom(d,M)).map(d=>({d,k:Math.abs(km([O.lat,O.lon],[d[2],d[3]])-km([O.lat,O.lon],[paradas[0].lat,paradas[0].lon]))})).sort((a,b)=>a.k-b.k).slice(0,8);const x=w[Math.floor(Math.random()*w.length)];if(x){paradas=[P(x.d)];while(paradas.length<alvoN(N)){const vz=vizinhas(paradas.length);if(!vz.length)break;paradas.push(vz[0])}}}
  else if(v.length){alt[i]=((alt[i]||0)+1)%v.length;paradas[i]=v[alt[i]]}desenha(true);return}
 if(t.id==='mais'){const v=vizinhas(paradas.length);if(!v.length)return toast('Nenhuma parada perto o bastante.');paradas.push(v[0]);desenha(true);return}
 if(t.dataset.r!=null){const r=+t.dataset.r;if(r===0)return;toast(['','Aqui entra o link do voo (Skyscanner), já com as datas.','Aqui entra a hospedagem (Booking), parada por parada.','Aqui entram os passeios (GetYourGuide) de cada cidade.'][r]);
  feito.add(r);t.classList.add('ok');t.textContent='✓ '+t.textContent.replace(/^✓ /,'');pronta()}});
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
let tm=0;$('#tema').onclick=()=>{tm=(tm+1)%3;document.documentElement.className=['','esc','cla'][tm]};
$('#volta').href=`alcance.html?o=${O0[1]}&n=${N}&m=${M}`;
requestAnimationFrame(()=>{const p=xy(O);vb=[p[0]-480,p[1]-250,960,500];svg.setAttribute('viewBox',vb.join(' '));desenha(false)});
