from pathlib import Path
s=Path('../focus/game.js').read_text().replace('0.18.3','0.18.4')
s=s.replace('<div id="panel" tabindex=',"""<button type="button" class="gold" id="sealBreak" hidden onclick="unseal()" title="Sonst heilt sich der Boss und betäubt dein stärkstes Elementar."></button><div id="panel" tabindex=""")
i=s.index('if(b&&g.curse>g.t)s+=')
j=s.index('\n',i)
s=s[:i]+"""if(b&&g.curse>g.t)s+='<small>Siegel aktiv · Ohne Gegenzauber heilt sich der Boss und betäubt dein stärkstes Elementar.</small>'}
updateSealButton()
"""+s[j:]
s=s.replace('function unseal(){',"""function updateSealButton(){
 const control=$('#sealBreak')
 if(!control)return
 const seconds=Math.ceil(g.curse-g.t)
 control.hidden=!(g.phase&&seconds>0&&g.mon.some(m=>m.boss&&m.hp>0))
 if(control.hidden)return
 control.disabled=g.team[0].mana<20
 const label='Siegel brechen · 20 ◆ · '+seconds+' s'
 if(control.textContent!==label)control.textContent=label
}
function unseal(){""")
s=s.replace('bossStep(dt);escalation(dt)','bossStep(dt);escalation(dt)')
s=s.replace("if(g.phase)bossHeader()", "if(g.phase){bossHeader();updateSealButton()}")
s=s.replace(" const message=warning()", " const remaining=g.curse-g.t,seal=remaining>0&&b?(g.i===39?76:94):0\n const message=warning()")
s=s.replace('ctx.fillText(message,left+(w+tag)/2,13,w-tag-12)',"""ctx.fillText(message,left+(w+tag-seal)/2,13,w-tag-seal-10)
 if(seal){
  const x=400-seal,urgent=remaining<=2
  rect(x,0,seal,26,urgent?'#802335':'#432357')
  rect(x,23,seal*Math.min(1,remaining/(g.hard?4:6)),2,'#ffdea4')
  textAt('Siegel '+Math.ceil(remaining)+' s',x+seal/2,12,'#fff6d4',seal===76?13:15)
 }""")
s=s.replace('w=400-left,tag=72','w=400-left,tag=g.i===39&&g.curse>g.t?54:72').replace("textAt('Phase '+g.phase,left+tag/2,13,accent,14)","textAt((tag<72?'P ':'Phase ')+g.phase,left+tag/2,13,accent,14)")
s=s.replace("control.hidden=!(g.phase&&seconds>0&&g.mon.some(m=>m.boss&&m.hp>0))","const visible=!!(g.phase&&seconds>0&&g.mon.some(m=>m.boss&&m.hp>0))\n if(control.hidden===visible)control.hidden=!visible").replace('control.disabled=g.team[0].mana<20','if(control.disabled!==(g.team[0].mana<20))control.disabled=g.team[0].mana<20')
Path('game.js').write_text(s)
p=Path('template.html')
p.write_text(Path('../focus/template.html').read_text().replace('</style>',"""#sealBreak[hidden]{display:none}
#sealBreak{flex:none;min-height:40px;padding:5px 2px;margin:2px 0 5px;font-size:15px;line-height:1.15}
#sealBreak:disabled{opacity:1;background:#432357;color:#fff4d2;border-color:#c297cf}
@media(max-height:460px){.battlePane:has(#sealBreak:not([hidden]))>h2,.battlePane:has(#sealBreak:not([hidden]))>.tag{display:none}}
</style>"""))
