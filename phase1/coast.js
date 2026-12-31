// Fixed scenery is baked once into the transparent board, beneath moving units.
function shoreBase(rand){
 const h=ctx,i=g.i,sea=[20,22,23,28,29,33,53].includes(i)
 const frost=g.c===3||i===49||i===68,rock=g.c===6
 h.save()
 h.lineJoin=h.lineCap='round'
 for(let path of g.paths){
  for(const [w,col] of [[54,'#03112018'],[45,'#0311202d'],[38,'#03112044']]){
   h.beginPath()
   for(let p of path.points)h.lineTo(p.x-2,p.y+(sea?12:5))
   h.strokeStyle=col;h.lineWidth=w;h.stroke()
  }
 }
 if(!sea&&![58,59].includes(i)){
  for(let k=0;k<155;k++){
   let x=rand()*400,y=64+rand()*432,p={x,y},d=dist(p,nearestPoint(p,g.paths))
   if(d<20||d>54||g.pads.some(q=>dist(q,p)<26))continue
   let size=2+rand()*4
   oval(x,y+1,size*1.6,size*.52,'#06101a52')
   if(frost||rock){
    let high=frost?'#f7ffff':'#ab8fb4',mid=frost?'#9dbeda':'#564767'
    for(let n=0;n<3;n++){
     let X=x+n*size*.7,Y=y+rand()*3,r=size*(1-n*.21)
     poly([X-r,Y,X-r*.6,Y-r,X+r*.2,Y-r*1.4,X+r,Y,X,Y+r*.28],mid)
     poly([X-r,Y,X-r*.6,Y-r,X+r*.2,Y-r*1.4,X+r*.6,Y-r*.7,X,Y-r*.46],high)
    }
   }else{
    for(let n=-3;n<=3;n++){
     let X=x+n*size*.52,Y=y-(.6+rand())*size
     poly([x-1,y,X,Y,x+1,y+1],n%2?'#405021':'#869739')
     if(rand()<.24)circle(X,Y,.7+rand(),g.c===5?'#ff9b72':g.c===4?'#ffe3ef':'#ffc856')
    }
   }
  }
 }
 if(sea){
  for(let path of g.paths)for(let d=0;d<path.len;d+=40){
   const {x,y}=pos(path,d)
   oval(x,y+24,21,6,'#01273881')
   for(let s of [-1,1]){
    let X=x+10*s
    rect(X-5,y,10,23,'#49464a');rect(X,y,4,22,'#ac8660');rect(X+3,y,1,21,'#ffe9b8')
    rect(X-6,y+20,12,3,'#696058')
    for(let n=0;n<12;n++)oval(X+rand()*17-8,y+22+rand()*3,rand()*3,.58,'#b3fffd9c')
   }
  }
 }
 for(const p of g.pads){
  let {x,y}=p
  oval(x-2,y+9,29,16,'#07142461')
  if(sea){
   for(let n=-2;n<=2;n++){
    let X=x+n*9,Y=y+24-n*n*1.6
    rect(X-4,y,8,Y-y,'#494552');rect(X+1,y,3,Y-y,'#c7a77b')
    rect(X-4,Y,9,2,'#b58b54')
    for(let j=0;j<8;j++)oval(X+rand()*11-6,Y+rand()*3,rand()*4,.5,'#c3ffffb5')
   }
  }
 }
 h.restore()
}
function coastalLights(){
 const h=ctx,t=g.t,i=g.i
 h.save()
 if(i===22){
  // The lens sits at (80,18) in the illustration. Keep the beam over the horizon.
  h.save();h.translate(80,18);h.rotate(.095+.084*Math.sin(t*.85))
  const beam=h.createLinearGradient(0,0,292,0)
  beam.addColorStop(0,'#fff8cbdc');beam.addColorStop(.38,'#ffcb6852');beam.addColorStop(1,'#ffbd5200')
  poly([0,-2,292,-28,292,27,0,2],beam);h.restore()
  aura(80,18,17+5*Math.sin(t*1.7),'#ffb62b');oval(80,18,5,2,'#fffde4')
 }
 if([20,21,22,23,28,29].includes(i)){
  for(const p of g.pads){
   let a=t*1.65+p.x
   h.beginPath();h.ellipse(p.x,p.y+(i===21?13:18),26+2*Math.cos(a),10,0,.24+.19*Math.sin(a),2.88)
   h.strokeStyle='#c1ffff83';h.lineWidth=.85;h.stroke()
  }
 }
 for(let path of g.paths){
  let p=path.points[0]
  for(let k=0;k<3;k++){
   let u=(t*.55+k/3)%1
   h.globalAlpha=.84*(1-u)
   h.beginPath();h.ellipse(p.x,p.y+6,15+u*18,9+u*11,0,0,Math.PI*2)
   h.strokeStyle='#97fcff';h.lineWidth=1.6;h.stroke()
  }
 }
 h.globalAlpha=1
 if(i===29){
  for(let j=0;j<5;j++){
   let a=j*Math.PI*.4-t*.36
   h.beginPath();h.arc(200,245,48+j*15,a,a+1.6);h.strokeStyle='#c8ffff55';h.lineWidth=1;h.stroke()
  }
 }
 if([24,25,26,27].includes(i)){
  for(let n=0;n<14;n++){
   let x=(n*89+t*8)%420-10,y=(n*113+Math.sin(t+n)*6)%494
   h.save();h.translate(x,y);h.rotate(n+t*.8);oval(0,0,2.4,1,i===27?'#8cefffc2':'#ffe6aabb');h.restore()
  }
 }
 h.restore()
}
