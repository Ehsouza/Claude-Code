import json,os
def series(d,lv):
    g=lambda k:[float(x) for x in d[f'{k}.{lv}']]
    return g('average_snowfall'),g('raining_percent'),g('average_tmax'),g('snowing_percent')
def pack(sn,rn,tx,south):
    # start accumulation at the warmest/lowest point
    start=28 if not south else 4  # aug / feb
    P=[0]*48;p=0
    for k in range(96):
        w=(start+k)%48
        melt=max(0,tx[w])*7*0.5 + rn[w]/100*7*1.5
        p=max(0,p*0.97+sn[w]*0.8-melt)
        if k>=48:P[w]=p
    return P
def resort(d):
    south=d['resort'].get('season')=='S'
    out={}
    for lv in('mid','max','min'):
        sn,rn,tx,sp=series(d,lv);out[lv]=(sn,rn,tx,pack(sn,rn,tx,south))
    M=[]
    for m in range(12):
        W=range(4*m,4*m+4)
        mid=out['mid'];top=out['max'];bot=out['min']
        dep=sum(.6*mid[3][w]+.4*top[3][w] for w in W)/4
        fr=sum(mid[0][w] for w in W)/4
        rain=sum(.6*mid[1][w]+.4*bot[1][w] for w in W)/4
        q=(.65*min(1,dep/110)+.35*min(1,fr/22))*(1-min(.9,rain/100*1.4))
        M.append(dict(q=round(10*q,1),dep=round(dep),fr=round(fr),rain=round(rain)))
    return M
if __name__=='__main__':
    import sys
    for s in sys.argv[1:]:
        d=json.load(open(f'sf/{s}.json'));M=resort(d)
        print(s,d['resort']['zmin'],d['resort']['zmax'],' '.join(f"{x['q']:.0f}" for x in M),'| dep',[x['dep'] for x in M],'| fr',[x['fr'] for x in M])
