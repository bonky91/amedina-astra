// Fixed details are drawn once when the map is mounted.
function groundFinish(rand){
 const h=ctx,i=g.i,tau=Math.PI*2
 h.save()
 function crest(x,y,r,tone,n){
  h.save();h.translate(x,y);h.scale(1,.79)
  circle(0,0,r,'#08133180')
  for(const [w,c] of [[r,tone],[r-3,'#ffffff82'],[r-9,tone]])circle(0,0,w,c,1)
  for(let j=0;j<n;j++){
   h.rotate(tau/n)
   poly([-5,-r+10,0,-r+2,5,-r+10,0,-r*.46],tone,'#221e396b')
   poly([0,-r+3,4,-r+10,0,-r*.46],'#16213686')
   rect(-.6,-r+3,1.2,5,'#fffada')
  }
  h.restore()
 }
 if(i===22){
  // Landing stairs up to the lantern keeper's island.
  for(let j=0;j<12;j++){
   const x=82+j*.91,y=66+j*3
   rect(x-9,y,18,4,'#544039');rect(x-9,y,18,2,'#d9b786');rect(x-9,y,18,.8,'#fff2c9')
   for(let s of [-1,1])rect(x+s*9-1,y-2,2,5,'#bf9057')
  }
 }
 if(i===31||i===38||i===68||i===36){
  for(const p of g.pads)for(let k=0;k<4;k++){
   let a=k*tau/4+rand(),x=p.x,y=p.y
   for(let j=0;j<7;j++){
    const q={x:x+Math.cos(a)*(5+rand()*5),y:y+Math.sin(a)*(4+rand()*4)}
    line({x,y},q,'#10314a86',1.8-j*.2)
    line({x:x-.7,y:y-1},{x:q.x-.7,y:q.y-1},'#e2ffffbd',.85)
    x=q.x;y=q.y;a+=rand()*1.5-.75
   }
  }
 }
 if(i===38||i===68)crest(200,250,51,i===38?'#cdf8ff':'#c5c6e2',i===38?12:7)
 if(i===39)crest(196,243,54,'#deb3ff',12)
 if(i===45)crest(200,248,53,'#e4f8e299',8)
 if(i===20||i===60||i===37||i===47){
  for(let j=0;j<g.pads.length;j++){
   let {x,y}=g.pads[j]
   for(let s of [-1,1]){
    let u=x+s*20,v=y+9
    if(i===20){
     for(let k=0;k<14;k++){
      let a=u+rand()*11-5,b=a+rand()*12-6,c=v-rand()*19
      poly([a-1,v,b,c,a+1,v],k%2?'#8f9d43':'#5c712e')
      if(k%4===0)oval(b,c,1.1,3,'#bc8648')
     }
    }else{
     let color=i===37?'#b484ee':i===47?'#e4eeee':'#676075'
     for(let n=0;n<3;n++){
      let a=u+s*(n*5+1),b=v-rand()*11-5
      poly([a-4,v,a-3,b+2,a,b-3,a+3,b+1,a+4,v-2,a,v+1],color,'#272441')
      poly([a,v,a,b-3,a+3,b+1,a+4,v-2],'#24203f88')
      line({x:a-3,y:b+2},{x:a,y:b-3},'#fff7de',.9)
     }
    }
   }
  }
 }
 if([26,46].includes(i)){
  for(const p of g.pads){
   let q=nearestPoint(p,g.paths)
   line(p,q,'#22131d',14);line(p,q,'#bd8e56',11)
   let r=Math.atan2(q.y-p.y,q.x-p.x)
   h.save();h.translate(p.x,p.y);h.rotate(r)
   for(let d=0;d<dist(p,q);d+=5){rect(d,-5,1,10,'#573822');rect(d+1,-5,.75,10,'#e3bf78')}
   h.restore()
  }
 }
 h.restore()
}
function placeMotion(){
 const h=ctx,i=g.i,t=g.t
 h.save()
 if(i===42){
  h.translate(68,76);h.scale(1,.65);h.rotate(-t*.67)
  for(let j=0;j<4;j++){h.rotate(Math.PI/2);poly([-2,1,-7,57,3,56,1,1],'#22172832')}
 }
 if(i===45||i===39||i===68){
  h.translate(i===39?196:200,i===39?243:249);h.scale(1,.79)
  for(let j=0;j<4;j++){
   let a=t*.65+j*Math.PI/2
   h.beginPath();h.arc(0,0,49,a,a+.53);h.strokeStyle='#e2faff9f';h.lineWidth=1.5;h.stroke()
  }
 }
 if([24,26,40,43,65].includes(i)){
  for(let k=0;k<21;k++){
   let x=40+k*109%320,y=182+k*127%45
   if(i===40){x=k%2?30+k%7*9:315+k%8*8;y=k%2?280+k%5*11:100+k%5*12}
   if(i===43)y=183+k*127%19+x*.11
   if(i===26)x=190+Math.sin(k*7)*35
   h.globalAlpha=.35+.26*Math.sin(t*2.8+k)
   oval(x+Math.sin(t+k)*6,y,3+Math.sin(k+t)*2,.66,i===65?'#ebb6ff':'#edffff')
  }
 }
 h.restore()
}
