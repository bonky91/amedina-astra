from pathlib import Path
src=Path('phase1/render.cjs').read_text().replace('wave();for',"""save.fx=false
for(let p of g.pads.filter(p=>!p.s).slice(0,3))buy(p,0,1)
wave()
for(let n=0;n<150 && g.active;n++)step(.05)
console.log(i,g.t,g.mon.length,g.pads.filter(p=>p.u).length)
for""").replace('g.t=1.3+k*2;g.active=true','').replace('phase1/map','review/fight').replace('i===22?800:400','400')
Path('review/render.cjs').write_text(src)
