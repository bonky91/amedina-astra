from pathlib import Path
s=Path('base').read_text().replace('0.18.1','0.18.2')
for n in 'ixWeather skyport earlyScenery coastalLights lateScenery firstFinish placeMotion atmosphere'.split():
 i=s.index('function '+n+'(');j=s.index('\nfunction ',i)
 s=s[:i]+s[i:j].replace('g.t','sceneTime()').replace('g.skillEnd>t','g.skillEnd>g.t')+s[j:]
s=s.replace('let t=g.t+j*1.27','let t=sceneTime()+j*1.27')
s=s.replace('function settings(){',"""// Scenery uses elapsed foreground seconds. Simulation, UI and combat use their own clocks.
const ambientClocks=new WeakMap()
function motionMode(){
 return [0,1,2].includes(save.motion)?save.motion:(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?2:0)
}
function sceneTime(){return ambientClocks.get(g)||0}
function advanceScene(seconds){
 const rate=[1,.35,0][motionMode()]
 if(rate)ambientClocks.set(g,sceneTime()+seconds*rate)
}
function motionButton(paused){
 return btn('Umgebung · '+['Lebendig','Ruhig','Still'][motionMode()],
 'save.motion=(motionMode()+1)%3;persist();'+(paused?'pause()':'settings()'),'wide')
}
function settings(){""").replace("btn('Musik '+","motionButton(false)+btn('Musik '+",1).replace("btn('Weiter','dlg.close()','gold')+btn('Neu starten'","btn('Weiter','dlg.close()','gold')+motionButton(true)+btn('Neu starten'")
s=s.replace('let dt=Math.min(.1,(t-last)/1000)*speed','const elapsed=Math.max(0,Math.min(.1,(t-last)/1000));let dt=elapsed*speed').replace('!document.hidden){while(dt','!document.hidden){advanceScene(elapsed);while(dt')
a=s.index('function weather15()'); b=s.index(' if(!g.phase)return',a)
s=s[:a]+"""function weather15(){
 if(g.c<2||g.D)return
 let h=ctx,t=g.t
"""+s[b:]
a=s.index("h.lineCap='round';g.paths.forEach(trail)");b=s.index('if(g.D)',a)
s=s[:a]+"""h.save();h.globalAlpha=(g.active?.42:.72)*[1,.52,0][motionMode()]
if(h.globalAlpha)atmosphere()
h.restore()
h.lineCap='round';g.paths.forEach(trail);if(forks[g.i]&&(g.i!==21||g.guide||!g.active))junctions();if(g.c===1)qSky();weather15()
"""+s[b:]
s=s.replace('const c=g.c,wind=sceneTime()', 'const t=sceneTime(),c=g.c,wind=t').replace('j*.5+sceneTime()', 'j*.5+t').replace('Math.cos(sceneTime()+j)','Math.cos(t+j)').replace('Math.sin(sceneTime()+j)','Math.sin(t+j)').replace('j<42;j++){\n let y=(j*173','j<24;j++){\n let y=(j*173')
Path('game.js').write_text(s)
