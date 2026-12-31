// From project root: node tests/crowd.cjs <outputDir> 0 1 ... 9
const fs=require('node:fs'),{createCanvas,loadImage}=require('@napi-rs/canvas')
const dest=process.argv[2],ids=process.argv.slice(3).map(Number),read=f=>fs.readFileSync(f,'utf8')
;(async()=>{
let imgs=[]
for(const file of fs.readdirSync('assets').sort().slice(0,97)){
 let i=parseInt(file);if(i>=79||ids.includes(i-9))imgs[i]=await loadImage('assets/'+file)
}
eval(read('tests/stub')+read('game.js').replace(/const plateArt=typeof Image[^\n]*\nplateArt.src=[^\n]*/,'const plateArt=imgs[90],lords=imgs[92]')+`
;document.createElement=()=>createCanvas(1200,1500)
artUnits.splice(0,3,...imgs.slice(93,96))
atlas.splice(0,10,...imgs.slice(79,89))
save.fx=false
let seed=43;Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
let rows=[]
const original=paintLife
paintLife=()=>{rows=original();return rows}
function countPairs(list){
 let total=0
 for(let a=0;a<list.length;a++)for(let b=0;b<a;b++){
  const u=list[a],v=list[b]
  if(Math.abs(u.x-v.x)<(u.w+v.w)/2&&Math.abs(u.y-v.y)<5)total++
 }
 return total
}
for(const i of ids){
 seed=43+i;const board=createCanvas(1200,1500);board.style={}
 const control={hidden:true,disabled:false}
 document.querySelector=s=>s==='canvas'?board:s==='#sealBreak'?control:{...stub}
 const snap=k=>{
  draw()
  const out=createCanvas(400,500),h=out.getContext('2d')
  h.drawImage(imgs[i+9],0,0,400,500);h.drawImage(board,0,0,400,500)
  const buf=out.toBuffer('image/jpeg',92)
  if(k>=0)fs.writeFileSync(dest+'/'+i+'-'+k+'.jpg',buf)
  return buf
 }
 const oldSave=JSON.stringify(save)
 enterDev()
 start(i,i%10===8,0,Math.floor(i/10)+1)
 save.fx=false


 cheat(1);cheat(3)
 if(!g.active)throw Error('Wave '+i)
 let highest=-1,before=0,after=0,n=0,seen=0,at=0,total=0
 for(let j=0;j<320&&g.active&&!g.end;j++){
   step(.05);advanceScene(.05)
   if(j%20!==19||!g.mon.length)continue
   draw()
   let a=countPairs(lifeRows.map(v=>({x:v.x,y:v.top,w:v.width}))),b=countPairs(rows)
   before+=a;after+=b;total+=rows.length;n++
   let score=g.mon.length+2*a
   if(score>highest){snap(9);highest=score;seen=g.mon.length;at=g.clock}
 }
 if(!n)throw Error('empty '+i)
 fs.writeFileSync(dest+'/'+i+'-crowd.json',JSON.stringify({i,n,before,after,seen,total,at}))
 leaveDev()
 if(JSON.stringify(save)!==oldSave)throw Error('save')
 console.log(i,n,before,after,seen)
}
`)
})()
