from pathlib import Path
import base64, json, zipfile, re, shutil
f=Path('finalart')
root=f/'Amedina'
s=(root/'game.js').read_text()
def names(k):return re.search('const '+k+r'=split\("([^"]+)',s)[1].split('|')
data=[]
notes={7:'Die Spitze des Turms liegt sehr nah am oberen Rand. Erkennbarkeit bei schmaler Darstellung kontrollieren.',19:'Die Sandsturmwarnung steht in der oberen Statuszeile. Im Bosskampf besonders auf die Lesbarkeit der Glyphen achten.',21:'Visuelle Referenz für die übrige Kampagne.',23:'Die beiden Routen teilen sich am Ende einen Weg. Das Geländer markiert den Zusammenlauf.',24:'Fluss und Brücke im Bereich der Verzweigung vergleichen.',26:'Die äußeren Plätze an der tiefen Schlucht auf sichtbare Abstützung prüfen.',39:'Sechs Eingänge treffen in der Mitte zusammen. Bei vielen Gegnern ist die Lesbarkeit besonders kritisch.',45:'Den umlaufenden Lichteffekt in der Mitte auf Ablenkung prüfen.',46:'Die Verbindung der schwebenden Felsstücke unter den Bauplätzen prüfen.',63:'Die beiden Verzweigungen teilen sich ein Wegstück. Die farbigen Markierungen müssen bei dichter Belegung sichtbar bleiben.',67:'Das Gewölbe liegt hinter den Figuren. Bei gestaffelten Gruppen die A- und B-Markierungen vergleichen.',69:'Die Rotwerte des Ritterportals und der Lebensbalken bei voller Gegnerzahl vergleichen.'}
pics=0
for i,line in enumerate((f/'criteria').read_text().splitlines()):
 row=dict(no=f'{i//10+1}-{i%10+1}',title=names('places')[i],focus=line.split('|')[1],note=notes.get(i,''),pics=[])
 for k in range(3+int(i%10==9)):
  p=f/'screens'/f'{i}-{k}.jpg'
  assert p.read_bytes()[:2]==b'\xff\xd8'
  row['pics'].append('data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode('ascii'))
  pics+=1
 data.append(row)
assert len(data)==70 and pics==217
html=(f/'audit.html').read_text().replace('DATASET',json.dumps(data,ensure_ascii=False)).replace('REALMS',json.dumps(names('realms')))
(f/'Amedina-Abnahme-0.18.0.html').write_text(html)
(f/'audit-test.js').write_text(html.split('<script>')[1].split('</script>')[0])
shutil.copyfile(root/'Amedina.html',f/'Amedina-0.18.0.html')
assert b'{{assets/' not in (root/'Amedina.html').read_bytes()
with zipfile.ZipFile(f/'Amedina-0.18.0-Quellcode.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in root.rglob('*'):
  if p.is_file() and p.name!='Amedina.html':z.write(p,p.relative_to(f))
with zipfile.ZipFile(f/'Amedina-0.18.0-Quellcode.zip') as z:assert z.testzip() is None
