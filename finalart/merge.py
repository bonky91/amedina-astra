from pathlib import Path
src=Path('phase1/Amedina')
out=Path('finalart/Amedina')
s=(src/'game.js').read_text().replace('0.17.0','0.18.0')
s=s.replace('if(g.i>=20)shoreBase(rand)','if(g.i>=20){shoreBase(rand);groundFinish(rand)}').replace(' ctx=old;return canvas',' crossingFinish();ctx=old;return canvas')
s=s.replace('if(g.i<20)earlyScenery();else if(g.i<30)coastalLights();else lateScenery()', 'if(g.i<20){earlyScenery();firstFinish()}else{if(g.i<30)coastalLights();else lateScenery();placeMotion()}')
s=s.replace('if(!sea&&![58,59].includes(i))','if(!sea&&[25,30,31,32,34,35,36,37,38,39,42,44,45,47,49,60,62,63,64,68].includes(i))')
s=s.replace('[20,22,23,28,29,33,53]', '[20,22,23,24,28,29,33,40,43,53,65]')
s=s.replace("if(g.i===22){deep=", """if(g.i===69){deep='#231718';edge='#76362a';base='#645353';shine='#ff9062'}
 if(g.i===65){deep='#221136';edge='#754d87';base='#ac8ec6';shine='#ead5ff'}
 if(g.i===22){deep=""")
s=s.replace("if(g.i===22){rim=", """if(g.i===69){rim='#972f26';a='#ffb374'}
 if(g.i===22){rim=""")
s=s.replace('p=g.pads.find(p=>!p.s&&dist(v,p)<31)','p=g.pads.filter(p=>!p.s&&dist(v,p)<31).sort((a,b)=>dist(v,a)-dist(v,b))[0]')
s=s.replace('while(index<ordered.length)podium(ordered[index++],sel);newField();arch();','while(index<ordered.length)podium(ordered[index++],sel);newField();').replace("let sel=g.pads[g.sel];if(sel){let r=range", "arch();let sel=g.pads[g.sel];if(sel){let r=range")
s=s.replace('home();requestAnimationFrame(frame)','\n'.join(Path('finalart/'+f+'.js').read_text() for f in ['first','detail','bridges'])+'\nhome();requestAnimationFrame(frame)')
(out/'game.js').write_text(s)
t=(src/'template.html').read_text().replace('min(56vw,74dvh) minmax(290px,370px)','min(56vw,74dvh,calc(100% - 306px)) minmax(290px,370px)').replace('74dvh 1fr','min(74dvh,49%) minmax(0,1fr)')
t=t.replace('</style>', '.grid>.pane .row{flex-wrap:wrap}.grid>canvas{min-width:0}body{grid-template-columns:minmax(0,1fr)}main{justify-self:center}</style>',1)
(out/'template.html').write_text(t)
s=s.replace("""rect(120,286,160,20,'#251422d0');textAt('Sandsturm in '+Math.ceil(7-g.clock%9)+' s',200,296,'#ffd583',13)""","").replace("""'Glyphe · '+el[Math.floor(g.clock/6)%2]""","""'Glyphe · '+el[Math.floor(g.clock/6)%2]+(g.active&&g.phase&&g.clock%9>5&&g.clock%9<=7&&!qOn()?'   |   Sandsturm in '+Math.ceil(7-g.clock%9)+' s':'')""")
(out/'game.js').write_text(s)
s=s.replace("if(!sea&&[25","if(!sea&&[25").replace("if(sea){\n  for(let path", """const wet=(x,y)=>i===24?(y>144&&y<261):i===43?(y>158&&y<244):i===40?(x<95||x>266&&y<212):true
 if(sea){
  for(let path""").replace("const {x,y}=pos(path,d)\n   oval","const {x,y}=pos(path,d)\n   if(!wet(x,y))continue\n   oval").replace("if(sea){\n   for(let n=-2","if(sea&&wet(x,y)){\n   for(let n=-2")
s=s.replace("['falls',13,99,377,117,91,32,269,36]","['falls',38,128,85,128,379,265]").replace("['hearth',119,32,232,26,307,58]","['hearth',56,87,162,94,320,322]").replace("['gate',34,53,132,52,268,52,365,54]","['gate',32,72,200,45,366,72]").replace("['mist',17,103,319,56]","['mist',40,108,282,37]").replace("['pool',154,30,244,36]","['pool',40,78,346,402]").replace("['ember',207,43,68,64,348,69]","['ember',207,64,62,115,342,112]")
s=s.replace("kind==='pool'?53+j%4*10","kind==='pool'?143+j%7*35")
s=s.replace("if([26,46].includes(i))", "if([26,41,46].includes(i))")
s=s.replace('if(i===20||i===60',"""if([25,30,32,34,37,42,44,47,48,50,51,52,54,55,56,57,60,61,64,66,67].includes(i)){
  for(const p of g.pads){
   let q=nearestPoint(p,g.paths),len=dist(p,q)
   h.save();h.translate(p.x,p.y);h.rotate(Math.atan2(q.y-p.y,q.x-p.x))
   const sky=g.c===4,gold=g.c===5,night=g.c===6
   for(let d=20;d<len-13;d+=6){
    rect(d,-7,5.7,14,'#110f1db3');rect(d,-6,5,12,sky?'#dccdb4':night?'#5c5263':gold?'#b68c63':'#94a3b4')
    rect(d,-6,.8,11,night?'#9990a3':'#ffebc5')
   }
   h.restore()
  }
 }
 if(i===20||i===60""")
