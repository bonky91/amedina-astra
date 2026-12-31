from pathlib import Path
p=Path('game.js')
s=p.read_text()
a=s.index('rect(x-w/2-1,y-d-1');b=s.index('\n',a)
s=s[:a]+"""queueLife(m,x,y-d-1,w+2,m.captain?'#ffb842':'#fb788e')"""+s[b:]
a=s.index('let r=b?30:14*sz;rect');b=s.index('\n',a)
s=s[:a]+"""queueLife(m,x,y-21*sz-2,b?60:28*sz,'#ff786c')}"""+s[b:]
a=s.index(' let by=Math.max(g.phase');b=s.index('\nfunction assist',a)
s=s[:a]+""" queueLife(m,x,y-s*.8,26,m.s?'#64eeff':g.i===69?'#fff09a':'#ff8073')}"""+s[b:]
s=s.replace('function draw(){let h=ctx;',"""// One pass after the figures keeps neighbouring sprites from erasing health.
const lifeRows=[]
function queueLife(m,x,top,width,color){
 lifeRows.push({x,top,width,color,alpha:ctx.globalAlpha,ratio:Math.max(0,Math.min(1,m.hp/m.max))})
}
function paintLife(){
 const placed=[]
 ctx.save()
 for(const b of lifeRows){
  const limit=g.phase&&(g.i!==39||b.x>150)?32:2
  const bottom=g.D?460:493
  const top=Math.max(limit,Math.min(bottom,b.top))
  const fits=(y,w)=>{
   if(y<limit||y>bottom)return false
   for(const v of laneSigns.values())if(Math.abs(v.x-b.x)<w/2+12&&Math.abs(v.y-y-2.5)<14)return false
   for(const a of placed)if(Math.abs(a.y-y)<6&&Math.abs(a.x-b.x)<(a.w+w)/2+1)return false
   return true
  }
  let w=b.width,y=top,found=false
  for(const off of [0,-6,6,-12,12]){
   for(const size of [b.width,Math.min(15,b.width)]){
    if(fits(top+off,size)){w=size;y=top+off;found=true;break}
   }
   if(found)break
  }
  if(!found)w=Math.min(13,w)
  const x=Math.min(399-w/2,Math.max(1+w/2,b.x))
  placed.push({x,y,w})
  ctx.globalAlpha=b.alpha
  rect(x-w/2,y,w,5,'#090d18');rect(x-w/2+1,y+1,(w-2)*b.ratio,3,b.color)
 }
 ctx.restore()
 return placed
}
function draw(){lifeRows.length=0;let h=ctx;""").replace('podium(ordered[index++],sel);newField();','podium(ordered[index++],sel);paintLife();newField();')
p.write_text(s)
