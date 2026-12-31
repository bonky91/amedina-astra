from playwright.sync_api import sync_playwright
from pathlib import Path
w=sync_playwright().start()
b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
p=b.new_page(viewport={'width':1280,'height':800})
p.on('pageerror',lambda e: print('ERR',e))
p.goto(Path('Amedina.html').resolve().as_uri())
p.locator('button').first.click()
p.get_by_text('Verteidigen',exact=True).click()
p.wait_for_timeout(200)
p.screenshot(path='battle.png')
print(p.evaluate('g.pads'))
print(p.evaluate('''()=>{let arr=[];for(let i=0;i<70;i++){let {paths,pads}=terrain(i,i%10==8);let d=Math.min(...pads.map(v=>Math.min(...paths.flatMap(p=>Array.from({length:200},(_,k)=>dist(v,pos(p,p.len*k/199)))))));if(d<34||pads.length<7)arr.push([i,d,pads.length])}return arr}'''))
p.set_viewport_size({'width':390,'height':844})
p.evaluate('g.sel=2;ui()')
p.screenshot(path='mob.png')
p.get_by_text('Beschwören ·',exact=False).first.click(timeout=2000)
p.get_by_text('Welle 1 starten').click()
p.wait_for_timeout(1400)
print(p.evaluate('g.mon.length'))
p.reload()
p.locator('button').first.click()
print(p.evaluate('g.w'))
print(p.evaluate('''()=>{let arr=[];save.fx=false;for(let i=0;i<70;i++){let D=i%10==8;start(i,D,0,Math.floor(i/10)+1);let k=0;while(!g.end&&k++<6000){
if(!g.active||k%25==0){for(let j=0;j<12;j++){let ps=g.pads.filter(p=>!p.s&&p.u?.l!=(D?3:9)).sort((a,b)=>cost(a)-cost(b));if(ps.length)buy(ps[0],0,1)}
if(!g.active)wave()}
if(g.cd<=0&&g.mon.length>=3)spell(false);if(g.charge>=100&&g.mon.length>=3)spell(true);step(.09)}
if(!save.stars[i])arr.push([i,g.w,g.team[0].hp,g.team[1].hp])}return arr}'''))
b.close()
