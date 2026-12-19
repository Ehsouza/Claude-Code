"""Resumo de lotação: para cada data, quantas regiões de cada país têm feriado.
Lê public/feriados/*.json e grava public/feriados/lotacao.json.
Os arquivos "só nacionais" (código só do país, como ES ou DE) ficam de fora da contagem
quando o país tem regiões; país sem regiões conta como 1 de 1."""
import json,glob,os,collections
D=os.path.join(os.path.dirname(__file__),'..','public','feriados')
fs=sorted(glob.glob(os.path.join(D,'*.json')));fs=[f for f in fs if not f.endswith('lotacao.json')]
cods=[os.path.basename(f)[:-5] for f in fs]
temreg={c.split('-')[0] for c in cods if '-' in c}
n=collections.Counter();d=collections.defaultdict(collections.Counter)
for f,c in zip(fs,cods):
    p=c.split('-')[0]
    if p in temreg and '-' not in c: continue
    n[p]+=1
    j=json.load(open(f))
    for y,hs in j.items():
        for h in {x[0] for x in hs if len(x)<4 or x[3]!='fac'}:
            d[h][p]+=1
out={'n':dict(sorted(n.items())),'d':{k:dict(sorted(v.items())) for k,v in sorted(d.items())}}
json.dump(out,open(os.path.join(D,'lotacao.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(len(out['d']),'datas',out['n'])
