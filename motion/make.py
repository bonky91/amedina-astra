from pathlib import Path
s=Path('tests/scenes.cjs').read_text()
s=s.replace("const snap=k=>","const snap=k=>").replace('let seed=43;', 'let seed=43;').replace(" const board=createCanvas"," seed=43+i;const board=createCanvas")
s=s.replace(' snap(0)',""" save.motion=0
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
 snap(0)""")
s=s.replace(' leaveDev()',""" const check=(v,name)=>{if(!v)throw Error(name+' '+i)}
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
 leaveDev()""")
Path('tests/motion.cjs').write_text(s)
