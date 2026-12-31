from pathlib import Path
s=Path('tests/motion.cjs').read_text().split(' save.motion=0')[0]
s=s.replace(" document.querySelector=s=>s==='canvas'?board:{...stub}", """ const control={hidden:true,disabled:false}
 document.querySelector=s=>s==='canvas'?board:s==='#sealBreak'?control:{...stub}""")
s+="""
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
  g.team[0].mana=19
  snap(phase+4)
  check(!control.hidden&&control.disabled,'mana')
  unseal();check(g.curse>g.t,'early')
  g.team[0].mana=20
  updateSealButton();check(!control.disabled,'ready')
  if(phase===2){
    unseal();check(!g.curse&&control.hidden&&g.team[0].mana===0,'clear')
  }else{
    for(let n=0;n<170;n++){step(.025);advanceScene(.025)}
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
"""
Path('tests/phases.cjs').write_text(s)
