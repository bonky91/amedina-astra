// From project root: node tests/motion.cjs <outputDir> 0 1 ... 9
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
 save.motion=0
 const local=()=>{
   ctx.clearRect(0,0,400,500)
   if(i<20){earlyScenery();firstFinish()}else{if(i<30)coastalLights();else lateScenery();placeMotion()}
   return ctx.getImageData(0,0,1200,1500).data
 }
 const diff=(a,b)=>{let n=0;for(let j=0;j<a.length;j+=4)if(a[j]!=b[j]||a[j+1]!=b[j+1]||a[j+2]!=b[j+2]||a[j+3]!=b[j+3])n++;return n}
 const pre=local()
 advanceScene(1.7)
 const delta=diff(pre,local())
 if(!delta)throw Error('Local animation '+i)
 save.motion=2
 const hold=local();advanceScene(1)
 if(diff(hold,local()))throw Error('Still '+i)
 save.motion=1;advanceScene(1)
 if(Math.abs(sceneTime()-2.05)>.00001)throw Error('Slow '+i)
 ambientClocks.delete(g);save.motion=0
 snap(0)
 const target=g.pads.filter(p=>!p.s).sort((a,b)=>Math.min(...g.pads.filter(x=>x!==a&&!x.s).map(x=>dist(x,a)))-Math.min(...g.pads.filter(x=>x!==b&&!x.s).map(x=>dist(x,b))))[0]
 const before=g.sel
 chooseBoard(target);if(g.pads[g.sel]!==target)throw Error('Focus '+i)
 snap(5);g.sel=before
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
 const check=(v,name)=>{if(!v)throw Error(name+' '+i)}
 const video=createCanvas(400,500),vctx=video.getContext('2d')
 const file=fs.openSync(dest+'/'+i+'.raw','w')
 speed=1;last=0;dlg.open=false
 for(let f=1;f<=45;f++){
   frame(f*1000/15)
   vctx.drawImage(imgs[i+9],0,0,400,500)
   vctx.drawImage(board,0,0,400,500)
   fs.writeSync(file,vctx.getImageData(0,0,400,500).data)
 }
 fs.closeSync(file)
 const result=require('node:child_process').spawnSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size','400x500','-framerate','15','-i',dest+'/'+i+'.raw','-threads','2','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-movflags','+faststart',dest+'/'+i+'.mp4'])
 check(result.status===0,String(result.stderr));fs.unlinkSync(dest+'/'+i+'.raw')
 let prev=sceneTime(),sim=g.t
 dlg.open=true;frame(3100);dlg.open=false;check(sceneTime()===prev&&sim===g.t,'Pause')
 document.hidden=true;frame(3200);document.hidden=false;check(sceneTime()===prev&&sim===g.t,'Hidden')
 speed=4;frame(3300)
 check(Math.abs(sceneTime()-prev-.1)<1e-6&&Math.abs(g.t-sim-.4)<1e-6,'4x')
 save.motion=2;prev=sceneTime();sim=g.t;frame(3400)
 check(sceneTime()===prev&&g.t>sim,'Still combat')
 speed=1
 fs.writeFileSync(dest+'/'+i+'.json',JSON.stringify({i,delta}))
 leaveDev()
 if(JSON.stringify(save)!==oldSave)throw Error('Save changed '+i)
 console.log('OK',i)
}
`)
})()
