import json,os,sys
sys.path.insert(0,'.');from calc import resort
P='/home/user/Claude-Code/pontes-ferias/public/index.html'
s=open(P).read();i=s.index('const SKI=');j=s.index(',DIVE=',i);ski=json.loads(s[i+10:j])
m=json.load(open('map.json'));rep=[]
for k,sl in m.items():
    R=[resort(json.load(open(f'sf/{x}.json'))) for x in sl if os.path.exists(f'sf/{x}.json')]
    if not R: rep.append(k+': sem dados (mantida a pesquisa)');continue
    o=ski[k];old=o.get('neve')
    o['neve']=[int(round(sum(r[mm]['q'] for r in R)/len(R))) for mm in range(12)]
    o['fresca']=[int(round(sum(r[mm]['fr'] for r in R)/len(R))) for mm in range(12)]
    o['fonte']='sf';o.pop('prof',None)
    rep.append(f"{k}: {old} -> {o['neve']}")
print('\n'.join(rep))
if '--write' in sys.argv:
    s=s[:i+10]+json.dumps(ski,ensure_ascii=False)+s[j:];open(P,'w').write(s);print('written')
