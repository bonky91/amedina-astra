p='game.js'
s=open(p).read().replace("speed:g.paths[0].len/48","speed:g.paths[0].len/(g.c===6?60:48)").replace("mount(state)}","if(i===39)state.team[0].mana=240;mount(state)}",1)
s=s.replace('if(d>=38**2','if(d>=(D&&priority?32:38)**2').replace('if(x<21||x>(D?178:379)||y<21||y>479)','if(x<21||x>(D?178:379)||y<21||y>(D?440:479)||D&&Math.hypot(x-200,y-250)<46)').replace('paths.push(shape(a,false)','a=a.map((v,j)=>j%2?Math.min(v,220):v);paths.push(shape(a,false)')
s=s.replace('if(!j||g.D)','if(!j||g.D||g.i===27)').replace("if(!g.active||g.D){h.strokeStyle=col+'5c';h.lineWidth=2;h.stroke()}","""if(!g.active||g.D||g.guide){h.strokeStyle=g.guide?'#0c1827ac':col+'52';h.lineWidth=g.guide?12:2;h.stroke();if(g.guide){h.strokeStyle=col;h.lineWidth=2;h.stroke()}}""")
s=s.replace("btn('Hilfe','help()')","btn('Lane','g.guide=!g.guide;this.classList.toggle(\\'on\\',g.guide)')+btn('Hilfe','help()')")
s=s.replace("class=\"pane\" style=\"max-width:560px;margin:auto\">","class=\"grid\"><div id=\"arenaPreview\" class=\"map\"></div><div class=\"pane\">")
s=s.replace('id="opp"', 'id="opp" onchange="arenaPreview(this.value-1)"')
s=s.replace("""+')','gold')+'</div>')}
function mark""","""+')','gold')+'</div></div>');arenaPreview(i<0?0:Math.floor(i/10))}
function arenaPreview(c){let a=$('#arenaPreview');a.style.backgroundImage='url('+art[17+10*c]+')';a.innerHTML='<div style="position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#05131cf5);padding:50px 18px 16px;text-align:center"><div class="tag">'+realms[c]+'</div><h2>'+courts[c]+'</h2>'+perks[c]+'</div>'}
function mark""")
s=s.replace('if(!g.D&&!','if(!g.D&&!')
s=s.replace("if(g.i==39){h.strokeStyle", "if(g.i==39){h.strokeStyle")
s=s.replace('g.i%10==9&&g.w==g.max','g.i%10==9&&g.w==g.max')
s=s.replace('Einkommen +\'+a.income+\' ◆ · KI ', 'KI ')
s=s.replace('Späher 15','Späher · 15').replace('Koloss 25','Koloss · 25')
s=s.replace('if(!m.obj&&!m.boss&&!m.fake&&cameo','if(m.boss&&g.c===0&&atlas[5]?.naturalWidth){let pic=atlas[5],sx=Math.floor(g.t*4)%4*225;ctx.save();ctx.globalCompositeOperation="screen";ctx.drawImage(pic,sx,50,225,330,x-32,y-53,64,92);ctx.restore()}else if(!m.obj&&!m.boss&&!m.fake&&cameo')
s=s.replace("if(m.boss)textAt('♛',x,y-34","if(m.boss)textAt('♛',x,y-37")
s=s.replace('if(!g.D)a.mana+=','if(!g.D)a.mana+=')
s=s.replace('if(!g.active){if(g.D){','if(!g.active){if(g.D){')
s=s.replace('if(i>save.open)return;', 'if(i>save.open)return;')
open(p,'w').write(s)
