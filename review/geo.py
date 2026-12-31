import json,math
for i,g in enumerate(json.load(open('phase1/Amedina/tests/reference.json'))['levels']):
 pads=[(p['x'],p['y']) for p in g['pads']]
 pts=[[(p['x'],p['y']) for p in a['points']] for a in g['paths']]
 def gap(p,a,b):
  x,y=a;dx,dy=b[0]-x,b[1]-y
  t=max(0,min(1,((p[0]-x)*dx+(p[1]-y)*dy)/max(.00001,dx**2+dy**2)))
  return math.dist(p,(x+dx*t,y+dy*t))
 d=min(gap(p,a,b) for p in pads for path in pts for a,b in zip(path,path[1:]))
 m=min(min(x,400-x,y,500-y) for path in pts for x,y in path)
 n=min(min(x,400-x,y,500-y) for x,y in pads)
 if d<40 or m<16 or n<27:print(i,round(d,1),round(m,1),round(n,1))
