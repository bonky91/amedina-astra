const fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8')
const source=process.argv[2]||'../siege'
const mock=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:()=>{}})
eval(read(source+'/tests/stub')+read(source+'/game.js')+`
const board={style:{},getContext:()=>mock}
document.createElement=()=>board
document.querySelector=s=>s==='canvas'?board:{...stub}
artUnits.forEach(a=>a.naturalWidth=512);lords.naturalWidth=512
let seed=43;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
const enqueue=queueLife,paint=paintLife,report=[]
let units=[],placed=[]
queueLife=(m,...args)=>{units.push(m);enqueue(m,...args)}
paintLife=()=>{placed=paint();return placed}
for(const armed of [false,true])for(let i=0;i<70;i++){
 seed=43+i
 const original=JSON.stringify(save)
 enterDev();start(i,i%10===8,0,Math.floor(i/10)+1);save.fx=false
 cheat(0);cheat(1)
 if(armed)for(const p of g.pads.filter(a=>!a.s).slice(0,4))buy(p,0,1)
 cheat(3)
 if(!g.active)throw Error('Wave '+i)
 let last=new Map(),frames=0,bars=0,overlaps=0,jumps=0,maxJump=0,shotFrames=0,changes=0
 for(let j=0;j<480&&g.active&&!g.end;j++){
  step(1/30);advanceScene(1/30)
  units=[];placed=[];draw()
  if(g.shot.length)shotFrames++
  if(units.length!==placed.length)throw Error('Missing bar')
  let now=new Map()
  placed.forEach((v,n)=>{
   let m=units[n],dx=v.x-m.x,dy=v.y-m.y,p=last.get(m)
   if(p){
    let delta=Math.hypot(dx-p.dx,dy-p.dy)
    if(delta>8)jumps++
    if(p.w!==v.w)changes++
    maxJump=Math.max(maxJump,delta)
   }
   now.set(m,{dx,dy,w:v.w})
   for(let k=0;k<n;k++){
    let q=placed[k]
    if(Math.abs(q.x-v.x)<(q.w+v.w)/2&&Math.abs(q.y-v.y)<5)overlaps++
   }
  })
  frames++;bars+=placed.length;last=now
 }
 report.push({i,armed,frames,bars,overlaps,jumps,maxJump:+maxJump.toFixed(2),changes,shotFrames})
 leaveDev()
 if(JSON.stringify(save)!==original)throw Error('Save changed')
}
console.log(JSON.stringify(report))
`)
