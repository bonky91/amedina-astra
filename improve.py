p='game.js'
s=open(p).read().replace('24+g.w*12','22+g.w*11+g.w*g.w*.69').replace('g.w*12)*(tank','g.w*12+g.c*g.w*2.15)*(tank').replace('[18,9,15]','[19,8,17]').replace('1100+g.c*320','1430+g.c*398').replace('g.w++;g.active','g.w++;g.active').replace("enemy();if(g.D&&g.spawn<g.amount+g.team[0].sent)enemy(1)","enemy(0,g.D&&g.spawn>=g.amount?{tank:true,hp:85+g.w*19}:{});if(g.D&&g.spawn<g.amount+g.team[0].sent)enemy(1,g.spawn>=g.amount?{tank:true,hp:85+g.w*19}:{})")
s=s.replace("if(g.clock>=g.next","if(g.D&&g.w==10&&g.spawn==0){for(let side of [0,1])enemy(side,{hp:640,speed:24,tank:true})}\nif(g.clock>=g.next")
s=s.replace("if(!g.active){if(g.D)","if(!g.active){if(g.D)").replace("if(g.phase)bossStep(dt)","if(g.phase)bossStep(dt);if(g.D&&g.clock>=6&&!g.cast){g.cast=true;for(let m of g.mon)if(m.s)strike(m,46,g.foe%7)}").replace('g.spawn=0;g.next','g.cast=false;g.spawn=0;g.next')
s=s.replace("g.phase=1;g.leaks","g.phase=1;g.leaks").replace("let p=g.pads.filter(p=>!p.u)[j]","let p=g.pads.find(p=>!p.u&&!p.lock)")
s=s.replace("m.flash>g.t?'white':m.obj","m.flash>g.t?'white':m.boss||m.fake?colors[(g.c+1)%7]:m.obj")
s=s.replace('function sprite(','''const beasts=[
'..2..22.2...|.122.22.221.|122222222221|112222122211|..11222211..|...131131...|.2111111121.|.2121111121.|121111111121|.1.121121.1.|..112..211..|.2211..1122.',
'.2222222222.|.1212222121.|.2121111212.|.2113113112.|.2211111122.|.1221111221.|..12222221..|...121121...|..21222212..|.1211111121.|1221....1221|2222....2222',
'..2.2..2.2..|..22222222..|.1222222221.|.1211111121.|.1123113211.|..12211221..|.2212222122.|221122221122|21.122221.12|2.21211212.2|.22.2112.22.|22.22..22.22',
'.....22.....|...22112....|.2112111121.|.1123113211.|211121121112|112212212211|112112211211|121122112121|21.111111.12|...211112...|..112..211..|.1122..2211.',
'2..........2|22..2..2..22|122.1221.221|122211112221|.1223113221.|.1122222211.|..11211211..|...121121...|....1221....|.....12.....|....21......|...22.......',
'.....22.....|....1221....|...121121...|..12111121..|..11311311..|...121121...|.2221221222.|.1122112211.|211121121112|...122221...|..12211221..|.1111..1111.',
'.....22.....|....221.....|...111111...|..12222221..|..11111111.3|..12311321.3|...111111..3|.12221122213|.11112211122|.121111121.2|..111..111..|..122..221..'
].map(split)
function sprite(''').replace('let a=bodies[t];x=R(x-4*z);y=R(y-4*z','let a=t===4?beasts[g.c]:bodies[t];if(t===4)z=4;x=R(x-a[0].length*z/2);y=R(y-a.length*z/2').replace('k<8;k++','k<a[j].length;k++')
s=s.replace('circle(x+13,y+12,9', '''if(u.l>=4){for(let sign of [-1,1]){let dx=sign*(u.a?16:10);line({x:x+dx,y:y-9},{x:x+dx+sign*3,y:y-16},colors[u.k],3)}}
if(u.l>=7)for(let i=0;i<3;i++){let a=g.t*2+i*2.094;circle(x+22*Math.cos(a),y+22*Math.sin(a),3,u.b?'#dcffff':'#ffd584')}
circle(x+13,y+12,9''')
s=s.replace('if(g.phase){let b=g.mon.find','''if(g.phase&&g.c==1&&g.clock%9>7){for(let i=0;i<35;i++)rect((i*73+g.t*120)%480-80,240+i*3,96,4,'#e3b57199')}
if(g.phase){let b=g.mon.find''')
s=s.replace('let p=$(\x27#panel\x27),s=p.innerHTML;stats();','').replace('g.charge=Math.min(100,g.charge+6)','g.charge=Math.min(100,g.charge+6)')
s=s.replace('if(g.active)s+=','if(g.active)s+=').replace('if(g.D){rect(199','if(g.D){rect(199')
s=s.replace('class="info">\x27+(g.phase?', 'class="info">\x27+(g.phase?')
s=s.replace("if(!p)s=","if(!p)s=").replace("if(!D)s+='<div class=\"chips\">'","if(!D)s+='<div class=\"chips\">'")
s=s.replace("if(!D&&[3,6].includes(u.l))s+=", "if(!D&&[3,6].includes(u.l))s+='</div><small>'+(u.l==3?'Kraft +38 % Schaden · Fernsicht +38 Reichweite':'Zorn +60 % Schaden · Echo trifft ein zweites Ziel')+'</small><div class=\"row\">'+")
s=s.replace("if(!g.D)a.mana+=", "if(!g.D)a.mana+=").replace("if(m.obj&&!g.c)", "if(m.boss)ping(920);if(m.obj&&!g.c)")
s=s.replace("btn('Zurück','dlg.close()')+btn(i%10", "btn('Zurück',g?.end?'world()':'dlg.close()')+btn(i%10")
s=s.replace('if(g?.end)e.preventDefault()', 'if(g?.end){e.preventDefault();world()}')
open(p,'w').write(s)
