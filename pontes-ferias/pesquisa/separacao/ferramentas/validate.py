import json,sys,re
ref=json.load(open('/tmp/claude-0/s/755246934740/scratchpad/split/ref.json'))
C=set(ref['countries']);EX=set(ref['existing'])
f=sys.argv[1];A0=json.load(open(f));errs=[];names=set()
A=[e for e in A0 if 'patch' not in e];PT=[e for e in A0 if 'patch' in e]
def chk_sd(n,e,p):
  if 'v' in e.get('tags',e.get('addTags','')):
    k=e.get('ski')
    if not isinstance(k,dict):p('tags com v precisam de "ski"')
    else:
      for x in ['estacoes','km','topo','temporada']:
        if x not in k:p('ski falta '+x)
      if not all(isinstance(m,int) and 1<=m<=12 for m in k.get('temporada',[0])):p('ski temporada meses 1..12')
  if 'm' in e.get('tags',e.get('addTags','')):
    k=e.get('dive')
    if not isinstance(k,dict):p('tags com m precisam de "dive"')
    else:
      for x in ['temporada','nivel','destaques']:
        if x not in k:p('dive falta '+x)
      if not all(isinstance(m,int) and 1<=m<=12 for m in k.get('temporada',[0])):p('dive temporada meses 1..12')
for e in PT:
  n=e['patch'];p=lambda m,n=n:errs.append(f'{n} (patch): {m}')
  if n not in EX:p('patch de destino que não existe no app')
  if not re.fullmatch(r'[vm]+',e.get('addTags','')):p('addTags só v e/ou m')
  chk_sd(n,e,p)
GK=["sobre","fazer","comer","dias","base","mover","moeda","lingua","fuso","custo","schengen","dica","wiki"]
for e in A:
  n=e.get('name','?');p=lambda m:errs.append(f'{n}: {m}')
  if n in EX:p('já existe no app')
  if n in names:p('nome duplicado')
  names.add(n)
  for k in ["name","country","lat","lon","fh","tags","hi","rain","blurb","risk","iata","price","eclipse","alias","guide"]:
    if k not in e:p('falta '+k)
  if 'country' in e:
    t=e['country']
    for i,cc in enumerate(sorted([x for x in C if ' e ' in x],key=len,reverse=True)):t=t.replace(cc,'\x01'+str(i)+'\x02')
    CM=sorted([x for x in C if ' e ' in x],key=len,reverse=True)
    for c in [re.sub(r'\x01(\d+)\x02',lambda m:CM[int(m.group(1))],x) for x in t.split(' e ')]:
      if c not in C:p(f'país fora da lista: {c}')
  if not re.fullmatch(r'[pcnvmo]+',e.get('tags','')) or e.get('tags','').replace('o','')=='':p('tags inválidas')
  for k in ['hi','rain']:
    v=e.get(k,[])
    if len(v)!=12 or not all(isinstance(x,(int,float)) for x in v):p(k+' precisa de 12 números')
  if any(not(0<=x<=31) for x in e.get('rain',[])):p('rain fora de 0..31')
  if not(-90<=e.get('lat',0)<=90 and -180<=e.get('lon',0)<=180):p('lat/lon')
  if not(0.5<=e.get('fh',0)<=30):p('fh')
  if not(30<=e.get('price',0)<=2500):p('price')
  ec=e.get('eclipse',[])
  if not(isinstance(ec,list) and len(ec)==5 and ec[0] in 'tpn' and isinstance(ec[3],str)):p('eclipse formato')
  elif ec[0]=='n' and ec!=['n',0,0,'',0]:p('eclipse n deve ser ["n",0,0,"",0]')
  elif ec[0]=='t' and not(ec[1]==100 and ec[2]>0):p('eclipse t precisa 100% e segundos>0')
  elif ec[0]=='p' and not(0<ec[1]<100 and ec[2]==0 and re.fullmatch(r'\d\d:\d\d',ec[3])):p('eclipse p formato')
  if not all(isinstance(m,int) and 1<=m<=12 for m in e.get('risk',[])):p('risk meses 1..12')
  g=e.get('guide',{})
  for k in GK:
    if k not in g:p('guide falta '+k)
  if len(g.get('fazer',[]))<4:p('fazer precisa 4-6 itens')
  if len(g.get('comer',[]))<2:p('comer precisa 2-4 itens')
  if g.get('custo') not in (1,2,3):p('custo 1,2,3')
  if not isinstance(g.get('schengen'),bool):p('schengen bool')
  if not isinstance(g.get('fuso'),(int,float)):p('fuso número')
  if not g.get('wiki'):p('wiki vazio')
  if len(e.get('blurb',''))>130:p('blurb longo')
  chk_sd(n,e,p)
  if '—' in json.dumps(e,ensure_ascii=False):p('não use travessão (—)')
print(f'{len(A)} destinos novos, {len(PT)} patches, {len(errs)} erros');print('\n'.join(errs[:60]))
