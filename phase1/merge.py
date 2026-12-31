from pathlib import Path
src=Path('Amedina/game.js').read_text()
s=src.replace('0.16.\'+buildNo','0.17.0\'+\'\'').replace("0.17.0'+''+'","0.17.0")
s=s.replace('if([20,21,23,28,29,33,43,46,53,65].includes(g.i))saltPiers()',"""if(g.i>=20)shoreBase(rand)
 if([20,22,23,28,29,33,53].includes(g.i))saltPiers()
 if(g.i===22){deep='#554039';edge='#946743';base='#e1c6a0';shine='#fff0c1'}""")
s=s.replace('g.arch=g.i===21?','g.arch=(g.i===21||g.i===22)?')
s=s.replace("if(layer)h.drawImage(layer,0,0,400,500);h.lineCap", """if(layer)h.drawImage(layer,0,0,400,500)
if(g.i>=0){if(g.i<20)earlyScenery();else if(g.i<30)coastalLights();else lateScenery()}
h.lineCap""")
s=s.replace("let points=(r,z)=>Array.from({length:8}", """if(g.i===22){rim='#ab753c';a='#fff0b0'}
 let points=(r,z)=>Array.from({length:8}""")
s=s.replace("poly(points(17,-2),'#101d2e',a)","poly(points(17,-2),g.i===22?'#06434b':'#101d2e',a)")
s=s.replace("home();requestAnimationFrame(frame)",'\n'.join(Path('phase1/'+x+'.js').read_text().replace('if(g.D || g.i<0','if(g.i<0') for x in ['early','coast','late'])+'\nhome();requestAnimationFrame(frame)')
Path('phase1/Amedina/game.js').write_text(s)
Path('phase1/regression.cjs').write_text(Path('runall16').read_text().replace(src,s))
