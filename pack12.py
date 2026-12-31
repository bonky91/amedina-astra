import base64,json,glob
def src(p):return 'data:'+('audio/mpeg' if p.endswith('mp3') else 'image/png' if p.endswith('png') else 'image/jpeg')+';base64,'+base64.b64encode(open(p,'rb').read()).decode()
imgs=[src(f'{i}-{j}.jpg') for i in [0,4,*range(20,34)] for j in range(10 if i>=27 else 1)]
imgs.extend(src("art%d.jpg"%n) for n in [40,41,53,56,57,58,14,18,36,37])
imgs[9]=src(glob.glob('generated_images/exec-4ed*.png')[0])
imgs.append(src(glob.glob('generated_images/exec-77*.png')[0]))
open('Amedina-0.12.html','w').write(open('ui').read()+'<script>const art='+json.dumps(imgs)+',waves=new Audio("'+src('pier.mp3')+'"),music=new Audio("'+src('music.mp3')+'");\n'+open('game.js').read()+'</script>')
