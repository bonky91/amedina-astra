from pathlib import Path
import base64,json,re
s=Path('phase1/Amedina/game.js').read_text()
def names(k):return re.search('const '+k+r'=split\("([^"]+)',s)[1].split('|')
def img(f):return 'data:image/jpeg;base64,'+base64.b64encode(Path(f).read_bytes()).decode()
data=[]
for i,row in enumerate(Path('review/notes').read_text().splitlines()):
 data.append([names('places')[i],int(row[0]),row[2:],*[img(f'review/fight{i}-{k}.jpg') for k in range(2)],img(f'phase1/map{i}-0.jpg')])
html="""<!doctype html><html lang="de"><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title>Amedina · Visuelle Prüfung</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1260px;padding:4vw;background:#091921;color:#e8eee8;font:16px/1.5 system-ui}h1,h2{font:normal clamp(27px,4vw,48px) Georgia;margin:12px 0}h2{font-size:22px}small{color:#e2c180;letter-spacing:1.6px}p{max-width:820px;color:#c0d0d5}header{border-bottom:1px solid #456170;padding-bottom:15px}select,button{padding:10px;border:1px solid #53707b;background:#122e39;color:white;border-radius:6px;font:inherit;max-width:100%}button{cursor:pointer}nav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,305px),1fr));gap:18px}article{padding:14px;background:#102732;border:1px solid #294452;border-radius:10px}img{width:100%;display:block;border-radius:6px;margin-bottom:12px}article p{margin:0;font-size:15px}b{color:#acd9c3}b.s1{color:#f1ce86}b.s2{color:#ffac94}a{color:#e2c180}footer{margin-top:24px}
</style><header id="oben"><small>AMEDINA　 /　 ALPHA 0.17.0　 /　 ART DIRECTION</small><h1>Die sieben Türme im Bildvergleich</h1>
<p>Die Drei Meereshöhlen (3-2) setzen den Maßstab. Die Landschaft erklärt dort, woher die Gegner kommen, worauf die Türme stehen und wohin die Wege führen.</p>
<b>23 im Zielbild</b>　<b class=s1>25 mit Feinschliff</b>　<b class=s2>22 mit größerem Änderungsbedarf</b>
<p>Im Zielbild greifen Ort, Weg und Bauplätze überzeugend ineinander. Beim Feinschliff fehlt ein örtliches Detail. Eine Überarbeitung betrifft die Raumaufteilung, das zentrale Motiv oder die Lesbarkeit der Routen.</p>
<details><summary>Umfang und Grenzen der Prüfung</summary><p>Die Ansichten zeigen die Spielfelder mit den Originalgrafiken aus der Spielversion in einer lokalen Canvas-Simulation. Die Kampfbilder zeigen je nach Mission 3,2 bis 7,5 Sekunden der ersten Welle bei identischer Spielzeit mit und ohne Weghilfe. Die freie Ansicht zeigt die Karte ohne gesetzte eigene Türme. Jede Zeile der Kampagne wurde visuell beurteilt. Die Urteile betreffen die Gestaltung. Spätere Bossphasen, Bildschirmaufteilung, Gerätebedienung und Balance sind nicht Gegenstand dieser Prüfung.</p></details></header>
<nav><select id=ch aria-label="Kapitel"><option value="-1">Alle Kapitel</option></select><select id=st aria-label="Bewertung"><option value="-1">Alle Bewertungen</option></select><select id=mode aria-label="Ansicht"><option value=3>Erste Welle</option><option value=4>Erste Welle mit Weghilfe</option><option value=5>Freies Spielfeld</option></select><button id=reset>Alle anzeigen</button></nav>
<p id=count aria-live=polite></p><main></main><footer><a href="#oben">Zurück zur Auswahl ↑</a></footer>
<script>
const chapters=CHAPTERS,ratings=['Im Zielbild','Feinschliff','Überarbeiten'],cards=CARDS
const el=id=>document.getElementById(id),ch=el('ch'),st=el('st'),mode=el('mode')
chapters.forEach((v,i)=>ch.add(new Option((i+1)+' · '+v,i)))
ratings.forEach((v,i)=>st.add(new Option(v,i)))
function show(){
let main=document.querySelector('main');main.replaceChildren()
cards.forEach(([name,r,note],i)=>{
let c=Math.floor(i/10)
if(ch.value>=0&&ch.value!=c||st.value>=0&&st.value!=r)return
let a=document.createElement('article')
a.innerHTML='<small>'+(c+1)+'-'+(i%10+1)+'　'+chapters[c]+'</small><h2>'+name+'</h2><img loading="lazy" alt="'+name+'"><b class=s'+r+'>'+ratings[r]+'</b><p>'+note+'</p>'
a.querySelector('img').src=cards[i][mode.value];main.append(a)})
el('count').textContent=main.children.length+' von 70 Missionen'}
for(let s of [ch,st,mode])s.onchange=show
el('reset').onclick=()=>{ch.value=st.value=-1;mode.value=3;show()};show()
</script></html>""".replace('CHAPTERS',json.dumps(names('realms'))).replace('CARDS',json.dumps(data))
Path('review/Amedina-Levelpruefung.html').write_text(html)
Path('review/script.js').write_text(html.split('<script>')[1].split('</script>')[0])
