from pathlib import Path
import zipfile,subprocess
root=Path('phase1/Amedina')
t=root/'tests'
t.mkdir(exist_ok=True)
old=Path('Amedina/game.js').read_text()
a,b=Path('runall16').read_text().split(old)
(t/'campaign.cjs').write_text("const fs=require('node:fs'),nodePath=require('node:path');eval("+repr(a)+"+fs.readFileSync(nodePath.join(__dirname,'../game.js'),'utf8')+"+repr(b)+")")
(t/'stub').write_bytes(Path('phase1/stub').read_bytes())
qa=Path('phase1/qa.cjs').read_text().replace('node phase1/qa.cjs','node tests/board.cjs')
Path('phase1/record.cjs').write_text(qa.split('// The existing onclick')[0]+"fs.writeFileSync('phase1/Amedina/tests/reference.json',JSON.stringify(old))")
subprocess.run(['node','phase1/record.cjs'],check=True)
(t/'board.cjs').write_text(qa.replace("check('../Amedina/game.js')","JSON.parse(read('reference.json'))").replace("check('Amedina/game.js')","check('../game.js')"))
(root/'Entwicklerteam.md').unlink(missing_ok=True)
(root/'README.md').write_text('''# Amedina – Die Sieben Türme

Alpha 0.17.0 · Phase 1 · Storykampagne

Im entpackten Ordner mit Python 3 `python3 build.py` ausführen und die erzeugte Amedina.html im Browser öffnen. Die HTML-Datei läuft offline. Vor einem Versionswechsel den Reisepass sichern. Über DEV können die Missionen ohne Fortschritt in der regulären Kampagne getestet werden.

## Grafik

Die 70 Missionen nutzen ortsbezogene Animationen und Effekte. 3-3 hat ein neues Küstenbild mit animiertem Leuchtturm und einer Brücke entlang der bestehenden Route. Die anderen Karten nutzen ihre bisherigen Hintergrundbilder. Die zusätzlichen statischen Wegdetails werden beim Laden der Karte gezeichnet. Die Funktionen earlyScenery, coastalLights und lateScenery ergänzen die Animationen unter den Spielfiguren.

## Prüfungen

Beide Tests lesen die aktuelle game.js direkt ein. Node.js genügt.

- `node tests/board.cjs` vergleicht Wege und Plätze mit Alpha 0.16.7 und simuliert Eingaben auf zwei Spielfeldgrößen mit und ohne Weghilfe.
- `node tests/campaign.cjs` simuliert alle 70 Missionen und prüft Medaillen und Reisepass.

Die Mittelpunkte der Bauplätze sind eindeutig anwählbar. Bei 1-1 und 1-2 überlappen sich am Rand jeweils zwei Trefferflächen wie im Ausgangsstand. Live-Tests auf PC und Smartphone stehen aus. Phase 2 betrifft die Balance, vor allem 7-2 und 7-6.
''')
for test in ['board','campaign']:
 subprocess.run(['node',t/(test+'.cjs')],check=True,stdout=open('phase1/'+test+'.log','w'))
with zipfile.ZipFile('phase1/Amedina-0.17.0-Quellcode.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in root.rglob('*'):
  if p.is_file() and p.name!='Amedina.html':z.write(p,p.relative_to('phase1'))
with zipfile.ZipFile('phase1/Amedina-0.17.0-Quellcode.zip') as z:
 assert not z.testzip()
