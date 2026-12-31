// From project root: node tests/phases.cjs <outputDir> 9 19 29 39 49 59 69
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
 save.hard=process.env.MEISTER==="1"
 start(i,i%10===8,0,Math.floor(i/10)+1)
 save.fx=false

 cheat(1);cheat(3)
 for(let z=0;z<130;z++)step(.05)
 const bossUnit=g.mon.find(m=>m.boss)
 const check=(v,name)=>{if(!v)throw Error(i+' '+name)}
 check(g.phase===1&&bossUnit,'boss')
 snap(3)
 for(const phase of [2,3]){
  bossUnit.hp=bossUnit.max*(phase===2?.55:.25)
  step(.025)
  check(g.phase===phase,'phase')
  for(let f=0;f<18;f++){step(.025);advanceScene(.025)}
  check(Math.abs(g.curse-g.t-(g.hard?3.55:5.55))<.04,'duration')
  g.team[0].mana=19
  snap(phase+4)
  check(!control.hidden&&control.disabled,'mana')
  unseal();check(g.curse>g.t,'early')
  g.team[0].mana=20
  updateSealButton();check(!control.disabled,'ready')
  if(phase===2){
    unseal();check(!g.curse&&control.hidden&&g.team[0].mana===0,'clear')
  }else{
    for(let n=0;n<(g.hard?90:170);n++){step(.025);advanceScene(.025)}
    snap(8)
    check(!control.hidden&&control.textContent.includes('2 s'),'urgent')
    for(let n=0;n<70;n++)step(.025)
    updateSealButton();check(control.hidden&&g.cursed,'expired')
  }
 }
 leaveDev();check(JSON.stringify(save)===oldSave,'save')
 console.log(i,'OK')
}
`)
})()
