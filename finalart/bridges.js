// The apparent crossings are shared nodes. Keep the centre of each merge open.
function crossingFinish(){
 const {i,paths}=g
 if(![23,24,27,44,63,67].includes(i))return
 const h=ctx
 h.save()
 h.lineJoin=h.lineCap='round'
 function at(p,d,w=0,dy=0){
   const a=pos(p,d-5),b=pos(p,d+5),q=pos(p,d),r=Math.hypot(b.x-a.x,b.y-a.y)||1
   return {x:q.x-w*(b.y-a.y)/r,y:q.y+w*(b.x-a.x)/r+dy}
 }
 function band(p,a,b,w,dy,size,color){
   h.beginPath()
   for(let j=0,n=Math.ceil((b-a)/2);j<=n;j++){
     let u=at(p,a+(b-a)*j/n,w,dy)
     h.lineTo(u.x,u.y)
   }
   h.lineWidth=size;h.strokeStyle=color;h.stroke()
 }
 function rail(p,a,b,side,wood){
   const deep=wood?'#28170e':'#171225',edge=wood?'#ab6030':'#665979',gold=wood?'#ffe5ac':'#dfbb88'
   const w=side*14
   band(p,a,b,w,6,6,'#04031388')
   band(p,a,b,w,3,4,deep)
   band(p,a,b,w,1,3,edge)
   const steps=Math.ceil((b-a)/17)
   for(let j=0;j<=steps;j++){
     let d=a+(b-a)*j/steps,u=at(p,d,w,3),v=at(p,d,w,-6)
     line(u,v,deep,5);line(u,v,edge,2.7)
   }
   band(p,a,b,w,-4,3.8,deep)
   band(p,a,b,w,-4.8,1.4,gold)
   for(let j=0;j<=steps;j++){
     let v=at(p,a+(b-a)*j/steps,w,-6)
     circle(v.x,v.y,2.8,deep);circle(v.x,v.y-.6,1.9,gold);circle(v.x,v.y-.4,1,edge)
   }
 }
 if(i===23||i===24){
   for(let p of paths){
     const {to,ch}=p.legs[1]
     // Outer edges continue around the join. The inner rails stop before it.
     rail(p,to-68,to-29,ch?1:-1,true)
     rail(p,to-64,to-45,ch?-1:1,true)
   }
   const p=paths[0],d=p.legs[1].to
   for(let s of [-1,1])rail(p,d+17,d+61,s,true)
 }else if(i===27||i===44){
   const star=i===44,p=paths[star?2:1],leg=p.legs[1],a=leg.from+21,b=leg.to-21
   for(let s of [-1,1]){
     let w=s*8
     band(p,a,b,w,0,4.2,star?'#523561':'#12375b')
     band(p,a,b,w,0,2.5,star?'#9168b3':'#1c95d4')
     for(let d=a+4;d<b;d+=star?18:10){
       let v=at(p,d,w)
       if(star){
         h.save();h.translate(v.x,v.y)
         h.beginPath()
         for(let j=0;j<8;j++){
           let r=j%2?1.3:4.2
           h.lineTo(r*Math.cos(j*Math.PI/4),r*Math.sin(j*Math.PI/4))
         }
         h.closePath();h.fillStyle='#ffefb3';h.fill();h.restore()
       }else{
         band(p,d-3,d+3,w,0,1.4,'#a5efff')
         circle(v.x,v.y,1.3,'#ecffff')
       }
     }
   }
 }else{
   const p=paths[0],a=p.legs[1].to,b=p.legs[2].from
   // The two stages can be combined freely. Mark each arm independently.
   for(let n of [1,2])for(let ch of [0,1]){
     const route=paths.find(r=>r.legs[n].ch===ch),leg=route.legs[n]
     let d=n===1?leg.to-36:leg.from+32
     for(let s of [-1,1]){
       band(route,d-10,d+10,11*s,0,4,'#121222')
       band(route,d-9,d+9,11*s,0,1.8,tints[ch])
       let v=at(route,d,11*s)
       circle(v.x,v.y,2.7,'#141429');circle(v.x,v.y,1.7,tints[ch])
     }
   }
   if(i===63){
     for(let s of [-1,1])rail(p,a+10,b-11,s,false)
   }
   // A narrow masonry vault across the shared section. Keep its opening transparent.
   const q=at(p,(a+b)/2),u=at(p,a),v=at(p,b)
   h.translate(q.x,q.y)
   h.rotate(Math.atan2(v.y-u.y,v.x-u.x)+Math.PI/2)
   for(let j=0;j<4;j++)rect(-17,-6+j*2,34,14,'#03031639')
   for(let s of [-1,1]){
     rect(s*16-4,-10,8,21,'#100d1c')
     rect(s*16-3,-9,6,16,'#685775')
     for(let y of [-8,-1,6]){
       rect(s*16-5,y,10,3,'#291e38')
       rect(s*16-5,y,10,1,'#c7af91')
     }
   }
   h.scale(1,.64)
   function arch(r,c,w,a=Math.PI,b=2*Math.PI){
     h.beginPath();h.arc(0,0,r,a,b);h.strokeStyle=c;h.lineWidth=w;h.stroke()
   }
   h.lineCap='butt'
   arch(16,'#0e0b1c',10)
   for(let j=0;j<11;j++){
     const a=Math.PI+j*Math.PI/11,b=a+Math.PI/11-.034
     arch(16,j===5?'#bc9163':j%2?'#766580':'#534964',7,a,b)
     arch(19,'#ebd1af',1.25,a,b)
   }
   h.scale(1,1/.64)
   circle(0,-10,3.4,'#22182d');circle(0,-10,2.4,'#ffe8ae');circle(0,-10,1.65,'#bf87fa')
 }
 h.restore()
}
