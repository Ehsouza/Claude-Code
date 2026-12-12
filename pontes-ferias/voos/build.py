# Gera public/voos/<IATA>.json: horas de voo de cada cidade de partida até o aeroporto de cada destino.
# Fonte: github.com/Jonty/airline-route-data (rotas diretas com duração). Direto = horas; com uma escala = -(horas),
# somando as duas pernas + 1 h de conexão. Calibrado com os tempos medidos a partir de BCN (diretos batem em 97%).
# Uso: python3 build.py airline_routes.json iatas.json   (iatas.json = lista dos aeroportos dos destinos)
import json,sys,os
rt=json.load(open(sys.argv[1]));dest=json.load(open(sys.argv[2]))
ORIG=['MAD','VLC','AGP','SVQ','PMI','BIO','LIS','OPO','CDG','LHR','DUB','AMS','BRU','FRA','MUC','BER','ZRH','VIE','MXP','FCO','ATH','IST','CPH','ARN','OSL','HEL','WAW','PRG','BUD','GRU','GIG','CNF','BSB','POA','CWB','FLN','SSA','REC','FOR','EZE','SCL','LIM','BOG','MEX','JFK','MIA','LAX','YYZ','DXB','JNB','HND','SIN','SYD','BCN']
ALT={'LHR':['LHR','LGW','STN','LTN'],'CDG':['CDG','ORY'],'JFK':['JFK','EWR','LGA'],'MXP':['MXP','LIN','BGY'],'FCO':['FCO','CIA'],'GRU':['GRU','CGH','VCP'],'GIG':['GIG','SDU'],'HND':['HND','NRT'],'IST':['IST','SAW'],'EZE':['EZE','AEP'],'BER':['BER'],'MIA':['MIA','FLL'],'LAX':['LAX'],'YYZ':['YYZ'],'BSB':['BSB'],'CNF':['CNF','PLU']}
R={k:{r['iata']:r['min'] for r in v.get('routes',[]) if r.get('min')} for k,v in rt.items()}
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','voos')
os.makedirs(out,exist_ok=True)
for o in ORIG:
  srcs=ALT.get(o,[o]);res={}
  for d in dest:
    if d in srcs: continue
    best=None
    for s in srcs:
      r=R.get(s,{})
      if d in r:
        t=(r[d],1)
        if best is None or t[1]>best[1] or t[1]==best[1] and t[0]<best[0]: best=t
    if best is None:
      for s in srcs:
        for h,m1 in R.get(s,{}).items():
          m2=R.get(h,{}).get(d)
          if m2:
            t=m1+m2+60
            if best is None or best[1]==0 and t<best[0]: best=(t,0)
    if best: res[d]=round(best[0]/60,1)*(1 if best[1] else -1)
  json.dump(res,open(os.path.join(out,o+'.json'),'w'),separators=(',',':'))
  print(o,len(res),'de',len(dest))
