import json,glob,re,sys
sys.path.insert(0,'/tmp/claude-0/s/755246934740/scratchpad/ecl')
from ecl import ecl
p='/home/user/Claude-Code/pontes-ferias/public/index.html';s=open(p,encoding='utf-8').read()
files=sorted(glob.glob('/tmp/claude-0/s/755246934740/scratchpad/split/b[0-9]_*_new.json'))
ref=json.load(open('/tmp/claude-0/s/755246934740/scratchpad/split/ref.json'));EX=set(ref['existing'])
A=[];PT=[];seen=set(EX)
for f in files:
  for e in json.load(open(f)):
    if 'patch' in e: PT.append(e);continue
    if e['name'] in seen: print('skip dup',e['name'],f);continue
    seen.add(e['name']);A.append(e)
FIX={}
for e in A:
  for k,v in FIX.get(e['name'],{}).items():e[k]=v
TZ={'Malta':2,'Croácia':2,'Hungria':2,'Albânia':2,'Chipre':3,'Bélgica':2,'Países Baixos':2,'Luxemburgo':2,'Irlanda':1,'Dinamarca':2,'Islândia':0,'Estônia':3,'Letônia':3,'Lituânia':3,'Moldávia':3,'Tunísia':1,'Argélia':1,'Jordânia':3,'Israel':3,'Arábia Saudita':3,'Emirados':4,'Omã':4,'Catar':3,'Cabo Verde':-1,'Senegal':0,'Gana':0,'Etiópia':3,'Uganda':3,'Quênia':3,'Tanzânia':3,'Malawi':2,'Moçambique':2,'África do Sul':2,'Reunião':4,'Mônaco':2,'San Marino':2,'Liechtenstein':2,'Azerbaijão':4,'Espanha':2,'Andorra':2,'Portugal':1,'França':2,'Itália':2,'Áustria':2,'Suíça':2,'Alemanha':2,'Reino Unido':1,'Noruega':2,'Suécia':2,'Finlândia':3,'Eslovênia':2,'Eslováquia':2,'Polônia':2,'Tchéquia':2,'Bulgária':3,'Romênia':3,'Bósnia e Herzegovina':2,'Sérvia':2,'Macedônia do Norte':2,'Montenegro':2,'Kosovo':2,'Geórgia':4,'Armênia':4,'Turquia':3,'Grécia':3,'Líbano':3,'Irã':3.5,'Egito':3,'Marrocos':1,'Lesoto':2,'Cazaquistão':5,'Índia':5.5,'China':8}
def eclc(e):
  c=e['country'].split(' e ')[0];tz=TZ.get(e['country'],TZ.get(c))
  if tz is None:
    if abs(e['lon'])>60 and e['lon']<0 or e['lon']>100 or e['lat']<-20: return ['n',0,0,'',0]
    tz=round(e['lon']/15)
  return ecl(e['lat'],e['lon'],tz)
J=lambda x:json.dumps(x,ensure_ascii=False)
for e in A:
  r=eclc(e)
  if r!=e['eclipse']: print('ecl',e['name'],e['eclipse'],'->',r)
  e['eclipse']=r
rows=''.join('\n '+J([e['name'],e['country'],e['lat'],e['lon'],e['fh'],e['tags'],e['hi'],e['rain'],e['blurb']]+([e['risk']] if e['risk'] else []))+',' for e in A)
i=s.index('const D=[');j=s.index('];\n// IATA code',i)
s=s[:j]+','+rows.rstrip(',')+'\n'+s[j:]
# patches: add tags
for e in PT:
  n=re.escape(e['patch'])
  m=re.search(r"(\n \[(['\"])"+n+r"\2, ?(['\"])[^'\"]*\3, ?-?[\d.]+, ?-?[\d.]+, ?[\d.]+, ?(['\"]))([a-z]+)(\4)",s)
  if not m: print('PATCH NOT FOUND',e['patch']);continue
  t=m.group(5);nt=t.replace('o','')+''.join(c for c in e['addTags'] if c not in t)+('o' if 'o' in t else '')
  s=s[:m.start(5)]+nt+s[m.end(5):]
def app(prefix,items):
  global s
  i=s.index(prefix);j=s.index('};',i)
  s=s[:j]+''.join(','+J(k)+':'+J(v) for k,v in items)+s[j:]
app('const PR={',[(e['name'],[e['iata'],e['price']]) for e in A])
app('const ECLX={',[(e['name'],e['eclipse']) for e in A])
app('const ALIAS={',[(e['name'],e['alias']) for e in A if e['alias']])
SK={e.get('name',e.get('patch')):e['ski'] for e in A+PT if 'ski' in e}
DV={e.get('name',e.get('patch')):e['dive'] for e in A+PT if 'dive' in e}
i=s.index('const SKI=');j=s.index(',DIVE=',i);k=s.index('}};',j)+2
import json as _j
dv=_j.loads(s[j+6:k]);assert not SK,'ski nesta leva?'
dv.update(DV);s=s[:j+6]+J(dv)+s[k:]
i=s.index('const GUIDE={');j=s.index('}};',i)+1
s=s[:j]+''.join(','+J(e['name'])+':'+J(e['guide']) for e in A)+s[j:]
open(p,'w',encoding='utf-8').write(s);print('merged',len(A),'new,',len(PT),'patches, ski',len(SK),'dive',len(DV))
