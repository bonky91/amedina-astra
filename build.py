import json
s=open('old.js').read()
def sub(a,b,t):
 global s
 i=s.index(a);s=s[:i]+t+'\n'+s[s.index(b,i):]
def rep(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
sub('const routes=', 'let save=', 'const routes='+json.dumps([list(map(int,l.split())) for l in open('traces')]))
sub('function terrain','const names=',open('geometry').read())
sub('function draw','for(let m of g.mon){let {x,y}',open('paint').read())
rep('amedina2','amedina3')
rep("load_dummy" if False else 'try{Object.assign(save,JSON.parse(localStorage.amedina3',"""try{if(!localStorage.amedina3&&localStorage.amedina2){let {run,...prev}=JSON.parse(localStorage.amedina2);Object.assign(save,prev)}Object.assign(save,JSON.parse(localStorage.amedina3""")
rep('0.9</small>','0.10</small>')
rep('let c=Math.max(0,Math.floor(i/10));let state=', 'let c=i<0?foe-1:Math.floor(i/10);let state=')
rep('...terrain(i,D)','...terrain(i<0?10*c+8:i,D)')
rep('state.i<0?8:state.i','state.i<0?10*state.c+8:state.i')
rep("state.i<0?'Arena':label(i)","state.D?(state.i<0?'':(state.c+1)+'-9 · ')+courts[state.c]:label(i)")
rep('von den roten Pfeilen zum blauen Kristall','vom violetten Portal zum blauen Kristall')
rep("""'Gegner <select""","""'Arena und Gegner <select""")
rep("""+m+' Zauberer</option>""","""+courts[k]+' · '+m+'</option>""")
rep('bid:0,sent:0','bid:0,queue:[],sent:0')
rep('let a=g.team[s];if(a.mana>=20){a.mana-=20;a.income+=4;a.sent++', '''let a=g.team[s],fast=arguments[1]??(g.w%2==1),v=fast?15:25;if(a.mana>=v&&a.sent<5){a.mana-=v;a.income+=fast?3:5;a.queue.push(fast);a.sent++''')
rep('a.mana-a.bid>=20','a.mana-a.bid>=(g.w%2?15:25)')
rep('t.sent=0','t.sent=0;t.queue=[]')
rep("btn('Senden 20 · '+a.sent,'send(0)','',a.mana<20)","btn('Späher 15','send(0,true)','',a.mana<15||a.sent>=5)+btn('Koloss 25','send(0,false)','',a.mana<25||a.sent>=5)")
rep("if(D&&!g.active)s+=", """if(D)s+='<div class="rule">'+perks[g.c]+' · '+(g.active?(g.pulse?'aktiviert':Math.ceil(5-g.clock)+' s'):'nach 5 s')+'</div>'
if(D&&!g.active)s+='<small>Gesendet '+a.sent+'/5 · Einkommen +'+a.income+' ◆</small>'+""")
rep('Senden kostet 20 und erhöht dein Einkommen dauerhaft um 4.', 'Späher sind schnell und bringen +3 Einkommen. Kolosse haben viel Leben, verursachen zwei Schaden und bringen +5 Einkommen. Pro Runde kannst du fünf Gegner schicken. Die Arenakraft wirkt auf beiden Seiten nach fünf Sekunden.')
rep('g.cast=false;','g.pulse=false;g.cast=false;')
sub('if(g.clock>=g.next','if(g.phase)bossStep',"""if(g.clock>=g.next&&g.spawn<g.amount+(g.D?Math.max(...g.team.map(a=>a.sent)):0)){
g.next+=g.D?.82:.94
if(!g.D)enemy()
else for(let s=0;s<2;s++){
let fast=g.team[1-s].queue[g.spawn-g.amount]
if(g.spawn<g.amount)enemy(s)
else if(fast!=null)enemy(s,fast?{fast:true,tank:false,speed:68,hp:32+g.w*12}:{tank:true,fast:false,speed:28,hp:91+g.w*21})}
g.spawn++}
if(g.D&&!g.pulse&&g.clock>=5){g.pulse=true;ping(518)
for(let side of [0,1]){let group=g.mon.filter(m=>m.s==side).sort((a,b)=>b.d-a.d)
group.forEach((m,j)=>{if(g.c===0&&j<3||g.c===5){m.slow=g.t+(g.c?1.6:4);m.factor=g.c?0:.35}
if(g.c===1||g.c===3&&j===0||g.c===6)strike(m,[0,24,0,125,0,0,m.hp*.28][g.c],0)
if(g.c===2)m.d=Math.max(0,m.d-78)
g.shot.push({x:200,y:250,b:m.x,e:m.y,col:colors[g.foe%7],life:.35})})}}
""")
rep('m.max=m.hp;', 'if(g.D)m.speed*=g.paths[lane].len/465;else if(!m.boss&&!m.obj&&!m.fake&&!m.twin)m.speed*=Math.min(1.3,Math.max(.5,g.paths[lane].len/490));m.max=m.hp;')
rep('u.wait-=dt','u.wait-=dt*(g.D&&g.c==4&&g.clock>=5&&g.clock<10?1.55:1)')
rep("if(g.D){rect(199,0,2,500,'#e1ba7f99');textAt('DU',45,17);textAt('KI',345,17)}", """if(g.D){for(let j of [0,1]){let x=j?301:99;rect(x-77,467,154,29,'#071625ef');rect(x-77,467,154,2,j?'#f68c74':'#82edff');textAt((j?'KI':'DU')+'   ♥ '+g.team[j].hp+'   ◆ '+g.team[j].mana,x,482,'#fff2cf',14)}}""")
rep('sprite(x,y,m.boss||m.fake?4:3',"""if(!m.obj&&!m.boss&&!m.fake&&cameo([atlas[3],...(m.tank?[178,343,236]:m.fast?[375,502,169]:[297,727,145])],x,y,z*3.6)){circle(x,y,z*3.6,m.flash>g.t?'#ffffff':m.fast?'#ff8b67':'#b766e7',1.5)}else sprite(x,y,m.boss||m.fake?4:3""")
rep('line(q,{x:q.b,y:q.e},q.col,2);circle(q.b,q.e,4+q.life*18,q.col,2)',"""line(q,{x:q.b,y:q.e},q.col+'65',5);line(q,{x:q.b,y:q.e},'#fffde1',1);aura(q.b,q.e,18,q.col);circle(q.b,q.e,4+q.life*18,q.col,1)""")
rep("function duel(i=-1)", "function duel(i=-1)")
rep('if(!D)s+=\'<div class="chips">\'', 'if(!D)s+=\'<div class="chips">\'')
rep("g.type===k?'on':''","g.type===k?'on':''")
rep("names[g.kind].map((e,k)=>btn(e,", """names[g.kind].map((e,k)=>btn('<canvas class="avatar" width="72" height="72" data-kind="'+g.kind+'" data-form="'+k+'"></canvas>'+e,""")
rep('$("#panel").dataset.last=s','$("#panel").dataset.last=s;for(let cv of document.querySelectorAll(".avatar")){let [img,x,y,w]=portrait(+cv.dataset.kind,+cv.dataset.form);if(img?.naturalWidth)cv.getContext("2d").drawImage(img,x-w/2,y-w/2,w,w,0,0,72,72)}')
rep("g=state;ctx=$('canvas')","g=state;ctx=$('canvas')")
rep('function wave(){','function wave(){')
open('game.js','w').write(s)
