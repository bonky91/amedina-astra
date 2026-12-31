// From project root: node tests/scenes.cjs <outputDir> 0 1 ... 9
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
for(const i of ids){
 const board=createCanvas(1200,1500);board.style={}
 document.querySelector=s=>s==='canvas'?board:{...stub}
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
 snap(0)
 for(let p of g.pads.filter(p=>!p.s).slice(0,3))buy(p,0,1)
 wave()
 for(let n=0;n<170&&g.active;n++){step(.05);if(g.mon.length>=3&&n>70)break}
 if(!g.mon.length){board.getContext("2d").resetTransform();start(i,i%10===8,0,Math.floor(i/10)+1);wave();for(let n=0;n<100&&g.active;n++){step(.05);if(g.mon.length>0&&n>18)break}}
 if(!g.mon.length)throw Error('Missing enemies '+i)
 let a=snap(1);g.guide=true;let b=snap(2);g.guide=false
 if(a.equals(b))throw Error('Guide '+i)
 pause();dlg.close();step(.05)
 if(a.equals(snap(-1)))throw Error('Static '+i)
 if(i%10===9){board.getContext("2d").resetTransform();start(i);cheat(1);cheat(3);for(let z=0;z<130;z++)step(.05);if(!g.mon.some(m=>m.boss))throw Error("Boss "+i);snap(3)}
 leaveDev()
 if(JSON.stringify(save)!==oldSave)throw Error('Save changed '+i)
 console.log('OK',i)
}
`)
})()
