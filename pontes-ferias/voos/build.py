# Gera public/voos/<IATA>.json: horas de voo de cada cidade de partida até o aeroporto de cada destino.
# Fonte: github.com/Jonty/airline-route-data (rotas diretas com duração). Direto = horas; com uma escala = -(horas),
# somando as duas pernas + 1 h de conexão. Calibrado com os tempos medidos a partir de BCN (diretos batem em 97%).
# Uso: python3 build.py airline_routes.json iatas.json   (iatas.json = lista dos aeroportos dos destinos)
import json,sys,os,re
rt=json.load(open(sys.argv[1]));dest=json.load(open(sys.argv[2]));DS=set(dest)
# cidades escolhidas à mão (nome em português); as outras vêm de todos os aeroportos com 8 ou mais rotas
CUR=[('Barcelona','BCN'),('Madri','MAD'),('Valência','VLC'),('Málaga','AGP'),('Sevilha','SVQ'),('Palma','PMI'),('Bilbao','BIO'),('Lisboa','LIS'),('Porto','OPO'),('Paris','CDG'),('Londres','LHR'),('Dublin','DUB'),('Amsterdã','AMS'),('Bruxelas','BRU'),('Frankfurt','FRA'),('Munique','MUC'),('Berlim','BER'),('Zurique','ZRH'),('Viena','VIE'),('Milão','MXP'),('Roma','FCO'),('Atenas','ATH'),('Istambul','IST'),('Copenhague','CPH'),('Estocolmo','ARN'),('Oslo','OSL'),('Helsinque','HEL'),('Varsóvia','WAW'),('Praga','PRG'),('Budapeste','BUD'),('São Paulo','GRU'),('Rio de Janeiro','GIG'),('Belo Horizonte','CNF'),('Brasília','BSB'),('Porto Alegre','POA'),('Curitiba','CWB'),('Florianópolis','FLN'),('Salvador','SSA'),('Recife','REC'),('Fortaleza','FOR'),('Buenos Aires','EZE'),('Santiago','SCL'),('Lima','LIM'),('Bogotá','BOG'),('Cidade do México','MEX'),('Nova York','JFK'),('Miami','MIA'),('Los Angeles','LAX'),('Toronto','YYZ'),('Dubai','DXB'),('Joanesburgo','JNB'),('Tóquio','HND'),('Singapura','SIN'),('Sydney','SYD')]
ALT={'LHR':['LHR','LGW','STN','LTN'],'CDG':['CDG','ORY'],'JFK':['JFK','EWR','LGA'],'MXP':['MXP','LIN','BGY'],'FCO':['FCO','CIA'],'GRU':['GRU','CGH','VCP'],'GIG':['GIG','SDU'],'HND':['HND','NRT'],'IST':['IST','SAW'],'EZE':['EZE','AEP'],'MIA':['MIA','FLL'],'CNF':['CNF','PLU'],'BCN':['BCN']}
R={k:{r['iata']:r['min'] for r in v.get('routes',[]) if r.get('min')} for k,v in rt.items()}
nr=lambda k:len(R.get(k,{}))
grp={}
for k,v in rt.items():
  if nr(k)<8: continue
  grp.setdefault((v['city_name'],v['country_code']),[]).append(k)
used=set(x for c in ALT.values() for x in c)|set(i for _,i in CUR)
ORIG=[]
for n,i in CUR:
  v=rt[i];ORIG.append([n,i,float(v['latitude']),float(v['longitude']),v['country_code'],ALT.get(i,[i]),v['city_name']])
for (city,cc),ks in sorted(grp.items()):
  ks=[k for k in ks if k not in used]
  if not ks: continue
  ks.sort(key=lambda k:-nr(k));m=ks[0];v=rt[m]
  ORIG.append([city,m,float(v['latitude']),float(v['longitude']),cc,ks])
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','voos')
os.makedirs(out,exist_ok=True)
for o in ORIG:
  srcs=o[5];best={}
  for s in srcs:
    for d,m in R.get(s,{}).items():
      if d in DS and d not in srcs and (d not in best or best[d][1]==0 or m<best[d][0]): best[d]=(m,1)
  for s in srcs:
    for h,m1 in R.get(s,{}).items():
      for d,m2 in R.get(h,{}).items():
        if d in DS and d not in srcs:
          t=m1+m2+60
          if d not in best or best[d][1]==0 and t<best[d][0]: best[d]=(t,0)
  res={d:round(t/60,1)*(1 if dr else -1) for d,(t,dr) in sorted(best.items())}
  json.dump(res,open(os.path.join(out,o[1]+'.json'),'w'),separators=(',',':'))
# lista de partidas embutida no index.html (nome|iata|lat|lon|país|nome em inglês, se diferente)
L=[[o[0],o[1],round(o[2],2),round(o[3],2),o[4]]+([o[6]] if len(o)>6 and o[6]!=o[0] else []) for o in ORIG]
p=os.path.join(out,'..','index.html');h=open(p).read()
h=re.sub(r'var VG_ORIG=\[.*?\];\n','var VG_ORIG='+json.dumps(L,ensure_ascii=False,separators=(',',':'))+';\n',h,count=1,flags=re.S)
open(p,'w').write(h)
print(len(ORIG),'partidas')