(out/'game.js').write_text(s)
s=s.replace("['clock',215,56,71,34,343,34]","['star',203,65,112,64,298,64]").replace("['river',321,136,369,390]","['river',190,78,324,74]").replace("kind==='river'?320+j%6*7","kind==='river'?386-j%4*6-(j>10?20:0)").replace("['hearth',90,108,159,61]","['star',82,42,159,61]")
s=s.replace('if(i===22){\n  // Landing',"""if(i===52){
  h.save();h.translate(75,0);h.rotate(.055)
  for(let z=70;z<520;z+=12){
   rect(-15,z,30,5,'#493122');rect(-15,z,30,1,'#c59b63')
  }
  for(const s of [-1,1]){
   rect(s*10-2,70,4,448,'#453a30');rect(s*10,70,1.4,448,'#bcac87')
  }
  h.restore()
 }
 if(i===56||i===48){
  for(let x=45;x<375;x+=46)for(let y=94;y<445;y+=52){
   const p={x,y}
   if(dist(p,nearestPoint(p,g.paths))<52||g.pads.some(q=>dist(p,q)<54)||dist(p,{x:200,y:250})<45)continue
   oval(x,y+3,23,17,'#16280ea8');oval(x,y,22,17,'#a9b749');oval(x,y,19,14,'#323e12')
   for(let n=0;n<40;n++){
    let a=rand()*6.28,r=rand()*16,u=x+r*Math.cos(a),v=y+r*.71*Math.sin(a)
    circle(u,v,3,n%3?'#466210':'#839b24')
    if(n%2)circle(u,v-1,1.7,n%5?'#ea6682':'#fff4cd')
   }
  }
 }
 if(i===22){
  // Landing""")
s=s.replace('if(i===20||i===60||i===37||i===47)', 'if(i===20||i===60||i===37||i===47)')
(out/'game.js').write_text(s)
s=s.replace("['hearth',65,78,145,38,227,49]","['hearth',117,122,337,174]").replace("['hearth',17,39,86,36]","['hearth',162,100,248,99,201,29]").replace("['hearth',173,70,234,70]","['hearth',65,108,222,60]")
s=s.replace("for(let x=45;x<375;x+=46)for(let y=94;y<445;y+=52)","for(let x=61;x<375;x+=92)for(let y=101;y<445;y+=72)").replace("22,17,'#a9b749'","22,17,'#677638'").replace("19,14,'#323e12'","20,15,'#293812'")
s=s.replace('if(i===52){\n  h.save()',"""if(i===51){
  h.save()
  h.beginPath();h.moveTo(52,249);h.bezierCurveTo(58,149,132,147,189,84)
  for(const [w,c] of [[17,'#432a22a1'],[14,'#dbad6c90'],[11,'#44353166']]){
   h.strokeStyle=c;h.lineWidth=w;h.stroke()
  }
  h.restore()
 }
 if(i===52){
  h.save()""")
(out/'game.js').write_text(s)
a=s.index(' if(i===51){\n  h.save()')
b=s.index(' if(i===52){\n  h.save()',a)
s=s[:a]+""" if(i===51){
  for(const [x,y] of [[35,218],[70,218],[101,73],[212,75]]){
   oval(x+2,y+5,6,3,'#201929a0')
   rect(x-1.6,y-12,3.2,18,'#38241a')
   rect(x-4,y-15,8,8,'#31221c')
   rect(x-3,y-14,6,6,'#ffd57d')
   poly([x-6,y-15,x,y-20,x+6,y-15],'#714731','#3c2616')
   aura(x,y-11,13,'#ffaa30')
  }
 }
 if(i===36){
  for(let p of g.pads){
   let q=nearestPoint(p,g.paths)
   line({x:p.x,y:p.y+6},q,'#152637c4',19);line(p,q,'#5e7d91',16);line(p,q,'#b3cfe0',12)
   for(let j=0;j<7;j++){
    const x=p.x+(j-3)*6,y=p.y+13
    poly([x-4,y,x+4,y,x+2,y+9+(j*13%17)],j%2?'#baebff':'#72a2c6','#20345288')
   }
  }
 }
"""+s[b:]
(out/'game.js').write_text(s)
