// Ortsdetails in Bildkoordinaten (240 × 300), unter Wegen und Einheiten.
function earlyScenery(){
  if(g.D || g.i<0 || g.i>=20)return
  const h=ctx,t=g.t,{sin,cos,PI}=Math, tau=2*PI
  const sun='#ffbf4c', jade='#47ffbd', water='#80f6ff', violet='#cf78ff'
  h.save()
  h.scale(400/240,500/300)
  h.lineCap='round'
  h.globalAlpha*=g.active?.68:.94
  function stroke(col,w){
    h.strokeStyle=col;h.lineWidth=w;h.stroke()
  }
  function shine(x,y,r,col){
    const light=h.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,col+'ec');light.addColorStop(.33,col+'70');light.addColorStop(1,col+'00')
    h.fillStyle=light;h.fillRect(x-r,y-r,r*2,r*2)
  }
  function gem(x,y,r,col){
    const k=.58+.42*cos(2*t+x)
    shine(x,y,r*(1+k*.6),col)
    h.save();h.translate(x,y);h.rotate(.17*sin(t+x))
    const s=r*(.25+.4*k)
    h.beginPath();h.moveTo(0,-s);h.lineTo(.65,-.6);h.lineTo(.65*s,0)
    h.lineTo(.65,.6);h.lineTo(0,s);h.lineTo(-.65,.6);h.lineTo(-.65*s,0);h.lineTo(-.65,-.6)
    h.closePath();h.fillStyle='#fffee6dc';h.fill();h.restore()
  }
  function pool(x,y,w,d){
    for(let j=0;j<12;j++){
      const a=t*1.6+j*2.4, dy=(j-5.5)/6
      const u=x+w*(.59*sin(j*27)+.14*sin(a))*Math.sqrt(1-dy*dy),v=y+dy*d
      h.save();h.globalAlpha*=.38+.35*sin(a)
      h.beginPath();h.moveTo(u-3,v);h.quadraticCurveTo(u,v-1,u+4+2*cos(a),v)
      stroke('#dfffff',j%3?.55:1);h.restore()
    }
    for(let j=0;j<2;j++){
      const f=(t*.42+j*.5+x*.03)%1
      h.save();h.globalAlpha*=1-f;h.beginPath()
      h.ellipse(x,y,w*.76*f,d*.28*f,0,.2,5.9);stroke('#cfffff',.75);h.restore()
    }
  }
  function fall(x,y,l){
    for(let j=0;j<7;j++){
      const a=(t*1.3+j*.37)%1,u=x+sin(j*3.4)*3.2,v=y+l*a
      h.beginPath();h.moveTo(u,v);h.lineTo(u+.35,v+l*.17);stroke('#e6ffffa0',.7)
    }
    shine(x,y+l,8+sin(t*3),water)
    pool(x,y+l+2,10,4)
  }
  function torch(x,y){
    const f=sin(t*8+x)+.45*sin(t*11+y)
    shine(x,y,9+f,sun)
    h.beginPath();h.moveTo(x,y+1);h.quadraticCurveTo(x-3,y,x+.85*f,y-4-f)
    h.quadraticCurveTo(x+2,y-1,x,y+1);h.fillStyle='#fff4a8';h.fill()
    for(let j=0;j<3;j++){
      const a=(t*.62+j*.33+x*.17)%1
      h.fillStyle='#ffcf70';h.fillRect(x+sin(a*6+x)*a*3,y-3-a*10,1-a,1.3-a)
    }
  }
  function gust(x,y,w,col){
    for(let j=0;j<6;j++){
      const a=(t*.21+j*.367)%1,u=x+a*w,v=y+sin(j*17)*6-4*sin(PI*a)
      h.save();h.globalAlpha*=sin(a*PI)*.7
      h.beginPath();h.moveTo(u,v);h.quadraticCurveTo(u+5,v-1,u+10,v+sin(t+j));stroke(col,.65)
      h.restore()
    }
  }
  function leaves(x,y,col){
    for(let j=0;j<5;j++){
      const a=(t*.14+j*.218)%1
      h.save();h.translate(x+13*sin(8*a+j)+6*sin(j*6.5),y+52*a)
      h.rotate(5*a+sin(t+j));h.scale(.45+.4*sin(4*t+j),1)
      h.globalAlpha*=sin(a*PI)
      h.beginPath();h.moveTo(0,-3);h.quadraticCurveTo(3,0,0,3);h.quadraticCurveTo(-3,0,0,-3)
      h.fillStyle=col;h.fill();h.beginPath();h.moveTo(0,-2);h.lineTo(0,2);stroke('#fff3bc',.45)
      h.restore()
    }
  }
  function rays(x,y,r,col){
    h.save();h.translate(x,y);h.rotate(.12*t)
    for(let j=0;j<12;j++){
      h.rotate(PI/6);h.beginPath();h.moveTo(-.85,r*.42);h.lineTo(0,r*(1+.1*sin(t*2+j)));h.lineTo(.85,r*.42)
      h.fillStyle=col+'aa';h.fill()
    }
    h.restore();gem(x,y,r*.54,col)
  }
  switch(g.i){
    case 0: pool(45,236,21,10);pool(188,271,25,11);leaves(25,34,'#fab548');break
    case 1: pool(75,228,27,11);pool(184,52,16,12);torch(110,20);torch(145,20);break
    case 2: leaves(26,42,'#e7b448');leaves(209,152,'#b7d93d');gem(113,12,10,sun);break
    case 3: fall(66,93,26);fall(181,74,28);leaves(37,149,'#8dc94e');break
    case 4: fall(35,21,46);fall(209,37,44);fall(120,25,10);gem(120,14,9,jade);break
    case 5: torch(29,43);torch(44,23);torch(206,39);torch(47,271);torch(233,250);leaves(188,155,'#e9b64e');break
    case 6: rays(120,26,17,sun);gem(72,73,6,jade);gem(168,73,6,jade);leaves(19,163,'#9bca41');break
    case 7: rays(124,14,24,jade);gem(125,64,10,jade);fall(38,88,21);gem(225,153,7,jade);break
    case 8: pool(120,149,22,10);gem(120,128,13,jade);gem(115,40,7,jade);gem(129,40,7,jade);break
    case 9: gem(25,14,11,violet);gem(231,148,13,violet);gem(111,289,17,violet);gem(129,29,10,jade);break
    case 10: gust(10,95,43,'#ffe6b7');gust(135,144,74,'#ffdea3');gust(15,255,42,'#ffe4b2');break
    case 11: pool(120,147,16,25);fall(120,123,15);gem(49,10,6,sun);gem(22,231,7,sun);leaves(172,216,'#fc749f');break
    case 12: torch(59,221);torch(94,205);torch(162,248);torch(198,248);torch(147,131);torch(84,39);break
    case 13: fall(61,37,25);fall(181,32,28);fall(134,93,12);pool(124,152,34,32);leaves(71,112,'#fe94b7');break
    case 14: gem(145,20,12,sun);gust(12,104,43,'#ffc690');gust(136,241,61,'#ffc690');break
    case 15: gust(53,110,72,'#ffc18a');gust(8,216,47,'#ffd092');pool(202,160,9,13);pool(197,222,11,13);break
    case 16: pool(86,137,19,32);pool(150,124,19,31);gem(49,123,8,water);gem(167,82,8,water);gem(171,170,7,water);break
    case 17: rays(120,16,32,sun);fall(31,71,22);fall(210,71,22);fall(120,168,18);pool(120,199,15,12);break
    case 18: rays(120,150,22,sun);torch(92,111);torch(148,111);torch(92,231);torch(148,231);pool(120,202,5,21);break
    case 19: rays(159,12,18,violet);gem(123,19,7,violet);torch(97,64);torch(152,64);gem(47,277,11,violet);gem(228,202,10,violet);break
  }
  h.restore()
}
