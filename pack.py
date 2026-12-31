import base64,json
def src(p):return 'data:'+('audio/mpeg' if p.endswith('mp3') else 'image/jpeg')+';base64,'+base64.b64encode(open(p,'rb').read()).decode()
imgs=[src(f'{i}-{j}.jpg') for i in [0,4,*range(20,34)] for j in range(10 if i>=27 else 1)]
imgs.extend(src("art%d.jpg"%n) for n in [40,41,53,56,57,58,14,18,36,37])
open('Amedina-0.11.html','w').write(open('ui').read()+'<script>const art='+json.dumps(imgs)+',music=new Audio("'+src('music.mp3')+'");\n'+open('game.js').read()+'</script>')
