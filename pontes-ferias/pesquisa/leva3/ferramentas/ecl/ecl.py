import ephem,math,json,sys
from datetime import datetime,timedelta
def obsc(r1,r2,d):
  # fraction of sun disk (r1) covered by moon (r2) at center distance d
  if d>=r1+r2:return 0.0
  if d<=abs(r2-r1):return 1.0 if r2>=r1 else (r2*r2)/(r1*r1)
  a=r1*r1*math.acos((d*d+r1*r1-r2*r2)/(2*d*r1))+r2*r2*math.acos((d*d+r2*r2-r1*r1)/(2*d*r2))-0.5*math.sqrt((-d+r1+r2)*(d+r1-r2)*(d-r1+r2)*(d+r1+r2))
  return a/(math.pi*r1*r1)
def ecl(lat,lon,tz):
  o=ephem.Observer();o.lat=str(lat);o.lon=str(lon);o.elevation=0;o.pressure=0
  s=ephem.Sun();m=ephem.Moon();t0=datetime(2027,8,2,6,0);best=(0,None,0);tot=0
  for i in range(0,9*3600,10):
    t=t0+timedelta(seconds=i);o.date=t;s.compute(o);m.compute(o)
    if s.alt<0:continue
    d=float(ephem.separation((s.az,s.alt),(m.az,m.alt)));r1=float(s.radius);r2=float(m.radius)
    f=obsc(r1,r2,d)
    if r2>r1 and d<r2-r1:tot+=10
    if f>best[0]:best=(f,t,math.degrees(float(s.alt)))
  if best[0]<0.01:return["n",0,0,"",0]
  lt=(best[1]+timedelta(hours=tz)).strftime('%H:%M')
  if tot>0:return["t",100,tot,lt,round(best[2])]
  return["p",min(99,round(best[0]*100)),0,lt,round(best[2])]
if __name__=='__main__':
  for name,lat,lon,tz in [('Luxor',25.69,32.64,3),('Lisboa',38.72,-9.14,1),('Tânger',35.9,-5.6,1),('Paris',48.86,2.35,2),('Malta',35.9,14.5,2),('Dubai',25.2,55.27,4),('Zanzibar',-6.16,39.2,3),('Marrakech',31.63,-8.0,1)]:
    print(name,ecl(lat,lon,tz))
