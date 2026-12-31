from pathlib import Path
s=Path('../motion/game.js').read_text().replace('0.18.2','0.18.3')
i=s.index("$('canvas').onclick=e=>{let b=")
j=s.index('if(p)g.sel=',i)
k=s.index(' };ui();checkpoint()}',j)
part=s[j:k]
s=s[:i]+"""bindBoard($('canvas'));ui();checkpoint()}
let pressPad=null
function boardPoint(e){
 const b=e.target.getBoundingClientRect()
 return {x:400*(e.clientX-b.left)/b.width,y:500*(e.clientY-b.top)/b.height}
}
function padAt(v){
 let best=null,d=31
 for(const p of g.pads)if(!p.s){const r=dist(v,p);if(r<d){best=p;d=r}}
 return best
}
function bindBoard(board){
 pressPad=null
 let pointer=null
 board.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  pointer=e.pointerId
  pressPad=padAt(boardPoint(e))
 }
 board.onpointermove=e=>{if(pointer===e.pointerId)pressPad=padAt(boardPoint(e))}
 board.onpointercancel=board.onpointerleave=board.onpointerup=board.onlostpointercapture=e=>{
  if(pointer===e.pointerId){pointer=null;pressPad=null}
 }
 board.onclick=e=>{pressPad=null;chooseBoard(boardPoint(e))}
 board.onkeydown=e=>{
  if(!g||g.end||dlg.open||e.altKey||e.ctrlKey||e.metaKey)return
  const delta={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key]
  if(!delta)return
  e.preventDefault();e.stopPropagation()
  const list=g.pads.filter(p=>!p.s).sort((a,b)=>a.y-b.y||a.x-b.x)
  if(!list.length)return
  const at=list.indexOf(g.pads[g.sel])
  const next=at<0?(delta>0?0:list.length-1):(at+delta+list.length)%list.length
  chooseBoard(list[next])
  board.setAttribute('aria-label','Bauplatz '+(next+1)+' von '+list.length+(list[next].u?', besetzt':', frei')+'. Mit Pfeiltasten wechseln.')
 }
}
function chooseBoard(v){
 const p=padAt(v)
 """+part+"""
}
function focusCorners(p,preview){
 const h=ctx
 h.save();h.translate(p.x,p.y+1);h.lineCap='round';h.lineJoin='round'
 for(let sx of [-1,1])for(let sy of [-1,1]){
  h.beginPath();h.moveTo(sx*17,sy*19);h.lineTo(sx*20,sy*19);h.lineTo(sx*25,sy*14);h.lineTo(sx*25,sy*10)
  h.strokeStyle='#09152b';h.lineWidth=5;h.stroke()
  h.strokeStyle=preview?'#8bffef':'#ffe084';h.lineWidth=2.6;h.stroke()
 }
 h.restore()
}
"""+s[k+len(' };ui();checkpoint()}'):]
s=s.replace('<canvas aria-label="Spielfeld"','<canvas tabindex="0" aria-label="Spielfeld. Mit Pfeiltasten einen Bauplatz auswählen."')
i=s.index('if(g.phase){let b=g.mon.find',s.index('function draw()'))
j=s.index('if(g.D){for(let j of [0,1])',i)
s=s[:i]+"""if(pressPad||sel)focusCorners(pressPad||sel,!!pressPad)
if(g.phase)bossHeader()
"""+s[j:]
s=s.replace('function draw(){',"""function bossHeader(){
 const b=g.mon.find(m=>m.boss),left=g.i===39?174:0,w=400-left,tag=72
 const message=warning().replace('   |   Sandsturm in ',' · Sturm in ')
 const alert=/!|Sturm in|Kristall|Rücksprung|Kopie/.test(message)
 const accent=alert?'#ffcd81':'#a3eee3'
 ctx.save()
 rect(left,0,w,30,'#071323ef');rect(left,0,tag,26,alert?'#643225':'#15394a')
 rect(left+tag,4,1,18,accent)
 textAt('Phase '+g.phase,left+tag/2,13,accent,14)
 ctx.font='bold 16px Georgia';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#fffae9';ctx.fillText(message,left+(w+tag)/2,13,w-tag-12)
 rect(left,26,w,4,'#402639')
 if(b)rect(left,26,w*Math.max(0,Math.min(1,b.hp/b.max)),4,g.i===69?'#fff09a':'#ff8294')
 ctx.restore()
}
function draw(){""")
Path('game.js').write_text(s)
