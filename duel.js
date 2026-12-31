const stub={style:{},dataset:{},addEventListener(){},showModal(){},close(){},getContext(){return {scale(){}}}},window={},document={...stub,querySelector(){return stub}},localStorage={},art=[],music={},requestAnimationFrame=()=>{},scrollTo=()=>{};
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),split=s=>s.split('|'),R= Math.round,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const realms=split("Ixaluna|Qir’Zahara|Azurmeer|Veyrkholt|Himmelsinseln|Valdoria|Castrum Nocturnus"),mages=split("Smaragdener|Topasener|Azurener|Amethystener|Silberner|Goldener|Grauer"),el=split("Kristall|Natur|Sand|Wasser|Blitz|Wind|Licht"),colors=split("#83f5ff|#93ee71|#ffad54|#69afff|#d097ff|#d9edff|#ffe781"),bosses=split("Verdorbener Baumhüter|Schatten-Sphinx|Verdorbener Tidenriese|Donnerkoloss|Himmelsleviathan|Schatten-Ich|Der namenlose Ritter")
const places=split("Hafen Veluna|Sumpfsteg|Dschungelruinen|Hängebrücke|Wasserfall-Schrein|Baumkronen-Dorf|Ixolun-Pyramide|Smaragdener Turm|Prüfung am Turmfuß|Kristallriss|Wüstenrand|Stadt Qamis|Karawanenbasar|Palmenoase|Ruinen|Roter Canyon|Salzsee|Topasener Sonnenturm|Sonnenplatz-Prüfung|Sphinx|Salzmarsch|Drei Meereshöhlen|Steinerner Leuchtturm|Möwenhafen|Flussfurt-Brücke|Walddorf|Kliffwald|Azurener Turm|Prüfungsterrasse|Großer Strudel|Dorf am Bergfuß|Gefrorener See|Wachturm|Wikingerstadt|Frostgard|Eishöhlen|Gletschergrat|Amethystener Turm|Prüfungsplateau|Eisgipfel|Gezeitenwacht|Hafenmeer|Windmühleninsel|Wasserfallinsel|Sternwarte|Insel der Windkugel|Zerbrochene Insel|Silberner Turm|Turmgarten|Arena|Fachwerkviertel|Taverne am Fluss|Luftschiffwerft|Große Flussbrücke|Adelsviertel|Paradeplatz|Palastgärten|Palast|Goldener Turm|Schatten-Ich|Passweg|Das Graue Tor|Toter Wald|Zerbrochener Wachturm|Verlassenes Dorf|Kristallteich|Burgtreppe|Burghof|Prüfung des Grauen|Namenloser Ritter")
const story=split("Die letzte Fähre legt ab. Unter dem Steg bewegt sich ein Schatten gegen die Strömung. Halte den Weg zum Hafen frei.|Im Schlamm leuchten Fußspuren. Jede endet an einer Wurzel.|Auf einer Stele zählst du sechs farbige Kerben. Zwischen ihnen klafft ein frischer Riss.|Am anderen Ufer hängt die Glocke der Wache. Sie läutet von allein.|Hinter dem Wasserfall hörst du den Herzschlag des Waldes stocken.|Die Kinder werfen dir einen grünen Zweig zu. Er zeigt nach Ixolun.|Im Stein erkennst du das Herz von Amedina, noch ungeteilt.|Der Baum trägt schwarze Früchte. In jeder sitzt ein winziger Ritter.|„Kannst du wachsen lassen, was dir fremd ist?“|Unter der Rinde bittet eine leise Stimme um Hilfe.|Der Zweig schlägt mitten im Sand Wurzeln.|In Qamis werfen selbst die Laternen Schatten.|Ein Händler schenkt dir ein Glas mit singendem Sand.|Nur im Spiegel der Oase siehst du die zweite Sonne.|Ein Mosaik zeigt sechs Hände an einem Tor.|Die Felsen antworten auf jeden Schritt mit zweien.|Die Salzkruste bricht. Darunter liegt blaues Glas.|Am Mittag erlischt die Sonnenscheibe.|„Welche Farbe hat die Sonne im Schatten?“|Die Sphinx wechselt das Zeichen auf ihrer Stirn.|Die Flut bringt eine versiegelte Flasche zurück.|Nur aus der dritten Höhle weht warmer Wind.|Die Linse wirft einen schwarzen Strahl aufs Meer.|Die Möwen sitzen stumm auf den Masten.|Etwas zieht die Brücke flussaufwärts.|Ein Bootsbauer erkennt das Siegel auf der Flasche.|Ein Brief aus Valdoria warnt vor der siebten Stimme.|Die Kristallkrone spiegelt drei Monde.|„Vertraust du dem, was du siehst?“|Drei Riesen steigen auf. Nur einer verdrängt Wasser.|Über den Dächern steht ein Blitz still.|Unter dem Eis marschiert ein Heer.|Die Wache hat fünf Schläge aus dem Berg gehört.|In der Halle riecht es nach verbranntem Schnee.|Frostgards Schmiede bergen ein Stück grauer Rüstung.|Die Höhlen leiten jeden Funken zum Gipfel.|Eine Spur im Schnee endet mitten in der Luft.|Die Spitze des Turms zieht das Gewitter an.|„Finde die Ruhe im Sturm.“|Sechs Wege winden sich zum Auge des Sturms.|Die Flut hebt eine Insel aus dem Nebel.|Ein Kapitän wirft dir eine silberne Leine zu.|Das Windrad dreht rückwärts. Die Insel sinkt.|Ein Wasserfall trägt Federn nach oben.|Am Himmel fehlt ein ganzer Sternenbogen.|Die Kugel flüstert deinen Namen rückwärts.|Zwischen den Trümmern schwebt eine goldene Uhr.|Die Segel des Spiralturms stehen still.|„Wann lässt du los?“|Ein Schatten streift die Ränge der Arena.|Alle Uhren schlagen dreizehn.|Eine Pilotin schiebt dir einen Schlüssel zu.|Im gläsernen Hangar wartet das letzte Luftschiff. Schütze die Werft für die Flucht über den Pass.|Die Brücke hebt sich vor dem ersten Flüchtling.|Unter den goldenen Dächern liegt das Archiv des Pakts.|Sechs Banner verdecken das Bild eines siebten Hüters.|Die Hecken wachsen in die Vergangenheit.|Der Pakt verrät, wer das Gleichgewicht bewahrte. Die Sechs sperrten den Grauen aus.|„Was würdest du an deiner Stelle tun?“|Dein Spiegelbild hebt zuerst den Stab.|Das Luftschiff setzt dich vor dem schmalen Pass ab.|Sechs Steine glühen im Bogen. Auf der Rückseite fehlt jede Farbe.|Kein Ast knackt unter deinen Schritten.|Die Wachliste enthält nur eine leere Zeile.|Auf jedem Tisch steht ein unberührter Teller.|Der Kristall zeigt die Lücke zwischen den Farben.|Dein Anhänger wird mit jeder Stufe schwerer.|Ein Ritter sinkt vor dem leeren Thron auf die Knie.|„Gibt es in deiner Welt Platz für die Leere?“|Der Ritter legt seinen Namen in deine Hände. Deine Handflächen bleiben leer.")
const coords=['20 80 37 69 44 52 50 34 71 80 81 40 27 21 87 30 78 49 86 65','49 87 24 68 35 58 26 23 48 28 62 35 81 42 61 48 58 58 78 73','57 91 81 70 41 39 42 23 48 15 57 9 73 15 81 27 75 40 19 87','64 91 36 66 30 47 23 28 54 28 86 30 71 15 48 6 46 17 26 11','28 86 50 71 23 61 57 50 86 39 54 37 54 20 72 22 71 31 35 11','14 55 27 59 34 79 48 52 80 68 82 48 66 36 74 23 63 10 76 9','50 94 49 81 32 70 37 55 55 47 51 35 43 29 49 23 61 17 49 10']
const routes=[
'38 46 56 60 49 60 76 54 47','63 42 22 47 70 46 27 42 54','41 55 33 43 51 40 54 60 60','49 49 49 49 49','29 31 35 75 88 85 60','37 53 49 34 71 49 67 48','50 50 31 45 57 37 55 60','53 47 18 42 71 40 13 24','50 50 50 50','33 42 57 43 49 68',
'55 49 39 65 82 58 43 31','51 52 79 49 21 49 21','43 54 68 52 38 60 66 50','60 54 64 79 54 27 37 48 39','50 44 14 29 53 78','38 44 11 39 53 18 42 62','74 56 51 27 38 50 38 31','48 48 78 90 60 29','35 34 15 15 25 15 10','28 38 51 65 40 24',
'46 67 54 30 26 38 28','57 48 50 35 49 29 19 12','50 68 46 66 46 80 91','64 48 26 58 78 35 42','25 32 34 64 55 31 33 45','42 36 69 74 35 56 65','52 69 62 39 40 43 44','48 68 56 26 19 36 53','44 42 19 12 41 45','68 64 18 6 28 63 53',
'57 60 42 60 43 57 62','52 72 80 71 44 28','33 16 31 47 17 31 52','54 52 37 52 73 54 49','73 56 68 83 63 42 29','31 32 57 43 28 20','41 67 39 65 28 72 37 44','53 53 70 22 67 16 35','51 48 24 26 35 29','50 63 58 47',
'32 45 37 53 28 65','49 48 40 24 39 49','35 43 55 22 39 53 76','41 45 33 56 62 22 34','25 50 77 52 25 50','50 51 25 16 37 51','43 55 22 51 64 48 74 50 29','19 18 43 51 51','35 31 25 38 49','42 52 71 48',
'38 45 66 68 47 35 32','49 52 77 79 56 23','51 39 57 66 35 5','64 64 75 80 61 25','61 52 52 44 48 48','49 49 49 49','49 47 18 40 52','50 46 37 68 32 49 50','50 49 49 49','48 49 48 48',
'53 48 67 46 57 48 54','48 51 39 50 49 49','41 47 65 27 56 24 51','49 64 29 74 29 68 56','55 59 11 39 66','51 45 28 20','30 62 20 48 23','39 42 49 49','50 49 50 49','51 62 34 75 43 52']
let save={open:0,stars:{},sound:true,fx:true},local=true,g=null,speed=1,ctx,ac,notice,chosen=0,mode=0
try{Object.assign(save,JSON.parse(localStorage.amedina2||'{}'))}catch{local=false}
function persist(){try{localStorage.amedina2=JSON.stringify(save)}catch{local=false}}
function btn(t,a,c='',off=false){return '<button class="'+c+'" '+(off?'disabled':'onclick="'+a+'"')+'>'+t+'</button>'}
function popup(t,s,b){dlg.innerHTML='<h2>'+t+'</h2><p>'+s+'</p>'+b;dlg.showModal()}
function say(t){$('#note').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('#note').textContent='',2100)}
function page(i,s){dlg.close();g=null;$('#back').style.backgroundImage='url('+art[i]+')';main.innerHTML=s;scrollTo(0,0)}
music.loop=true;music.volume=.28
function audio(){if(save.sound)music.play().catch(()=>{});else music.pause()}
document.addEventListener('click',audio)
function ping(f){if(!save.fx)return;try{ac??=new AudioContext();let o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.value=.045;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.22);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+.23)}catch{}}
function label(i){return (1+Math.floor(i/10))+'-'+(i%10+1)+' · '+places[i]}
function home(){page(0,'<div class="hero" aria-label="Amedina – Die Sieben Türme" style="background-image:url('+art[0]+')"><div class="menu">'+btn(save.run?'Weiter spielen':save.open?'Weiter · '+label(save.open):'Reise beginnen','resume()','gold')+btn('Kampagne','world()')+btn('Duell gegen KI','duel()')+btn('Einstellungen','settings()')+'<small>AMEDINA   ◆   0.9</small></div></div>')}
function settings(){popup('Einstellungen',local?'Fortschritt und laufende Partie werden lokal in diesem Browser gesichert.':'Speichern ist hier gesperrt. Nutze einen normalen Browser.',btn('Musik '+(save.sound?'an':'aus'),'save.sound=!save.sound;persist();settings()')+btn('Effekte '+(save.fx?'an':'aus'),'save.fx=!save.fx;persist();settings()')+btn('Zurück','dlg.close()','wide'))}
function world(){page(1,'<div class="grid"><div class="map" style="background-image:url('+art[1]+')">'+(save.open<60?'<div style="position:absolute;inset:10% 22% 55% 36%;background:radial-gradient(#121820 45%,transparent 73%);display:grid;place-items:center;font-size:30px">?</div>':'')+'</div><div class="pane"><div class="tag">'+Object.keys(save.stars).length+' / 70 Level</div><h1>Weltkarte</h1><p>Das Herz von Amedina ist zerbrochen. Folge dem Riss und vereine die sechs Farbkräfte.</p><div class="list">'+realms.map((n,i)=>btn((i+1)+'　'+(i===6&&save.open<60?'Versiegelt':n)+'　'+(i*10>save.open?'⚿':Object.keys(save.stars).filter(k=>Math.floor(k/10)==i).length+'/10'),'chapter('+i+')',Math.floor(save.open/10)==i?'gold':'',i*10>save.open)).join('')+'</div>'+btn('‹ Hauptmenü','home()','wide')+'</div></div>')}
function chapter(c){let a=coords[c].split(' '),m='',s='';for(let j=0;j<10;j++){let i=c*10+j,f='brief('+i+')',cl=i==save.open?'gold':'';m+=btn(j+1,f,'pin '+cl,i>save.open).replace('<button','<button style="left:'+a[2*j]+'%;top:'+a[2*j+1]+'%"');s+=btn(label(i)+' '+('★'.repeat(save.stars[i]||0)),f,cl,i>save.open)}
page(c+2,'<div class="grid"><div class="map" style="background-image:url('+art[c+2]+')">'+m+'</div><div class="pane"><div class="tag">Kapitel '+(c+1)+'</div><h1>'+realms[c]+'</h1><div class="list">'+s+'</div>'+btn('‹ Weltkarte','world()','wide')+'</div></div>')}
const tips=split('Zerstöre zuerst die drei Wurzeln. Tippe auf sie, um das Feuer zu bündeln.|Die Glyphe wechselt. Halte Kristall und Natur bereit. Andere Kräfte wirken zu 25 %.|Nur der echte Riese trägt eine Krone. Die Strömung kehrt sich um.|Sechs Spiralen münden im Sturm. Fünf Durchbrüche lösen einen Blitzschlag aus.|Schieße beim Tiefflug. Federn blockieren abwechselnd Podeste.|Zerstöre die drei Uhrwerke vor dem Zeitsprung. Trenne die Zwillinge durch Verlangsamung.|In Phase zwei wirken 15 Sekunden lang nur Kristalle.')
function brief(i){if(i>save.open)return;let c=Math.floor(i/10);popup(label(i),story[i]+'<br><br>'+(i%10==9?bosses[c]+' · '+tips[c]:i%10==8?mages[c]+' Zauberer fordert dich zum Duell.':'Beschwöre auf den + Podesten Elementare. Die Schatten laufen von den roten Pfeilen zum blauen Kristall.')+(save.run?'<br><small>Ein Start ersetzt die laufende Partie.</small>':''),btn('Zurück',g?.end?'world()':'dlg.close()')+btn(i%10==8?'Fraktion wählen':'Verteidigen',i%10==8?'duel('+i+')':'start('+i+')','gold'))}
function duel(i=-1){chosen=0;mode=0;page(1,'<div class="pane" style="max-width:560px;margin:auto"><div class="tag">10 Runden · 20 Leben</div><h1>Duell gegen KI</h1><p>Baue auf der linken Lane. Sende rechts Verstärkung für die Schatten, um dein Einkommen zu steigern. In Runde 5 und 9 erhält das höchste Gebot den Grauen. Bei Gleichstand nach Runde 10 zählen Abschüsse, dann Mana.</p><p class="sub">Blitz › Wasser › Sand › Licht › Natur › Wind › Blitz<br>Konter ±30 % · Kristall bleibt neutral.</p><h3>Deine Fraktion</h3><div class="chips">'+el.map((e,k)=>btn(e+(i>=0&&k>Math.floor(i/10)?' · nach Kapitel '+k:''),'chosen='+k+';mark(this)',k?'':'on',i>=0&&k>Math.floor(i/10))).join('')+'</div><p>'+(i<0?'Gegner <select style="background:#173039" id="opp">'+mages.map((m,k)=>'<option value="'+(k+1)+'">'+m+' Zauberer</option>').join('')+'</select>':mages[Math.floor(i/10)]+' Zauberer')+'</p>'+btn('Zurück',i<0?'home()':'chapter('+Math.floor(i/10)+')')+btn('Duell beginnen','start('+i+',true,chosen,'+(i<0?"Number($('#opp').value)":Math.floor(i/10)+1)+')','gold')+'</div>')}
function mark(b){for(let x of b.parentNode.children)x.classList.toggle('on',x===b)}
function path(points){let len=0;points.forEach((p,j)=>{if(j)len+=dist(p,points[j-1]);p.d=len});return {points,len}}
function pos(p,d){let j=1;while(j<p.points.length-1&&p.points[j].d<d)j++;let a=p.points[j-1],b=p.points[j],t=Math.min(1,Math.max(0,(d-a.d)/(b.d-a.d)));return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
function terrain(i,D){
let paths=[],pads=[]
if(D){for(let s of [0,1]){paths.push(path([{x:100+s*200,y:15},{x:100+s*200,y:480}]));for(let j=0;j<8;j++)pads.push({s,x:100+200*s+(j%2?54:-54),y:48+j*55})}}
else if(i==39){for(let j=0;j<6;j++){let a=j*Math.PI/3;paths.push(path(Array.from({length:50},(_,k)=>({x:200+(188-k*3.8)*Math.cos(a+k*.036),y:250+(188-k*3.8)*Math.sin(a+k*.036)}))));pads.push({s:0,x:200+145*Math.cos(a+.93),y:250+145*Math.sin(a+.93)})}}
else{
let a=routes[i].split(' '),top=i%10==9?178:i>=40&&i<50?58:32,bot=i>=40&&i<50?442:483
let p=path(a.map((x,j)=>({x:4*x,y:bot-(bot-top)*j/(a.length-1)})));paths.push(p)
let samples=Array.from({length:151},(_,k)=>pos(p,p.len*k/150))
for(let j=0;j<8;j++){let b=pos(p,p.len*(j+.5)/8),best=Infinity,q
for(let x=25;x<380;x+=9)for(let y=30;y<476;y+=9){let v={x,y,s:0},d=dist(v,b);if(d>135||pads.some(r=>dist(r,v)<62))continue
let score=d+((x>b.x)==!!(j%2)?0:21);if(score<best&&samples.every(r=>dist(r,v)>42)){q=v;best=score}}
if(q)pads.push(q)}
}return {paths,pads}}
const names=['Kristallling|Splitterwächter|Klangkristall','Rankenwichtel|Dornenhirsch|Baumhüter','Sandskarabäus|Dünenfuchs|Sonnensphinx','Tropfenkobold|Wellenross|Tidenriese','Funkenimp|Sturmfalke|Donnerkoloss','Wolkenwicht|Sturmschwinge|Himmelsleviathan','Lichtmotte|Strahlenlöwe|Sonnenwächter'].map(split)
function side(D){return {mana:D?100:170,hp:20,income:20,bid:0,sent:0,kills:0}}
function start(i,D=false,f=0,foe=0){let c=Math.max(0,Math.floor(i/10));let state={i,c,D,f,foe,w:0,max:D?10:4+i%3,t:0,clock:30,active:false,sel:-1,kind:f,type:0,team:[side(D),side(D)],mon:[],shot:[],cd:0,nova:0,charge:0,id:0,focus:0,phase:0,grey:-1,ai:1,...terrain(i,D)};mount(state)}
function mount(state){let i=state.i<0?8:state.i;page(i+9,'<div class="grid"><canvas width="800" height="1000"></canvas><div class="pane"><div class="tag">'+(state.D?'Duell · '+mages[state.foe-1]+' Zauberer':realms[state.c])+'</div><h2>'+(state.i<0?'Arena':label(i))+'</h2><div class="stats" id="stats"></div><div id="panel"></div><div class="row">'+btn('Ⅱ Pause','pause()')+btn(speed+'×','speed=speed==1?2:speed==2?4:1;this.textContent=speed+String.fromCharCode(215)')+btn('Hilfe','help()')+'</div></div></div>'.replace('speed+"×"',"speed+'×'"))
g=state;ctx=$('canvas').getContext('2d');ctx.scale(2,2);$('canvas').style.backgroundImage='url('+art[i+9]+')';$('canvas').onclick=e=>{let b=e.target.getBoundingClientRect(),v={x:400*(e.clientX-b.left)/b.width,y:500*(e.clientY-b.top)/b.height},p=g.pads.find(p=>!p.s&&dist(v,p)<31);if(p)g.sel=g.pads.indexOf(p);else{let m=g.mon.find(m=>!m.s&&dist(m,v)<24);g.focus=m?.id||0;g.sel=-1}ui()};ui();checkpoint()}
function checkpoint(){if(g&&!g.end){save.run=g;persist()}}
function resume(){if(save.run)mount(save.run);else brief(save.open)}
function pause(){if(!g||g.end)return;checkpoint();popup('Pause','Dein Spielstand bleibt beim Verlassen erhalten.',btn('Weiter','dlg.close()','gold')+btn('Neu starten','retry()')+btn('Hauptmenü','home()'))}
function retry(){start(g.i,g.D,g.f,g.foe)}
function help(){popup('Spielregeln','Tippe auf + und beschwöre ein Elementar. Es feuert automatisch. Tippe auf einen Gegner, um ihn zu markieren. Ein erneuter Tipp auf ein besetztes Podest öffnet die Aufwertung.<br><br>♥ Leben · ◆ Mana · ✦ Ladung durch Abschüsse. Der Regen trifft alle Gegner, die Nova verbraucht 100 Ladung.<br><br>'+(g.D?'Links verteidigst du. Senden kostet 20 und erhöht dein Einkommen dauerhaft um 4. In der Auktion zahlt nur der Gewinner. Der Graue lähmt die gegnerische Verteidigung kurzzeitig.':'Jeder besetzte Platz erhöht Baukosten um 18 % und Stufenkosten um 9 %. Auf Stufe 4 und 7 wählst du eine Form. Ein Boss am Ziel beendet den Kampf.'),btn('Weiter','dlg.close()'))}
function count(s){return g.pads.filter(p=>p.s===s&&p.u).length}
function cost(p){let n=count(p.s),u=p.u;return g.D?(u?20+u.l*11:32):R((u?(22+u.l*12)*(1+n*.09):48*(1+n*.18))*(1+g.c*.035+g.i%10*.009))}
function buy(p,k,t,b=0){let a=g.team[p.s],v=cost(p);if(p.lock>g.t||v>a.mana||p.u?.l>=(g.D?3:9))return
a.mana-=v;if(!p.u)p.u={k,t,l:1,paid:v,wait:0,hits:0};else{let u=p.u;u.l++;u.paid+=v;if(u.l==4)u.a=b;if(u.l==7)u.b=b}}
function act(b){let p=g.pads[g.sel];if(b==-1){g.team[0].mana+=Math.floor(.7*p.u.paid);delete p.u}else buy(p,g.kind,g.type,b);ping(635);ui();checkpoint()}
function range(u){return [148,112,105][u.t]+u.l*4+(u.a===1?38:0)}
function power(u){return [19,8,17][u.t]*(1+(u.l-1)*.62)*(u.a===0?1.38:1)*(u.b===0?1.6:1)*(g.D?1:1+g.c*.08)}
function unitName(u){return names[u.k][u.t]+(u.l>=4?(u.a?' · Fernsicht':' · Kraft'):'')+(u.l>=7?(u.b?' · Echo':' · Zorn'):'')}
function stats(){let a=g.team[0];$('#stats').innerHTML='<span class="danger">♥ '+a.hp+'</span><span style="color:#8de6ff">◆ '+a.mana+'</span><span>'+(g.D?'Runde ':'Welle ')+Math.min(g.max,g.w+(!g.active&&g.D?1:0))+'/'+g.max+'</span>'+(g.D?'<span>KI ♥ '+g.team[1].hp+'</span>':'')}
function auction(){return g.D&&!g.active&&[4,8].includes(g.w)}
function ui(){if(!g||g.end)return;stats();let a=g.team[0],p=g.pads[g.sel],u=p?.u,D=g.D,s='',v=p&&cost(p),ban=p?.lock>g.t
if(!p)s='<div class="info">'+(g.phase?bosses[g.c]+' · Phase '+g.phase+'<br>'+warning():D?'Links verteidigen · rechts angreifen<br>Einkommen +'+a.income+' ◆ · KI '+g.team[1].mana+' ◆':count(0)?'Tippe auf ein Elementar zum Aufwerten oder auf einen Gegner als Ziel.':'Tippe auf ein goldenes + am Weg. Beschwöre dann dein erstes Elementar.')+'</div>'
else if(ban)s='Podest versiegelt'
else if(!u){
if(!D)s+='<div class="chips">'+el.slice(0,g.c+1).map((e,k)=>btn(e,'g.kind='+k+';ui()',g.kind===k?'on':'')).join('')+'</div>'
s+='<div class="chips">'+names[g.kind].map((e,k)=>btn(e,'g.type='+k+';ui()',g.type===k?'on':'')).join('')+'</div><div class="info">'+['Weitschuss','Schnellfeuer','Flächenschaden'][g.type]+' · '+['jeder 4. Treffer doppelt','Wurzeln bremsen','Sandexplosion','starke Verlangsamung','Kettenblitz','Rückstoß','Zeitstopp'][g.kind]+'</div>'+btn('Beschwören · '+v+' ◆','act(0)','gold wide',a.mana<v)}
else{s='<b>'+unitName(u)+' · Stufe '+u.l+'</b><div class="info">'+R(power(u))+' Schaden · '+range(u)+' Reichweite</div><div class="row">'
if(!D&&[3,6].includes(u.l))s+='</div><small>'+(u.l==3?'Kraft +38 % Schaden · Fernsicht +38 Reichweite':'Zorn +60 % Schaden · Echo trifft ein zweites Ziel')+'</small><div class="row">'+btn((u.l==3?'Kraft':'Zorn')+' '+v,'act(0)','gold',v>a.mana)+btn((u.l==3?'Fernsicht':'Echo')+' '+v,'act(1)','',v>a.mana)
else if(u.l<(D?3:9))s+=btn('Stufe '+(u.l+1)+' · '+v+' ◆','act(0)','gold',v>a.mana)
s+=btn('Abreißen +'+Math.floor(u.paid*.7),'act(-1)')+'</div>'}
if(D&&!g.active)s+='<div class="row">'+btn('Senden 20 · '+a.sent,'send(0)','',a.mana<20)+(auction()?btn('Gebot +10 · '+a.bid,'bid()','',a.mana<a.bid+10):'')+'</div>'
if(g.active)s+='<div class="row">'+btn((g.f?el[g.f]+'regen':'Splitterregen')+(g.cd>0?' '+Math.ceil(g.cd)+' s':''),'spell(false)','',g.cd>0)+btn(el[g.f]+'nova '+g.charge+'%','spell(true)','',g.charge<100)+'</div>'
else s+=btn((D?'Bereit · '+Math.ceil(g.clock)+' s':'Welle '+(g.w+1)+' starten'),'wave()','gold wide',!D&&!count(0))
if($("#panel").dataset.last!==s){$("#panel").innerHTML=s;$("#panel").dataset.last=s}}
function bid(){g.team[0].bid+=10;ui()}
function send(s){let a=g.team[s];if(a.mana>=20){a.mana-=20;a.income+=4;a.sent++;if(!s)ui()}}
function ai(){let a=g.team[1],pads=g.pads.filter(p=>p.s&&(!p.u||p.u.l<3));pads.sort((x,y)=>cost(x)-cost(y));if(auction()&&g.clock<9&&!a.bid)a.bid=Math.min(a.mana,10*(1+Math.floor(Math.random()*3)))
if(a.mana-a.bid>=20&&(count(1)>=Math.min(4,2+Math.floor(g.w/3))||!pads.length)&&a.sent<1+Math.floor(g.w/6))send(1)
else if(pads.length&&cost(pads[0])<=a.mana-a.bid)buy(pads[0],g.foe%7,count(1)%3)}
function wave(){if(g.active||g.end)return;if(g.D){for(let j=0;j<10;j++)ai()
if(auction()){let [a,b]=g.team;a.bid=Math.min(a.bid,a.mana);g.grey=a.bid===b.bid?-1:a.bid>b.bid?0:1;if(g.grey>=0)g.team[g.grey].mana-=g.team[g.grey].bid;say('Gebote '+a.bid+' / '+b.bid+' · '+['Gleichstand','Du gewinnst','KI gewinnt'][g.grey+1]);a.bid=b.bid=0}else g.grey=-1}
g.w++;g.active=true;g.clock=0;g.cast=false;g.spawn=0;g.next=0;g.sel=-1;g.amount=g.D?6+g.w:5+2*g.w+Math.floor(g.c/2);if(!g.D&&g.i%10==9&&g.w==g.max)boss();ui();checkpoint()}
function enemy(s=0,opt={}){let n=g.spawn,fast=n%5==3,tank=n%6==5,hp=(g.D?22+g.w*11+g.w*g.w*.69:27+g.c*10+g.i%10*2+g.w*12+g.c*g.w*2.15)*(tank?1.75:fast?.78:1),lane=g.D?s:n%g.paths.length
let m={id:++g.id,s,lane,d:0,hp,speed:(fast?55:tank?23:34)+(g.D?g.w*.8:g.c),fast,tank,k:g.D?(s?g.f:g.foe%7):1+((g.c+n)%6),...opt};m.max=m.hp;Object.assign(m,pos(g.paths[m.lane],m.d));g.mon.push(m);return m}
function boss(){g.phase=1;g.leaks=0;g.event=7;g.mirror=0;let h=1430+g.c*398;enemy(0,{boss:true,hp:h,speed:g.paths[0].len/48,k:0})
if([0,5].includes(g.c))for(let j=0;j<3;j++){enemy(0,{obj:true,d:g.paths[0].len*(.2+.29*j),speed:0,hp:95+g.c*18});if(!g.c){let p=g.pads.find(p=>!p.u&&!p.lock);if(p)p.lock=g.t+90}}
if(g.c==2)for(let j of [1,2])enemy(0,{fake:true,hp:90,d:j*42,speed:9})}
function warning(){return [g.mon.some(m=>m.obj)?'Wurzeln zuerst zerstören!':'Riss beschleunigt', 'Glyphe · '+el[Math.floor(g.clock/6)%2],g.clock%10>8?'Strudel!':'Achte auf die Krone',g.leaks+' / 5 Ladungen',low()?'Tiefflug!':'Außer Reichweite',g.mon.some(m=>m.obj)?'Uhrwerke zerstören':'Zeitsprung gebannt',g.silence>g.t?'Nur Kristall!':'Ritter im Anmarsch'][g.c]}
function low(){return g.clock%7<(g.phase==3?3:4.7)}
function strike(m,d,k){if(m.hp<=0)return
if(g.silence>g.t&&k)return
if(m.boss){if(!g.c&&g.mon.some(m=>m.obj)||g.c==4&&!low())return;if(g.c==1&&k!=Math.floor(g.clock/6)%2)d*=.25;if(g.c==4&&g.phase==3)d*=2}
let beats=[0,5,6,2,3,4,1];if(k&&m.k&&!(g.phase&&g.c==6))d*=beats[k]==m.k?1.3:beats[m.k]==k?.7:1
m.hp-=d;m.flash=g.t+.09}
function spell(n){if(!g.active||(n?g.charge<100:g.cd>0))return;if(n)g.charge=0;else g.cd=17
for(let m of g.mon)if(!m.s){strike(m,(n?128:48)+g.c*8,g.f);m.slow=g.t+(n?3:1);g.shot.push({x:m.x-25,y:m.y-95,b:m.x,e:m.y,col:colors[g.f],life:.32})}ping(980);ui()}
function fire(p,dt){let u=p.u;if(!u||p.lock>g.t||g.D&&g.grey==1-p.s&&g.clock<4)return
u.wait-=dt;if(u.wait>0)return
let targets=g.mon.filter(m=>m.s==p.s&&m.hp>0&&dist(m,p)<=range(u)&&!(m.boss&&(g.c==4&&!low()||!g.c&&g.mon.some(a=>a.obj))))
targets.sort((a,b)=>(b.id==g.focus)-(a.id==g.focus)||Number(!!b.obj)-Number(!!a.obj)||b.d-a.d)
let m=targets[0];if(!m)return
u.wait=[.86,.34,.98][u.t];u.hits++
let d=power(u),k=u.k;strike(m,d*(!k&&u.hits%4==0?2:1),k)
if(k==1||k==3||k==6&&u.hits%3==0){m.slow=g.t+1.3;m.factor=k==1?.68:k==3?.45:0}
if(k==5&&!m.obj)m.d=Math.max(0,m.d-(m.boss?.8:5))
for(let a of g.mon)if(a!=m&&a.s==m.s&&(u.t==2||k==2)&&dist(a,m)<53)strike(a,d*.54,k)
if(targets[1]&&(k==4||u.b===1))strike(targets[1],d*.77,k)
g.shot.push({x:p.x,y:p.y,b:m.x,e:m.y,col:colors[k],life:.17})}
function bossStep(dt){let b=g.mon.find(m=>m.boss&&m.hp>0);if(!b)return
let c=g.c,phase=b.hp/b.max<.33?3:b.hp/b.max<.66?2:1,units=g.pads.filter(p=>p.u).sort((a,b)=>power(b.u)-power(a.u))
if(phase>g.phase){g.phase=phase;say('Phase '+phase+' · '+warning());if(c==6&&phase==2)g.silence=g.t+15
if(c==1)b.d=phase==2?g.paths[0].len*.49:g.paths[0].len*.23
if(c==5&&phase==3)enemy(0,{twin:true,d:b.d,hp:b.hp*.65,speed:b.speed*1.6})
if([0,1].includes(c))for(let j=0;j<4;j++)enemy(0,{d:j*17,speed:45,hp:64})}
if(c==5){let t=g.mon.find(m=>m.twin);if(t&&dist(b,t)<45){t.hp=Math.min(t.max,t.hp+dt*14);b.hp=Math.min(b.max,b.hp+dt*14)}
if(g.clock>=30&&!g.reset&&g.mon.some(m=>m.obj)){g.reset=true;for(let m of g.mon)if(!m.obj)m.d*=.5;for(let p of units)p.u.l=Math.max(1,p.u.l-1);say('Zeitsprung!')}}
if(g.clock>=g.event){g.event+=6
if(c==0)enemy(0,{hp:60,speed:56})
if(c==2){let f=g.mon.find(m=>m.fake);if(f)[f.d,b.d]=[b.d,f.d];else enemy(0,{fake:true,hp:80,d:30})}
if(c==4||c==6||c==5){let p=units[Math.floor(g.clock/6)%units.length];if(c==5)p=units[0];if(p){p.lock=g.t+(c==5?3:2);if(c==5)enemy(0,{hp:power(p.u)*4,k:p.u.k,speed:32})}
if(c==4)g.pads[Math.floor(g.clock/6)%g.pads.length].lock=g.t+5
if(c==6&&phase==3)enemy(0,{d:g.paths[0].len/2,hp:130})}}}
function step(dt){g.t+=dt;g.shot=g.shot.filter(q=>(q.life-=dt)>0)
if(!g.active){if(g.D){g.clock-=dt;if((g.ai-=dt)<=0){ai();g.ai=3}if(g.clock<=0)wave()}return}
g.cd=Math.max(0,g.cd-dt);g.clock+=dt
if(g.D&&g.w==10&&g.spawn==0){for(let side of [0,1])enemy(side,{hp:640,speed:24,tank:true})}
if(g.clock>=g.next&&g.spawn<g.amount+(g.D?Math.max(...g.team.map(a=>a.sent)):0)){g.next+=g.D?.82:.94;if(!g.D||g.spawn<g.amount+g.team[1].sent)enemy(0,g.D&&g.spawn>=g.amount?{tank:true,hp:85+g.w*19}:{});if(g.D&&g.spawn<g.amount+g.team[0].sent)enemy(1,g.spawn>=g.amount?{tank:true,hp:85+g.w*19}:{});g.spawn++}
if(g.phase)bossStep(dt);if(g.D&&g.clock>=6&&!g.cast){g.cast=true;for(let m of g.mon)if(m.s)strike(m,46,g.foe%7)}
for(let m of g.mon){let v=m.slow>g.t?m.boss?.8:m.factor??.5:1
if(g.phase){if(!g.c&&!m.boss)v*=1.24;if(g.c==2&&g.clock%10>8||g.c==3&&g.phase==3&&g.clock%6>5)v*=-1
if(g.phase==3&&(g.c==3||g.c==6))v*=1.5}
m.d=Math.max(0,m.d+dt*m.speed*v);let route=g.paths[m.lane];Object.assign(m,pos(route,m.d))
if(m.d>=route.len){m.leak=true;m.hp=0;g.team[m.s].hp-=m.boss||m.twin?20:m.tank?2:1
if(g.c==3&&g.phase&&++g.leaks==5){g.leaks=0;let p=g.pads.filter(p=>p.u).sort((a,b)=>b.u.l-a.u.l)[0];if(p)p.lock=g.t+4}}}
for(let p of g.pads)fire(p,dt)
for(let m of [...g.mon])if(m.hp<=0&&!m.leak){let a=g.team[m.s];a.kills++;if(!g.D)a.mana+=m.tank?10:6;if(!m.s)g.charge=Math.min(100,g.charge+6)
if(m.fake)enemy(0,{hp:48,d:m.d,speed:44});if(m.boss)ping(920);if(m.obj&&!g.c){let p=g.pads.find(p=>p.lock>g.t);if(p)p.lock=0}}
g.mon=g.mon.filter(m=>m.hp>0)
let [a,b]=g.team
if(a.hp<=0||b.hp<=0)return finish(a.hp>b.hp)
if(g.spawn>=g.amount+(g.D?Math.max(...g.team.map(a=>a.sent)):0)&&(!g.mon.length||g.D&&g.clock>=45)){
g.active=false;g.clock=30;g.ai=1;g.mon=[]
if(g.w>=g.max)return finish(!g.D||a.hp>b.hp||a.hp==b.hp&&(a.kills>b.kills||a.kills==b.kills&&a.mana>=b.mana))
for(let t of g.team){t.mana+=g.D?t.income+Math.min(10,Math.floor(t.mana*.1))+Math.max(0,20-t.hp):55+g.w*7;t.sent=0}
g.cd=0;ping(780);ui();checkpoint()}}
function finish(win){if(g.end)return;g.end=true;delete save.run;let i=g.i,a=g.team[0],n=a.hp==20?3:a.hp>=10?2:1
if(win&&i>=0){save.stars[i]=Math.max(n,save.stars[i]||0);save.open=Math.max(save.open,Math.min(69,i+1))}
persist();ping(win?870:124);let txt=win?'★'.repeat(n)+' · '+a.hp+' Leben · '+a.kills+' besiegt':'Die Schatten haben deine Verteidigung durchbrochen.'
if(g.D)txt='Du '+a.hp+' ♥ / '+a.kills+' Abschüsse · KI '+g.team[1].hp+' ♥ / '+g.team[1].kills+' Abschüsse'
if(win&&i==69)return popup('Das Herz von Amedina','Der Ritter öffnet die Hand. Welchen Pakt schließt du mit dem Grauen?',btn('Die Kräfte vereinen','ending(1)')+btn('Den Hüter befreien','ending(2)'))
if(win&&i>=0&&i%10==9)txt+='<br>'+el[g.c+1]+' freigeschaltet. '+realms[g.c+1]+' wartet.'
popup(win?'Sieg':'Niederlage',txt,(win&&i>=0?btn('Weiter','brief('+(i+1)+')','gold'):btn('Erneut','retry()','gold'))+btn(i<0?'Hauptmenü':'Weltkarte',i<0?'home()':'world()'))}
function ending(n){save.ending=n;persist();popup('Amedina',n==1?'Zwischen den sechs Farben bleibt eine feine graue Linie. Zum ersten Mal schlägt das Herz, ohne zu brechen.':'Der Ritter legt sein Schwert nieder. Hinter dem offenen Tor wächst der erste grüne Zweig.',btn('Weltkarte','world()'))}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function circle(x,y,r,c,l=0){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(l){ctx.lineWidth=l;ctx.strokeStyle=c;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}}
function textAt(s,x,y,c='#fff3c3',size=15){ctx.fillStyle=c;ctx.font='bold '+size+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y)}
function line(a,b,c,w){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
const bodies=['...11...|..1221..|.123321.|.123321.|.122221.|..1221..|...11...','1......1|12....21|.122221.|.123321.|12222221|.122221.|.1....1.','...11...|..1221..|1.1221.1|21122112|.123321.|.122221.|..1..1..','1......1|.1.11.1.|.111111.|11211211|.111111.|..1111..|.11..11.','1..11..1|21122112|.111111.|11311311|.111111.|11122111|11....11'].map(split)
const beasts=[
'..2..22.2...|.122.22.221.|122222222221|112222122211|..11222211..|...131131...|.2111111121.|.2121111121.|121111111121|.1.121121.1.|..112..211..|.2211..1122.',
'.2222222222.|.1212222121.|.2121111212.|.2113113112.|.2211111122.|.1221111221.|..12222221..|...121121...|..21222212..|.1211111121.|1221....1221|2222....2222',
'..2.2..2.2..|..22222222..|.1222222221.|.1211111121.|.1123113211.|..12211221..|.2212222122.|221122221122|21.122221.12|2.21211212.2|.22.2112.22.|22.22..22.22',
'.....22.....|...22112....|.2112111121.|.1123113211.|211121121112|112212212211|112112211211|121122112121|21.111111.12|...211112...|..112..211..|.1122..2211.',
'2..........2|22..2..2..22|122.1221.221|122211112221|.1223113221.|.1122222211.|..11211211..|...121121...|....1221....|.....12.....|....21......|...22.......',
'.....22.....|....1221....|...121121...|..12111121..|..11311311..|...121121...|.2221221222.|.1122112211.|211121121112|...122221...|..12211221..|.1111..1111.',
'.....22.....|....221.....|...111111...|..12222221..|..11111111.3|..12311321.3|...111111..3|.12221122213|.11112211122|.121111121.2|..111..111..|..122..221..'
].map(split)
function sprite(x,y,t,col,z,beat){let a=t===4?beasts[g.c]:bodies[t];if(t===4)z=4;x=R(x-a[0].length*z/2);y=R(y-a.length*z/2+Math.sin(g.t*5+beat)*2)
for(let j=0;j<a.length;j++)for(let k=0;k<a[j].length;k++){let v=a[j][k];if(v!='.')rect(x+k*z,y+j*z,z+.2,z+.2,v==1?'#151329':v==2?col:'#fff9da')}}
function draw(){let h=ctx;h.clearRect(0,0,400,500);rect(0,0,400,500,g.D?'#081021a8':'#08121d42')
h.lineCap='round';for(let p of g.paths){for(let [c,w] of [['#28161185',23],['#ffce8459',17]]){h.beginPath();for(let v of p.points)h.lineTo(v.x,v.y);h.strokeStyle=c;h.lineWidth=w;h.stroke()}
for(let d=g.t*23%32;d<p.len;d+=32){let v=pos(p,d);circle(v.x,v.y,2.1,'#ffecb6cb')}
let a=p.points[0],b=p.points.at(-1);circle(a.x,a.y,14,'#611f2e');textAt(g.D?'▼':'▲',a.x,a.y);circle(b.x,b.y,16,'#12304c');textAt('◆',b.x,b.y,'#79f8ff',24)}
let sel=g.pads[g.sel];if(sel){let r=range(sel.u||{l:1,t:g.type});circle(sel.x,sel.y,r,'#7aeafa22');circle(sel.x,sel.y,r,'#c9ffffb8',1)}
for(let p of g.pads){let {x,y,u}=p;circle(x,y+3,21,'#100e12bd');circle(x,y,19,p.s?'#402338':'#10292e');circle(x,y,18,p===sel?'#ffffff':p.s?'#efa298':'#f1cb85',p===sel?4:2)
if(!u)textAt(p.s?'·':'+',x,y,'#ffe7a4',26)
else{sprite(x,y-3,u.t,colors[u.k],3+Math.floor(u.l/4),x);ornament(p);if(u.l>=4){for(let sign of [-1,1]){let dx=sign*(u.a?16:10);line({x:x+dx,y:y-9},{x:x+dx+sign*3,y:y-16},colors[u.k],3)}}
if(u.l>=7)for(let i=0;i<3;i++){let a=g.t*2+i*2.094;circle(x+22*Math.cos(a),y+22*Math.sin(a),3,u.b?'#dcffff':'#ffd584')}
circle(x+13,y+12,9,'#061322');textAt(u.l,x+13,y+12,'white',13)}
if(p.lock>g.t)textAt('×',x,y,'#ff7755',36)}
for(let m of g.mon){let {x,y}=m,z=m.boss||m.fake?6:m.tank||m.obj?4:3
if(g.phase&&g.c==1&&g.clock%9>7&&y>240&&y<350&&!m.boss)continue
circle(x,y+6,z*3.5,'#0b0c1b88');if(m.id==g.focus)circle(x,y,z*4.5,'#fff291',2)
if(m.boss&&g.c==4&&!low())y-=20
sprite(x,y,m.boss||m.fake?4:3,m.flash>g.t?'white':m.boss||m.fake?colors[(g.c+1)%7]:m.obj?'#ffe163':m.fast?'#ff6469':'#dc8bff',z,m.id)
if(m.obj)textAt(g.c?'◷':'♧',x,y)
if(m.boss)textAt('♛',x,y-34,'#ffd77c',21)
rect(x-3*z,y-4*z-3,6*z,4,'#291729');rect(x-3*z,y-4*z-3,6*z*m.hp/m.max,3,'#ff697d')}
for(let q of g.shot){line(q,{x:q.b,y:q.e},q.col,2);circle(q.b,q.e,4+q.life*18,q.col,2)}
if(g.phase&&g.c==1&&g.clock%9>7){for(let i=0;i<35;i++)rect((i*73+g.t*120)%480-80,240+i*3,96,4,'#e3b57199')}
if(g.phase){let b=g.mon.find(m=>m.boss);rect(0,0,400,30,'#09101ee3');textAt('Phase '+g.phase+'   ·   '+warning(),200,14);if(b)rect(0,27,400*b.hp/b.max,3,'#fd7787')}
if(g.D){rect(199,0,2,500,'#e1ba7f99');textAt('DU',45,17);textAt('KI',345,17)}}
let last=0,refresh=0,stored=0
function frame(t){let dt=Math.min(.1,(t-last)/1000)*speed;last=t;if(g&&!dlg.open&&!g.end&&!document.hidden){while(dt>0&&!g.end){step(Math.min(dt,.035));dt-=.035}draw();if(t-refresh>250){refresh=t;if(!document.querySelector('button:active'))ui()}if(t-stored>3000){stored=t;checkpoint()}}requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){music.pause();checkpoint();if(g&&!dlg.open)pause()}else audio()});window.onpagehide=checkpoint
dlg.oncancel=e=>{if(g?.end){e.preventDefault();world()}}
document.onkeydown=e=>{if(!g||dlg.open||g.end)return;if(e.key=='Escape')pause();if(e.code=='Space'&&e.target.tagName!='BUTTON'&&!g.active&&(g.D||count(0))){e.preventDefault();wave()}}
home();requestAnimationFrame(frame)
function ornament(p){
const u=p.u,x=p.x,y=p.y-3,c=colors[u.k],f=Math.sin(g.t*5+x)*2
switch(u.k){
case 1:for(let s of [-1,1]){rect(x+s*9-2,y-13+f,5,6,c);rect(x+s*12-1,y-16+f,4,4,c)}break
case 2:circle(x,y-9,8,'#ffe085',2);for(let j=-1;j<2;j++)rect(x+j*7-1,y-18+Math.abs(j),3,3,c);break
case 3:for(let j=0;j<3;j++)circle(x-14+j*12,y+7+Math.sin(g.t*3+j)*3,3,'#9bfcff',1.5);break
case 4:line({x:x-10,y:y-12},{x:x+2,y:y-17},c,3);line({x:x+2,y:y-17},{x:x-2,y:y-11},'#eee',2);break
case 5:for(let s of [-1,1])for(let j=0;j<3;j++)rect(x+s*(13+j*2)-2,y-2-j*3+f,5,4,c);break
case 6:circle(x,y-14+f,5,'#fff291',2);rect(x-9,y-14+f,18,1,'#ffec90');break
}}

console.log((()=>{let arr=[];for(let i=0;i<70;i++){let {paths,pads}=terrain(i,i%10==8);let d=Math.min(...pads.map(v=>Math.min(...paths.flatMap(p=>Array.from({length:200},(_,k)=>dist(v,pos(p,p.len*k/199)))))));if(d<34||pads.length<7)arr.push([i,d,pads.length])}return arr})());
console.log((()=>{let arr=[];save.fx=false;for(let i=0;i<70;i++){if(i%10!=8)continue;let D=true;start(i,D,0,Math.floor(i/10)+1);let k=0;while(!g.end&&k++<6000){
if(!g.active||k%25==0){if(!g.active&&g.w>2)send(0);for(let j=0;j<12;j++){let ps=g.pads.filter(p=>!p.s&&p.u?.l!=(D?3:9)).sort((a,b)=>cost(a)-cost(b));if(ps.length)buy(ps[0],0,2)}
if(!g.active)wave()}
if(g.cd<=0&&g.mon.length>=3)spell(false);if(g.charge>=100&&g.mon.length>=3)spell(true);step(.09)}
if(true)arr.push([i,g.w,g.team[0].hp,g.team[1].hp])}return arr})());
