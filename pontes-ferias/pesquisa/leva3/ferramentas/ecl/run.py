import json,glob,sys
sys.path.insert(0,'.')
from ecl import ecl
TZ={'Espanha':2,'Portugal':1,'França':2,'Bélgica':2,'Luxemburgo':2,'Itália':2,'Áustria':2,'Suíça':2,'Alemanha':2,'Irlanda':1,'Reino Unido':1,'Noruega':2,'Suécia':2,'Dinamarca':2,'Groenlândia':-1,'Hungria':2,'Sérvia':2,'Polônia':2,'Croácia':2,'Montenegro':2,'Chipre':3,'Grécia':3,'Turquia':3,'Azerbaijão':4,'Romênia':3,'Kosovo':2,'Egito':3,'Marrocos':1,'Tunísia':1,'Senegal':0,'Quênia':3,'Tanzânia':3,'Maurício':4,'Seicheles':4,'Madagascar':3,'Ruanda':2,'Botsuana':2,'Zimbábue':2,'Catar':3,'Arábia Saudita':3,'São Tomé e Príncipe':0,'Índia':5.5,'Nepal':5.75,'Butão':6,'Sri Lanka':5.5,'Tailândia':7,'Camboja':7,'Laos':7,'Vietnã':7,'Malásia':8,'Singapura':8,'Filipinas':8,'China':8,'Hong Kong, RAE da China':8,'Mongólia':8}
out={}
for f in sorted(glob.glob('../dest/[a-f]_*.json')):
  for e in json.load(open(f)):
    c=e['country'].split(' e ')[0] if e['country'] not in TZ else e['country']
    if e['country']=='São Tomé e Príncipe':c=e['country']
    tz=TZ.get(c)
    if tz is None: tz=round(e['lon']/15)
    r=ecl(e['lat'],e['lon'],tz)
    out[e['name']]=(r,e['eclipse'],c,tz)
json.dump({k:v[0] for k,v in out.items()},open('new.json','w'),ensure_ascii=False)
for k,(r,o,c,tz) in out.items():
  diff=(r[0]!=o[0]) or (r[0]=='p' and abs(r[1]-o[1])>6) or (r[0]=='t' and abs(r[2]-o[2])>40)
  if diff: print(f'{k} [{c} UTC{tz:+}]: agente {o} -> calc {r}')
