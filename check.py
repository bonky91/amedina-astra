a=open('test.py').read().split("p.evaluate('''")[1:]
open('run.js','w').write(open('sim').read()+open('game.js').read()+'\n'+''.join('console.log(('+s.split("'''")[0]+')());\n' for s in a))
