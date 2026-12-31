const fs=require('fs'), assert=require('node:assert/strict')
eval(fs.readFileSync('tests/stub','utf8')+fs.readFileSync('game.js','utf8')+`
let seen=[]
ctx=new Proxy({createRadialGradient(){return {addColorStop(){}}}},{get:(o,k)=>k in o?o[k]:(...args)=>seen.push([k,...args])})
circle=(...a)=>seen.push(['circle',...a]); textAt=(...a)=>seen.push(['label',...a]); line=(...a)=>seen.push(['line',...a])
for(let m of [0,1,2]){
 save.motion=m
 g={i:1,c:0,t:8,skillEnd:9,active:true,paths:[{points:[{x:1,y:2}]}]}
 advanceScene(.5);ixWeather();assert.equal(ctx.strokeStyle,'#96ffd32e')
 g.t=10;ixWeather();assert.notEqual(ctx.strokeStyle,'#96ffd32e')
 g={i:10,c:1,t:10,jumpAt:12,landing:.5,paths:[{}],sunEnd:0}
 pos=()=>({x:50,y:80});seen=[];qSky();assert(seen.some(a=>a[1]==='Sprung · 2'))
 g={i:69,c:6,phase:1,mon:[{boss:true,x:10,y:15}],pads:[{x:15,y:25,u:{}}],slash:11,clock:10,t:12,guard:14}
 seen=[];weather15();assert(seen.some(a=>a[0]==='line'));assert.equal(seen.filter(a=>a[0]==='circle').length,2)
}
console.log('OK: skill expiry, jump warning, shield and attack in all three modes')
`)
