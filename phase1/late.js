// Light sources and accents in the 400 × 500 coordinate space of each painting.
// Positions stay fixed to the scenery even in the mirrored duels.
const lateAccents = [
 ['hearth',65,78,145,38,227,49], ['ice',73,118,338,372], ['hearth',17,39,86,36],
 ['sea',144,41,306,81], ['hearth',173,70,234,70], ['cave',47,77,215,59,358,67],
 ['aurora',161,24,237,19], ['storm',202,72,37,97,352,82], ['hearth',163,50,235,50,364,79],
 ['storm',201,37,61,83,345,82],
 ['breeze',47,43,99,15], ['breeze',335,62,199,26], ['mill',66,32],
 ['falls',13,99,377,117,91,32,269,36], ['star',121,58,208,31],
 ['spiral',214,37], ['breeze',198,83,267,30], ['star',208,75,129,43,277,46],
 ['petal',195,54,30,192,370,196], ['ice',76,84,321,82],
 ['petal',46,74,158,30], ['river',321,136,369,390], ['hearth',90,108,159,61],
 ['sea',78,127,269,371], ['petal',36,93,145,30], ['star',203,32,58,45,335,48],
 ['petal',207,51,17,163,381,159], ['clock',215,56,71,34,343,34],
 ['clock',202,39,54,38,344,38], ['clock',200,32,42,97,356,97],
 ['hearth',42,113,193,51,267,48,366,140], ['gate',208,76],
 ['mist',69,64,340,65], ['mist',17,103,319,56], ['hearth',119,32,232,26,307,58],
 ['pool',154,30,244,36], ['gate',137,30,271,31], ['gate',34,53,132,52,268,52,365,54],
 ['ice',72,78,206,43,341,78], ['ember',207,43,68,64,348,69]
]
function lateScenery(){
 const m=lateAccents[g.i-30]
 if(!m)return
 const h=ctx,t=g.t,kind=m[0],tau=Math.PI*2,{sin,cos}=Math
 const tint=({hearth:'#ff9e38',ice:'#a6eeff',sea:'#75e7ec',cave:'#31baff',aurora:'#48ffd0',storm:'#ce86ff',
 breeze:'#fffbd0',mill:'#ffeb96',falls:'#a0faff',star:'#fff5bf',spiral:'#6dffff',petal:'#ffc1bc',
 river:'#ffce7b',clock:'#ffbc47',gate:'#dc6dff',mist:'#b878f2',pool:'#df60ff',ember:'#ff3818'})[kind]
 h.save()
 h.globalCompositeOperation='screen'
 h.lineCap='round'
 h.strokeStyle=tint
 function arc(x,y,rx,ry,a,b,width,alpha){
   h.globalAlpha=alpha
   h.lineWidth=width
   h.beginPath()
   h.ellipse(x,y,rx,ry,0,a,b)
   h.stroke()
 }
 for(let k=1;k<m.length;k+=2){
   const x=m[k],y=m[k+1],fire=kind==='hearth'||kind==='ember',p=k*3+t
   h.globalAlpha=fire?.55+.12*sin(7*p)+.09*sin(11*p):.34+.16*sin(1.7*p)
   aura(x,y,fire?23:33,tint)
   if(fire||kind==='gate'||kind==='falls'){
     const fall=kind==='falls'
     for(let j=0;j<7;j++){
       const q=(t*(fall?.57:.21)+j*.618+k*.21)%1
       h.globalAlpha=sin(q*Math.PI)*.74
       oval(x+sin(j*3.4+k)*10+q*4*sin(p+j),y+(fall?1:-1)*q*(fall?35:26),.8,fall?3.4:1.55,tint)
     }
   }
   if(kind==='star'||kind==='clock'||kind==='ice'||kind==='cave'){
     const z=Math.max(0,cos(p*1.35))**6
     h.globalAlpha=z*.9
     oval(x,y,8,.65,'#fffde6')
     oval(x,y,.8,10,'#fffde6')
   }
 }
 const x=m[1],y=m[2]
 if(kind==='pool'||kind==='sea'||kind==='river'||kind==='ice'){
   for(let j=0;j<18;j++){
     let u=kind==='river'?320+j%6*7:kind==='pool'?122+j*9:56+(j*97)%290
     let v=kind==='pool'?53+j%4*10:kind==='river'?125+j*17:69+(j*57)%385
     arc(u+6*sin(t+j),v,9+4*sin(2*t+j),1.5,.4,2.9,1.05,.17+.16*sin(t*2+j))
   }
 }
 if(kind==='spiral'||kind==='clock'||kind==='mill'){
   let r=kind==='spiral'?29:kind==='mill'?21:13
   for(let j=0;j<4;j++){
     let a=j*tau/4+t*(kind==='mill'?-.67:kind==='clock'?.24:1.12)
     arc(x,y,r,r,a,a+.93,1.3,.46)
     h.globalAlpha=.87
     circle(x+r*cos(a),y+r*sin(a),1.3,'#fffdda')
   }
 }
 if(kind==='aurora'||kind==='storm'||kind==='mist'||kind==='cave'||kind==='ember'){
   h.save()
   h.scale(3.2,1)
   for(let j=0;j<7;j++){
     h.globalAlpha=.15+.06*sin(j+t)
     aura(9+j*18+sin(t*.38+j)*9,28+12*sin(t*.5+j)+(kind==='mist'?29:0),42,tint)
   }
   h.restore()
 }
 if(kind==='breeze'||kind==='mill'||kind==='falls'||kind==='star'||kind==='petal'){
   for(let j=0;j<12;j++){
     let u=(g.i*91+j*117+t*(9+j%4))%440-20
     let v=(j*173+t*(kind==='petal'?15:5))%530-15+8*sin(j+t)
     h.globalAlpha=.44+.24*sin(j+t)
     h.save()
     h.translate(u,v)
     h.rotate(.85*sin(j+t*1.4))
     oval(0,0,kind==='petal'?3:7,1+.65*cos(j+2*t),tint)
     h.restore()
   }
 }
 h.restore()
}
