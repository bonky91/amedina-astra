import json,base64
from pathlib import Path
src=Path('audit-template.html').read_text()
a,t=src.split('const data=',1)
data,t=t.split(', realms=',1)
data=json.loads(data)
def encode(i,suffix,typ):
 return 'data:'+typ+';base64,'+base64.b64encode(Path(f'frames/{i}{suffix}').read_bytes()).decode()
for i,d in enumerate(data):
 d['delta']=json.loads(Path(f'frames/{i}.json').read_text())['delta']
 assert d['delta']>0
 d['views']=[0,5,1,2,9]+([3,6,7,8] if i%10==9 else [])
 d['pics']=[encode(i,'-'+str(k)+'.jpg','image/jpeg') for k in d['views']]
 d['crowd']=json.loads(Path(f'frames/{i}-crowd.json').read_text())
 d['clip']=encode(i,'.mp4','video/mp4')
a=a.replace('0.18.1','0.18.4').replace('img{','img,video{').replace('</style>','[hidden]{display:none!important}video{background:#071922;aspect-ratio:4/5}</style>').replace('<img id=pic','<video id=film controls playsinline muted loop preload="metadata" hidden aria-label="Spielverlauf"></video><img id=pic').replace('das zusätzliche Belastungsbild','das zusätzliche Belastungsbild aus 0.18.1').replace('Die Bilder sind Momentaufnahmen.', 'Die Clips zeigen je drei Sekunden mit 15 Bildern pro Sekunde aus dem Canvas-Renderer. Die fünf Belastungsbilder stammen aus der Vorversion. Die ersten drei Häkchen dokumentieren die bisherige Vorprüfung.').replace('Pro Mission sind','Pro Mission sind')
t=t.replace('0.18.1','0.18.4').replace('k=1,rows','k=-1,rows').replace('k=Math.min(k,d.pics.length-1)','k=k<0?-1:Math.min(k,d.pics.length-1)').replace("get('view').replaceChildren();","get('view').replaceChildren(new Option('Animation · 3 Sekunden',-1));")
t=t.replace('function picture(){',"""function picture(){
 const film=get('film')
 film.pause()
 film.hidden=k!==-1
 get('pic').hidden=k===-1
 if(k===-1){
  film.poster=data[i].pics[data[i].views.indexOf(i%10===9?3:1)]
  film.src=data[i].clip
  get('caption').textContent=data[i].no+' · '+data[i].title+' · '+(i%10===9?'Bosswelle':'Erste Welle')+' · Wiedergabe starten'
  return
 }
""").replace("31.12.2026 · Dialog, Bau, Wellenstart, Weghilfe, Pause und Fortsetzen zweimal simuliert. Speicherstand unverändert.", "31.12.2026 · Pause, Hintergrundtab, vierfaches Spieltempo und drei Umgebungsstufen simuliert. DEV-Spielstand nach dem Test unverändert.").replace('Belastungsbild · künstliche Gegnerverteilung','Belastungsbild aus 0.18.1 · künstliche Gegnerverteilung')
t=t.replace("aus 0.18.1 · künstliche Gegnerverteilung']", "aus 0.18.1 · künstliche Gegnerverteilung','Bauplatz und Reichweite']")
t=t.replace('i=j;let d=data[i],c=Math.floor(i/10);k=k<0?-1:Math.min(k,d.pics.length-1)', 'const chosen=k<0?-1:data[i].views[k];i=j;let d=data[i],c=Math.floor(i/10);k=d.views.indexOf(chosen)')
t=t.replace('DEV-Spielstand nach dem Test unverändert.', 'Pfeiltasten und Abbruch der Auswahlvorschau simuliert. Der reguläre Spielstand blieb nach dem DEV-Test unverändert.')
a=a[:a.index('Bei den sieben Kapitelenden')]+'''Die Schlusswelle wird im DEV-Modus mit Schutz vor Niederlage gestartet. Die Aufnahme zeigt eine dichte Szene aus den ersten 16 Sekunden. Für die Phasen 2 und 3 wurde die Bossgesundheit im Test auf 55 und 25 Prozent gesetzt. Der Spielcode löst die Phasenwechsel aus. Die Siegelanzeige wird erst bei 19, dann bei 20 Mana geprüft. '''+a[a.index('Die Clips zeigen'):]
a=a.replace('Die fünf Belastungsbilder stammen aus der Vorversion. ','')
t=t.replace("'Bauplatz und Reichweite']", "'Bauplatz und Reichweite','Bossphase 2 · Siegel','Bossphase 3 · Siegel','Bossphase 3 · letzte 2 Sekunden','Dichte Schlusswelle']").replace("'Bosswelle',","'Bossphase 1',")
t=t.replace(" get('devices').textContent=",''' get('tech').textContent+=' In '+d.crowd.n+' Stichproben der Schlusswelle wurden '+d.crowd.total+' Lebensbalken der neuen Darstellung geprüft. Überlappungen untereinander nach der Platzierung · '+d.crowd.after+'. Die Aufnahme zeigt '+d.crowd.seen+' Einheiten und Objekte der Gegnerliste einschließlich möglicher Verbündeter im Duell.'
 get('devices').textContent=''')
t=t.replace("+'   ·   Canvas-Simulation'", "+'   ·   Canvas-Simulation'+(data[i].views[k]>=6&&data[i].views[k]<=8?' · Lebenspunkte im Test gesetzt':'')")
Path('Amedina-Abnahme-0.18.4.html').write_text(a+'const data='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+', realms='+t)
print(len(data),sum(len(d['pics']) for d in data),min(d['delta'] for d in data))
