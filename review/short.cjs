const fs=require('fs'),{createCanvas,loadImage}=require('@napi-rs/canvas')
const dir=process.argv[2]||'phase1/Amedina'
const read=n=>fs.readFileSync(n,'utf8')
;(async()=>{
let imgs=[]
for(const file of fs.readdirSync(dir+'/assets').sort().slice(0,97)){
 let i=parseInt(file);if(i>=79||process.argv.slice(3).map(Number).includes(i-9))imgs[i]=await loadImage(dir+'/assets/'+file)
}
eval(read('phase1/stub')+read(dir+'/game.js').replace(/lords=typeof Image.*new Image()/,'lords=imgs[92]').replace('lords=imgs[92]()','lords=imgs[92]').replace('lords.src=art[92]','')+`
;document.createElement=()=>createCanvas(1200,1500)
artUnits.splice(0,3,...imgs.slice(93,96))
atlas.splice(0,10,...imgs.slice(79,89))
for(const key of process.argv.slice(3)){
let i=+key,board=createCanvas(1200,1500);board.style={}
document.querySelector=s=>s==='canvas'?board:{...stub}
start(i,i%10===8,0,Math.floor(i/10)+1)
save.fx=false
for(let p of g.pads.filter(p=>!p.s).slice(0,3))buy(p,0,1)
wave()
for(let n=0;n<90 && g.active;n++)step(.05)
console.log(i,g.t,g.mon.length,g.pads.filter(p=>p.u).length)
for(let k=0;k<2;k++){
g.guide=!!k;
draw()
let w=400,out=createCanvas(w,w*1.25),h=out.getContext('2d')
h.drawImage(imgs[i+9],0,0,w,w*1.25);h.drawImage(board,0,0,w,w*1.25)
fs.writeFileSync('review/fight'+i+'-'+k+'.jpg',out.toBuffer('image/jpeg',93))
}
}
`)
})()
