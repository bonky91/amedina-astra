// Run with node tests/board.cjs. No browser, assets or local profiles required.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const stubSource = read('stub');
function check(file) {
  const guideLines = [];
  const ctx = new Proxy({
    stroke() {
      if (this.strokeStyle === '#0c1827ac' && this.lineWidth === 12) guideLines.push(true);
    },
    createLinearGradient: () => ({addColorStop(){}}),
    createRadialGradient: () => ({addColorStop(){}}),
  }, {get: (o,k) => k in o ? o[k] : () => {}});
  const env = vm.createContext({ctxMock:ctx});
  const run = script => vm.runInContext(script, env, {filename:file, timeout:5000});
  const game = run(stubSource + '\n' + read(file) + `
    const boardMock = {setAttribute(k,v){this[k]=v},style:{}, getContext:()=>ctxMock};
    document.createElement = () => ({getContext:()=>ctxMock});
    document.querySelector = s => s==='canvas' ? boardMock : {...stub};
    save.fx = false;
    Math.random = (()=>{let seed=42;return ()=>(seed=(1664525*seed+1013904223)>>>0)/4294967296})();
    ({
      load(i) {
        if(i%10===8) start(i,true,0,Math.floor(i/10)+1); else start(i);
        return main.innerHTML;
      },
      geometry(){return JSON.stringify({paths:g.paths,pads:g.pads.map(({x,y,s})=>({x,y,s}))})},
      wave(){wave();return g.active},
      guide(){return Boolean(g.guide)},
      resize(rect){boardMock.getBoundingClientRect=()=>rect},
      frame(){step(.06);draw();return g.t},
      key(key){
        boardMock.onkeydown({key,preventDefault(){},stopPropagation(){}})
        return [g.sel,boardMock['aria-label']]
      },
      reset(){g.sel=-1},
      preview(clientX,clientY){
        const e={clientX,clientY,target:boardMock,isPrimary:true,pointerId:2,button:0}
        const before=g.sel
        boardMock.onpointerdown(e)
        const hit=g.pads.indexOf(pressPad)
        boardMock.onpointercancel(e)
        if(pressPad||before!==g.sel)throw Error('Cancelled press changed selection')
        return hit
      },
      click(clientX,clientY){
        g.sel=-1;
        boardMock.onclick({target:boardMock,clientX,clientY});
        return g.sel;
      }
    })
  `);
  const geometry = () => JSON.parse(game.geometry());
  const levels = [], issues = [];
  let arrows=0,previews=0,clicks=0,frames=0,player=0,opponent=0,paths=0;
  for(let i=0;i<70;i++){
    const name = Math.floor(i/10)+1+'-'+(i%10+1);
    try {
      const html = game.load(i);
      const baseline = geometry();
      levels.push(baseline);
      assert.ok(baseline.paths.length && baseline.pads.some(p=>!p.s));
      if (i===22) assert.equal(baseline.pads.length,7);
      paths+=baseline.paths.length;
      for(const p of baseline.pads) p.s?opponent++:player++;
      const order=baseline.pads.map((p,id)=>({...p,id})).filter(p=>!p.s).sort((a,b)=>a.y-b.y||a.x-b.x)
      for(const key of ['ArrowRight','ArrowLeft','ArrowUp','ArrowDown']){
        game.reset()
        const sequence=['ArrowUp','ArrowLeft'].includes(key)?order.slice().reverse():order
        for(const target of [...sequence,sequence[0]]){
          const [sel,label]=game.key(key)
          assert.equal(sel,target.id)
          assert.ok(label.includes('Bauplatz '+(order.indexOf(target)+1)+' von '+order.length))
          arrows++
        }
      }
      game.reset()
      const lane = html.match(/onclick="([^"]+)">Weg<\/button>/)[1];
      const toggle = () => run('(function(){'+lane+'}).call({setAttribute(){},classList:{toggle(){}}})');
      assert.ok(game.wave(),'first wave');
      let lastTime = 0;
      for(const [width,height] of [[568.32,710.4],[380,475]]) {
        const rect = {width,height,left:17,top:25};
        game.resize(rect);
        for (const guide of [false,true]) {
          if (game.guide() !== guide) toggle();
          assert.equal(game.guide(), guide);
          for(let k=0;k<2;k++){
            guideLines.length=0;
            const t=game.frame();
            assert.ok(t>lastTime);
            lastTime=t;
            frames++;
            assert.equal(guideLines.length, guide ? baseline.paths.length : 0);
          }
          baseline.pads.forEach(({x,y,s},idx)=>{
            const clientX = Math.round(rect.left + width*x/400);
            const clientY = Math.round(rect.top + height*y/500);
            assert.equal(game.preview(clientX,clientY),s?-1:idx);previews++; const selected=game.click(clientX,clientY);
            clicks++;
            if(selected !== (s?-1:idx)) issues.push({name,width,guide,idx,x,y,s,selected});
          });
          for(const [a,p] of baseline.pads.entries())for(const [b,q] of baseline.pads.entries()){
            if(p.s||q.s||a===b||Math.hypot(p.x-q.x,p.y-q.y)>=62)continue;
            const x=.505*p.x+.495*q.x, y=.505*p.y+.495*q.y;
            assert.equal(game.click(rect.left+x*width/400,rect.top+y*height/500),a,"nearest pad");
          }
          assert.deepEqual(geometry(), baseline);
        }
      }
    } catch (e) {console.error(file,name);throw e}
  }
  console.log(file,{missions:levels.length,paths,player,opponent,clicks,arrows,previews,frames,issues:issues.length});
  return {levels,issues};
}
const old=JSON.parse(read('reference.json'));
if(old.issues.length) console.warn('Existing selection issues',old.issues);
// Baseline contains overlapping areas. Check selection on both sides of their midpoint.
old.levels.forEach(({pads},i)=>{
  pads.forEach((p,j)=>{
    if(p.s)return;
    for(const q of pads.slice(j+1)){
      const d=Math.hypot(p.x-q.x,p.y-q.y);
      if(!q.s && d<62) console.warn('Existing hit area overlap',Math.floor(i/10)+1+'-'+(i%10+1),p,q,'distance',d.toFixed(2));
    }
  });
});
const current=check('../game.js');
assert.deepEqual(current.issues,old.issues);
current.levels.forEach((g,i)=>assert.deepEqual(g,old.levels[i],'Geometry changed at i='+i));
console.log('70/70: matching geometry and selection results, guide ON/OFF checked.');
