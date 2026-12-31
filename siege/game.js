const feats=('Besiege den Gezeitenpanzer ohne Kristallnova.|Nutze Glühpollen und schließe mit 20 Leben ab.|Töte sechs Steinwächter mit zerbrochener Rüstung.|Halte mindestens fünf Gegner mit einem Glockenschlag auf.|Stoße vier Gegner mit einer Flut zurück.|Löse mit Löschregen eine aktive Sperre.|Verhindere fünf Käferteilungen.|Verbrenne vier Saaten vor dem Keimen.|Gewinne das Duell mit mindestens 15 Leben.|Besiege den Baumhüter, ohne dass sein Siegel auslöst.').split('|')
function feat(){if(g.i<0||g.i>9)return false
return [!g.novaUsed,g.casts>0&&g.team[0].hp>=20,g.broken>=6,g.stunCount>=5,g.pushed>=4,g.rescued,g.prevented>=5,g.burns>=4,g.team[0].hp>=15,!g.cursed][g.i]}
function ixGuide(){
let n=Object.keys(save.leaves||{}).length
popup('Yaras Feldbuch','<div class="tag">Smaragdblätter · '+n+' / 10</div><p>Für jedes freiwillige Ziel erhältst du beim Sieg ein Blatt. Die Ziele kannst du beim erneuten Spielen nachholen.</p>'+feats.map((f,i)=>'<div class="rule">'+(save.leaves?.[i]?'◆ ':'◇ ')+label(i)+'</div><small>'+f+'</small>').join('')+'<h3>Spuren lesen</h3><p>Hellblaue Irrlichter werden im Nebel durchsichtig. Goldene Panzer schlucken Schaden, grüne Kreuze zeigen Heiler an. Orange Flügel warnen vor Betäubung. Rosa Käfer tragen Larven, grüne Samenkapseln bringen Verstärkung.</p>',btn('Zurück','dlg.close()','wide'))}

const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),split=s=>s.split('|'),R= Math.round,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const lines=[["Der Steg ist leer. Wieso zählt der Fährmann immer noch Fahrgäste?", "Weil einer zu viel an Bord ist. Sieh ins Wasser, Lehrling. Der Schatten unter dem Boot gehört niemandem."], ["Die Spuren sind barfuß. Ist hier ein Kind entlanggelaufen?", "Das dachte ich auch. Dann habe ich gesehen, wie die Wurzeln selbst aus dem Schlamm stiegen."], ["Hier sind sechs Kerben. Mein Anhänger passt genau dazwischen.", "Lass ihn an der Kette. Der Stein hat das letzte Mal einen ganzen Tempel verschluckt."], ["Die Glocke! Auf der anderen Seite braucht uns jemand.", "Sie hängt dort, seit die Brücke gebaut wurde. Wer sie läutet, warnt uns vor dem, was hinter ihm kommt."], ["Ich höre zwei Herzschläge. Einer setzt immer wieder aus.", "Der Wald schlägt im Takt des Herzens von Amedina. Hör auf die Pausen."], ["Die Kinder sagen, du hättest ihrem Baum das Gehen beigebracht.", "Nur einmal, als der Fluss über die Ufer trat. Heute Nacht ist er von allein losgegangen."], ["Sechs Hände um einen Kristall. Wem gehört die siebte Hand unten im Bild?", "Demjenigen, der die Splitter auffing. Ich war damals zu stolz, ihm zu danken."], ["In jeder Frucht steckt derselbe kleine Ritter. Schneiden wir sie ab?", "Nein. Wenn der Baum uns etwas zeigen will, sollten wir wenigstens hinsehen."], ["Darf ich schon den Wald rufen?", "Heute kämpfst du mit deinen Kristallwesen gegen meine Elementare. Die Schatten draußen sind unser gemeinsamer Feind."], ["Der Baumhüter hat die Brücke getragen, als wir über den Fluss gingen. Ich will ihn nicht töten.", "Dann löse die drei Wurzeln vom Riss. Lass ihm die Wahl, wohin er danach geht."], ["Der Zweig aus Ixaluna wächst im Sand. Ich habe ihn nicht einmal gegossen.", "Seine Wurzeln trinken aus derselben Tiefe wie unsere Brunnen. Dort unten wandert der Riss."], ["Warum hängen überall Laternen? Es ist doch heller Tag.", "In Qamis zählen wir am Mittag die Schatten. Heute fehlen siebzehn."], ["Was soll ich mit einem Glas Sand anfangen?", "Kipp es um, wenn du dich verirrst. Die Körner rollen immer dorthin, wo zuletzt die Sonne stand."], ["Im Wasser sehe ich zwei Sonnen. Welche ist die unsere?", "Wirf einen Kiesel hinein. Die echte lässt sich nicht aus der Ruhe bringen."], ["Unter dem Mosaik steht ein Name. Jemand hat jeden Buchstaben herausgeschlagen.", "Ich weiß. Ich habe den Meißel noch."], ["Da läuft jemand hinter mir her. Bleibe ich stehen, verstummt er.", "Bleib noch einen Atemzug länger stehen. Hörst du? Jetzt läuft er voraus."], ["Das blaue Glas ist kalt. Mitten auf dem Salzsee!", "Ein Stück der Kristallkrone vom Azurmeer. Der Riss trägt Dinge über weite Strecken."], ["Können wir die Scheibe wieder entzünden?", "Sie brennt. Etwas steht zwischen uns und ihrem Licht. Schau, wo der Schatten beginnt."], ["Wenn ich gewinne, sagst du mir dann den Namen auf dem Stein?", "Wenn du gewinnst, sage ich dir, warum wir ihn löschen ließen. Ruf deine Elementare."], ["Die Sphinx trägt heute das Zeichen des Waldes.", "Warte einen Moment. Sie wechselt es. Halte Natur und Kristall bereit, sonst dauert der Kampf bis zur nächsten Sonnenfinsternis."], ["Diese Flasche ist mit dem Siegel von Valdoria verschlossen. Ist sie für dich?", "Für uns alle. Ich warf sie vor Jahren ins Meer, weil ich den Brief nicht lesen wollte."], ["In der dritten Höhle riecht es nach heißem Sand.", "Genau dort kam gestern eine Karawane aus der Wand. Der Riss verbindet die Reiche."], ["Der schwarze Strahl zeigt auf unsere Schiffe. Kannst du die Linse drehen?", "Versuch es. Ich halte die Brandung zurück, bis das letzte Schiff die Mole passiert hat."], ["Die Möwen sind so still. Was haben sie gesehen?", "Ein Schiff mit gesetzten Segeln. Es fuhr unter Wasser in den Hafen ein."], ["Die Strömung reißt die Brücke bergauf!", "Binde sie am alten Fährseil fest. Die Flut erinnert sich plötzlich an ihre Quelle."], ["Der Bootsbauer sagt, dieses Siegel wurde nur für einen einzigen Brief gegossen.", "Er hat ihn selbst übers Meer gebracht. Damals hatte er noch beide Augen."], ["„Hört die siebte Stimme an.“ Darunter stehen sechs Unterschriften.", "Meine steht ganz oben. Ich habe unterschrieben und dann nicht zugehört."], ["Welcher der drei Monde zeigt mir den Weg durch die Klippen?", "Keiner. Schau auf die Wellen unter ihnen. Nur eine Spiegelung zittert."], ["Willst du mir auch drei Gegner vorgaukeln?", "Heute siehst du jedes meiner Elementare kommen. Was du mit diesem Wissen anfängst, ist deine Prüfung."], ["Da sind drei Tidenriesen. Ich kann sie unmöglich alle aufhalten.", "Suche die Krone. Die anderen sind aus Nebel. Und pass auf, wenn der Strudel den Atem anhält!"], ["Der Blitz über den Dächern hängt seit gestern dort. Ist das dein Werk?", "Ich halte ihn fest, bis die Familien aus dem Tal sind. Hilf mir, den Weg zu sichern."], ["Soldaten marschieren unter unseren Füßen. Die Rüstungen sind leer.", "Das Eis hat den letzten Feldzug bewahrt. Irgendetwas spielt ihn von vorn ab."], ["Die Wache hat fünf Schläge gezählt. Warum gerade fünf?", "Mehr Ladung verträgt der Berg nicht. Beim nächsten Mal schlägt der Blitz in unsere Reihen."], ["Die Halle ist warm, aber im Herd liegt Schnee.", "Jeder Funke fließt zum Gipfel. Selbst die Wärme der Schlafenden nimmt er mit."], ["Auf dem grauen Panzer fehlt das Wappen. War das ein Feind?", "Dieser Schild hat mir das Leben gerettet. Der Mann dahinter hat nie nach einem Wappen gefragt."], ["Beide Höhlen enden an derselben Brücke. Wo stellen wir die Wache auf?", "Dort, wo die Wege zusammenlaufen. Behalte trotzdem beide Eingänge im Auge."], ["Die Spur endet hier am Abgrund. Ist er gesprungen?", "Nein. Damals lag dort eine Insel vor Anker."], ["Oben in deinem Turm leuchtet etwas, obwohl alle Feuer ausgegangen sind.", "Mein letzter Funke. Ich habe ihn für eine Nachricht an die Himmelsinseln aufgehoben."], ["Du zitterst. Soll ich dir den Stab abnehmen?", "Das ist Vorfreude, Lehrling. Zeig mir, wie schnell du zwischen zwei Angriffen entscheiden kannst."], ["Sechs Spiralen und nur sechs Podeste. Wo fange ich an?", "Nimm die langen Reichweiten. Jede Lücke lädt den Koloss auf. Bei fünf Ladungen gehst du in Deckung."], ["Eben noch war das ein Hafen. Jetzt schwebt er über den Wolken.", "Halt das Seil fest. Die Inseln steigen, seit der Amethystene uns sein Zeichen geschickt hat."], ["Kann die Leine wirklich eine ganze Insel halten?", "Sie hält nur uns. Was die Inseln zusammenhält, ist viel älter."], ["Das Rad dreht falsch herum. Soll ich es anhalten?", "Noch nicht. Es bremst unseren Fall. Schütze die Flügel, bis ich die Segel gesetzt habe."], ["Eine Feder fällt den Wasserfall hinauf. Sie ist schwarz an den Rändern.", "Mein Leviathan verliert sein Gefieder. Er hat sich zwischen den Riss und die Inseln geworfen."], ["In der Sternkarte fehlt ein Bogen. Wurde sie beschädigt?", "Ich habe ihn herausgeschnitten. Auf dem Stück steht, wo wir den siebten Hüter zurückließen."], ["Die Kugel spricht meinen Namen rückwärts. Was passiert, wenn ich antworte?", "Sie gibt dir die letzte Stimme zurück, die sie gefangen hat. Hör gut zu."], ["„Öffnet das Tor.“ Die Stimme kommt aus einer Uhr.", "Nimm sie mit nach Valdoria. Ihr Besitzer hat seit Jahren jede Stunde wiederholt, in der er diesen Satz hörte."], ["Deine Segel bewegen sich nicht. Ist der Wind fort?", "Er wartet. Wenn der Leviathan tief genug fliegt, werde ich ihn auf einmal freilassen."], ["Worauf soll ich warten, wenn deine schnellen Elementare schon an mir vorbei sind?", "Auf den Moment, in dem meine Bahn offen ist. Ein gut gewählter Gegenangriff kann eine Runde retten."], ["Ich sehe seinen Schatten, aber wo ist der Leviathan?", "Über der Wolkendecke. Heb dir deine stärksten Zauber für den Tiefflug auf."], ["Warum schlagen alle Uhren dreizehnmal?", "Weil ich eine Stunde versteckt habe. Sie holt uns gerade ein."], ["Eine Pilotin hat mir diesen Schlüssel gegeben. Auf dem Bart ist eine Sonne.", "Der Schlüssel zum gläsernen Hangar. Wenn das Tor bricht, brauchen wir jedes Luftschiff."], ["Die Werft soll geräumt werden. Wie kommen dann die Leute aus den unteren Straßen fort?", "Du hast recht. Halte die Zufahrt frei. Ich schicke die Piloten zurück."], ["Die Brücke hebt sich! Da sind noch Menschen auf dem anderen Ufer.", "Ich kann sie für ein paar Atemzüge anhalten. Gib der letzten Familie ein Zeichen."], ["Im Archiv stehen sieben Stühle. Weshalb ist einer zur Wand gedreht?", "Bei jeder Sitzung wollte ich ihn zurückdrehen. Ich habe es kein einziges Mal getan."], ["Hinter den Bannern ist ein Mann in Grau. Er hält die Sonne in beiden Händen.", "Er hielt sie fern von uns, als das Herz zerbrach. Ohne ihn wären wir verbrannt."], ["Die Hecke wächst zurück zum Samen. Kannst du auch den Pakt rückgängig machen?", "Ich habe es versucht. Jede Wiederholung machte den Riss ein Stück länger."], ["Hier steht es schwarz auf weiß. Ihr habt ihn mit den Schatten eingesperrt.", "Wir glaubten, die Leere sei ihre Quelle. Erst später begriffen wir, dass er sie in Schach hielt."], ["Wenn ich dich besiege, öffnest du das Tor?", "Ich gebe dir mein Siegel. Ob du es benutzt, entscheidest du, sobald du siehst, was die Zeit aus mir gemacht hat."], ["Mein Spiegelbild ist schneller als ich. Es kennt jeden meiner Züge.", "Zerschlage die Uhrwerke. Sonst nimmt es dir mit jeder Wiederholung ein Stück deiner Kraft."], ["Die Pilotin hat mich abgesetzt. Kannst du mich durch den Anhänger hören?", "Seit dem ersten Schritt in Veluna. Hier im Pass kannst du zum ersten Mal auch mich hören."], ["Auf der Südseite leuchten alle sechs Steine. Hier drüben sind sie grau.", "Die Sechs versiegelten das Tor von außen. Ich habe es von innen gehalten."], ["Kein Blatt, kein Vogel. Wie lange bist du schon allein?", "Lange genug, um jeden Baum an dem Geräusch zu erkennen, das der Wind früher in ihm machte."], ["In der Wachliste steht keine einzige Silbe. Wer hat hier Wache gehalten?", "Ein Ritter. Er gab seinen Namen her, damit die Schatten ihn nicht rufen konnten."], ["Auf dem Tisch steht noch ein Teller. Haben die Leute ihre Häuser in Eile verlassen?", "Sie ließen für jeden, der den Pass bewachte, ein Gedeck stehen. Auch für mich."], ["Im Wasser fehlt ein Stück zwischen den Farben. Genau dort sehe ich dich.", "Ein Fenster braucht einen Zwischenraum, sonst fällt kein Licht hindurch."], ["Mein Anhänger zieht mich die Stufen hinauf. Nimmst du ihn mir ab?", "Nein. Zum ersten Mal tragen alle sechs Kräfte ihr eigenes Gewicht."], ["Dein Ritter kniet vor einem leeren Thron. Auf wen wartet er?", "Auf die Erlaubnis, endlich aufzustehen."], ["Du hast nur ein einziges Elementar. Wie willst du damit ein Duell bestreiten?", "Mein Ritter geht diesen Weg so oft, wie es nötig ist. Zeig mir, dass du mehr kannst, als ihn aufzuhalten."], ["Er öffnet die Hand. Soll ich ihm einen Namen geben?", "Frag ihn, wenn alles vorbei ist. Jetzt musst du erst den Riss von seiner Rüstung lösen."]]
let dev=false,regular=null,scene=null
const mentors=split('Der Smaragdene|Der Topasene|Der Azurene|Der Amethystene|Der Silberne|Der Goldene|Der Graue')
const chronicle=split('Als das Herz von Amedina zerbrach, entstanden sechs Farbkräfte. Jetzt zieht ein Riss durch den Kristall. In Veluna erreichen die ersten Schatten das Festland.|Der Baumhüter ist frei. In seinen Wurzeln findest du Sand, obwohl zwischen Ixaluna und der Wüste ein Gebirge liegt. Der Smaragdene schenkt dir die Kraft der Natur.|Die Sphinx spuckt ein blaues Stück Glas aus. Der Topasene gibt dir sein Siegel und gesteht, dass die Sechs den Namen eines Gefährten aus den Steinen tilgten.|Im Strudel liegt ein Stück grauer Rüstung. Der Brief aus Valdoria nennt sieben Hüter. Wer den Schild trug, weiß vielleicht der Amethystene in Frostgard.|Als der Donner verstummt, öffnet sich über dem Eis ein Weg in die Wolken. Der Amethystene erkennt den Schild seines einstigen Retters.|Der Leviathan trägt dich nach Valdoria. In deiner Tasche tickt die Uhr mit der Stimme eines Gefangenen. Du willst den Goldenen zur Rede stellen.|Der Goldene hat die Stunde des Pakts immer wieder durchlebt. Die Sechs haben den Grauen hinter dem Tor eingeschlossen. Nun droht seine Kraft zu versiegen. Ein Luftschiff der Werft bringt dich zum Pass.|Der Ritter streift seine Rüstung ab. Die Schatten weichen zurück und das Herz von Amedina schlägt wieder.')
const aftermath=[
['Der Baumhüter lässt die Brücke los!','Sieh genau hin. Er lässt neue Wurzeln wachsen. Nimm diesen Zweig mit nach Qamis.'],
['Du hast mir eine Antwort versprochen.','Wir löschten seinen Namen, weil wir uns vor dem fürchteten, was wir ihm angetan hatten. Such den Brief am Azurmeer.'],
['Der Schild treibt oben. Warum sinkt er nicht?','Er gehört dem Ritter. Bring ihn nach Frostgard. Dort hat er einst einen Blitz aufgefangen.'],
['Siehst du das silberne Seil zwischen den Wolken?','Sie haben unser Zeichen gesehen. Geh. Diesmal komme ich ohne den Schild zurecht.'],
['Der Leviathan lässt mich aufsteigen. Fliegst du mit?','Ich bleibe bei den Inseln. Richte dem Goldenen aus, dass seine Stunde vorbei ist.'],
['Die Uhr steht still. Was jetzt?','Jetzt muss ich mit meiner Entscheidung leben. Du hast alle sechs Siegel. Die Pilotin wartet schon.'],
['Er hat das Schwert weggelegt. Was wünscht du dir?','Dass diesmal jemand fragt. Du kannst die Splitter vereinen oder mich von der Wache entbinden.']]
const ends=split('Zwischen den sechs Farben bleibt eine feine graue Linie. Zum ersten Mal schlägt das Herz, ohne zu brechen.|Der Ritter legt sein Schwert nieder. Hinter dem offenen Tor wächst der erste grüne Zweig.')
const lips=[[53.4,50.9,11],[50.7,50,8],[50.6,49.6,11],[54.8,51.7,10],[51.3,51.7,9],[53.9,51.4,12],[54,53,9],null,null,null,[42,46,12],[65,48,9],[63,45,11],[62,45,12],[68,45,12,17],[56,41,12,-5],[66,44,12,-12],[25,44,7,-34],[41,41,11,7],[56,33,12,-15],[79,28,9,10],[40,42,12],[26,45,7],[40,40,11,12],[36,45,11,8],[28,50,7]]
function bust(n){if(n>=26)return guestPortrait(n);
 let main=n<10,j=main?n:n-10,k=main?3:4,m=lips[n]
 return '<div class="bust '+(main?'heroFace':'villager')+'" style="background-size:'+k*100+'% '+k*100+'%;background-position:'+j%k*100/(k-1)+'% '+Math.floor(j/k)*100/(k-1)+'%">'+(m?'<i class="voice" style="left:'+m[0]+'%;top:'+m[1]+'%;width:'+m[2]+'%;rotate:'+(m[3]||0)+'deg"></i>':'<i class="voice maskLight"></i>')+'</div>'
}
function speakFace(who,t){
 if(!document.querySelectorAll)return
 let mouths=document.querySelectorAll('.actors .voice')
 for(let [i,m] of Array.from(mouths).entries()){
 m.getAnimations?.().forEach(a=>a.cancel())
 if(!m.animate||who===9||i!==Number(!!who)||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)continue
 let frames=[],delay=0
 for(let c of t.toLowerCase()){
 let wide='aeäöo'.includes(c),small='iuüy'.includes(c),stop=' .,!?–:…bmp'.includes(c)
 let amp=stop?0:wide?.94:small?.59:.31
 frames.push({offset:delay,opacity:amp?1:0,transform:'translate(-50%,-20%) scale('+(small?.64:1)+','+amp+')'})
 delay+=/[.,!?]/.test(c)?215:wide?87:64}
 frames.push({offset:delay,opacity:0,transform:'translate(-50%,-20%) scaleY(0)'})
 for(let f of frames)f.offset/=delay
 m.animate(frames,{duration:delay,easing:'linear'})
 }}
const plateArt=typeof Image==='undefined'?{}:new Image(),lords=typeof Image==='undefined'?{}:new Image()
plateArt.src=art[90];lords.src=art[92]
function nearestPoint(p,paths){
 let best=Infinity,at
 for(let a of paths)for(let j=1;j<a.points.length;j++){
 let l=a.points[j-1],r=a.points[j],dx=r.x-l.x,dy=r.y-l.y,t=Math.max(0,Math.min(1,((p.x-l.x)*dx+(p.y-l.y)*dy)/(dx*dx+dy*dy||1))),q={x:l.x+dx*t,y:l.y+dy*t},d=dist(q,p)
 if(d<best){at=q;best=d}}
 return at}
function saltPiers(){
 for(let p of g.pads){
 let v=nearestPoint(p,g.paths),len=dist(v,p),h=ctx
 h.save();h.translate(p.x,p.y);h.rotate(Math.atan2(v.y-p.y,v.x-p.x))
 rect(0,-8,len-12,20,'#08182268');rect(0,-9,len-12,18,'#55321d')
 for(let i=0;i<len-14;i+=5){rect(i,-8,4.4,16,i%2?'#b68348':'#c99860');rect(i,-7,1,13,'#ffe9b8')}
 for(let a of [-9,9]){rect(0,a,len-12,2,'#633f21');circle(len-16,a,2.4,'#e4b978')}
 h.restore();oval(p.x,p.y+12,32,7,'#c7ffff66')
 }}
function stone15(p,sel){
 let h=ctx,{x,y,u,s}=p,col=s?'#ff8760':u?colors[u.k]:'#fff2bd',a=['','','#92f3ff','#e1b4ff','#faffff','#ffdb71','#bea8ff'][g.c],rim=['','','#347995','#79589e','#648ca7','#ab6736','#534970'][g.c]
 h.save();h.translate(x,y)
 if(sel===p)aura(0,0,40,col)
 h.scale(1,.69)
 if(g.i===69){rim='#972f26';a='#ffb374'}
 if(g.i===22){rim='#ab753c';a='#fff0b0'}
 let points=(r,z)=>Array.from({length:8},(_,k)=>[Math.cos((k+.5)*Math.PI/4)*r,Math.sin((k+.5)*Math.PI/4)*r+z]).flat()
 let b=h.createLinearGradient(-24,-21,23,19)
 for(let [v,c] of [[0,'#fffae6'],[.24,a],[.45,rim],[.65,'#302b42'],[.89,a],[1,rim]])b.addColorStop(v,c)
 poly(points(27,10),'#0a111cbc');poly(points(26,7),rim,'#17192a');poly(points(26,4),b,'#17192a')
 poly(points(23,1),'#373241');poly(points(23,-2),b,'#251824');poly(points(17,-2),g.i===22?'#06434b':'#101d2e',a)
 for(let k=0;k<8;k++){let t=k*Math.PI/4;seal(Math.cos(t)*20,Math.sin(t)*20-2,2.4,k%2?a:'#ffdd97')}
 if(sel===p){h.setLineDash([12,6]);h.lineDashOffset=-g.t*20;circle(0,0,30,col,2)}
 h.restore()
 if(!u){if(s)seal(x,y,5,col);else{rect(x-6,y-2,12,2.6,col);rect(x-1.3,y-7,2.6,12,col)}}
 else{
 if(!u.k)guardian({x,y,u,walking:true})
 else{let z=y-15+Math.sin(g.t*3+x)*1.6;aura(x,z,24,col)
 if(!cameo(g.D&&s&&g.foe===7?[atlas[7],502,314,178]:portrait(u.k,u.t),x,z,15))seal(x,z,6,col)
 circle(x,z,16,'#151326',2.8);circle(x,z,15.5,col,1.3)}
 circle(x+15,y+9,8,'#0e1624');circle(x+15,y+9,8,col,1);textAt(u.l,x+15,y+9,'#fffada',11)}
 if(p.lock>g.t){circle(x,y,17,'#17122cbf');textAt('×',x,y,'#ff826e',29)}
}
function march15(m,x,y){
 let h=ctx,t=g.t*(m.fast?13:7)+m.id,z=m.tank?1.18:m.fast?.76:.93
 h.save();h.translate(x,y);h.scale(z,z);oval(0,4,14,6,'#090d1d75')
 let col=m.flash>g.t?'#ffffff':colors[m.k]||'#fff3cb'
 if(m.ward>g.t)circle(0,-6,19,'#abfdff',1.8)
 for(let j of [-1,1]){oval(j*5,3+j*3*Math.sin(t),4,3,'#201931')}
 h.translate(0,Math.cos(2*t)*1.3-7)
 let b=h.createLinearGradient(-9,-12,8,7);b.addColorStop(0,col);b.addColorStop(.4,'#42365f');b.addColorStop(1,'#130d28')
 if(m.fast)for(let s of [-1,1])poly([s*4,2,s*20,Math.sin(t)*10-10,s*16,1,s*10,5],b,'#211635')
 poly([-11,11,-8,0,-12,-8,-6,-14,0,-17,9,-12,12,-6,8,0,12,10,0,6],b,'#170e2f')
 if(m.tank)for(let j of [-1,1]){poly([j*8,-7,j*17,-16,j*13,-2],b,'#140c21');seal(j*12,4,5,col)}
 oval(0,-5,8,6,'#090b1f')
 for(let j of [-1,1])oval(j*3,-5,1.8,1.4,col)
 seal(0,4,3,col);if(m.echo)circle(0,-3,19,'#eaca86',2)
 h.restore();rect(x-13,y-27*z,26,4,'#241730');rect(x-13,y-27*z,26*Math.max(0,m.hp/m.max),2.6,'#ff6568')
}

function sunDais(p,sel){
 let {x,y,u,s}=p,h=ctx,w=g.D?47:54,z=p===sel,col=s?'#ff875a':u?colors[u.k]:'#fff2af'
 h.save();h.translate(x,y)
 oval(4,12,w*.54,11,'#1c10216b');oval(0,9,w*.49,12,'#201220bb')
 if(z){aura(0,1,42,'#ffe065');h.shadowBlur=14;h.shadowColor='#fff374'}
 if(plateArt.naturalWidth)h.drawImage(plateArt,-w/2,-w*.22,w,w*.65)
 else{oval(0,3,23,16,'#c29b5b');oval(0,0,18,11,'#08393e')}
 h.shadowBlur=0
 if(z){h.save();h.scale(1,.69);h.setLineDash([12,5]);h.lineDashOffset=-g.t*16;circle(0,6,w*.55,'#fffaae',2);h.restore()}
 if(!u){if(s)seal(0,0,4,col);else{h.shadowBlur=6;h.shadowColor='#7bffed';rect(-6,-1.4,12,2.8,col);rect(-1.4,-5.7,2.8,11.4,col)}}
 else{
 if(!u.k)guardian({x:0,y:0,u,walking:true})
 else{let y=-14+1.6*Math.sin(g.t*3+x);aura(0,y,26,col);circle(0,y,16,'#492416')
 if(!cameo(portrait(u.k,u.t),0,y,14))seal(0,y,7,col)
 circle(0,y,14.4,col,1.3)}
 seal(16,9,7,'#6b472b');circle(16,9,7,'#10202a');circle(16,9,7,col,1);textAt(u.l,16,9,'#fffadc',11)}
 if(p.lock>g.t)textAt('×',0,0,'#ff8364',26)
 h.restore()}
function lord(m){
 let h=ctx,i=g.c-1,b=g.t,fly=g.c===4&&!low(),w=m.twin?52:65+3*g.phase
 let x=m.x,y=m.y,top=Math.max(32,y-w*.78-(fly?48:0)+Math.sin(b*3)*2)
 let col=['#f5b04a','#64ebff','#b488ff','#ecffff','#ffd171','#ff5258'][i]
 h.save();oval(x,y+5,w*.4,9,fly?'#060728cf':'#14082291')
 if(fly){for(let j of [-1,1])poly([x,y,x+j*46,y-17,x+j*25,y+8,x,y+5],'#0b082a9b')}
 if(m.fake)h.globalAlpha=.6
 aura(x,top+w*.47,w*.68,col)
 h.drawImage(lords,i%3*512,i>2?468:0,512,i>2?556:466,x-w/2,top,w,w*.93)
 if(m.flash>g.t)circle(x,top+w*.53,12,'#fffac43c')
 if(g.c===1)seal(x,top+w*.22,5,colors[Math.floor(g.clock/6)%2])
 if(g.c===2&&m.boss)textAt('♛',x,top-5,'#ffdb68',22)
 if(g.c===5&&g.phase===3){let other=g.mon.find(v=>m.twin?v.boss:v.twin);if(other&&dist(m,other)<45)line(m,other,'#82ffae',3)}
 h.restore()}
function archPoint(){
 if(g.D||[0,3,8,9,13,16,19,29,39,49,59,69].includes(g.i))return null
 let a=g.paths[0],best=0,v
 for(let d=62;d<a.len-68;d+=6){
 let q=pos(a,d),l=pos(a,d-22),r=pos(a,d+22)
 if(q.y<116||q.y>416||q.x<42||q.x>358||Math.abs(l.x-r.x)>13||Math.abs(l.y-r.y)<38)continue
 if(g.pads.some(p=>dist(q,p)<63)||g.paths.some(p=>p.legs?.some(z=>z.ch>=0&&dist(pos(p,(z.from+z.to)/2),q)<48)))continue
 let score=100-Math.abs(q.y-290)*.14-Math.abs(l.x-r.x)
 if(score>best){best=score;v=q}}
 return v}
function arch(){
 let v=g.arch;if(!v)return
 let {x,y}=v,h=ctx,c=g.c,a=['#9abe72','#f5cd78','#a0e9fa','#d3c7ff','#f2faff','#ffdf83','#c6a9dc'][c],b=['#42552a','#9a522a','#28637a','#665c80','#6d839c','#765026','#423457'][c]
 h.save();h.translate(x,y);oval(2,7,37,8,'#130d2080')
 for(let s of [-1,1]){h.save();h.scale(s,1);rect(21,-17,12,34,'#30263a');rect(22,-18,8,32,b);rect(22,-18,3,32,a)
 for(let z of [8,2,-15]){rect(19,z,16,5,b);rect(19,z,16,1.6,a)}
 h.restore()}
 poly([-36,-9,-34,-23,-10,-27,0,-33,10,-27,34,-23,36,-9,21,-8,15,-14,0,-17,-15,-14,-21,-8],b,'#281d27')
 poly([-38,-21,-7,-29,0,-35,7,-29,38,-21,31,-16,0,-24,-31,-16],a,b)
 for(let j of [-27,27]){seal(j,-15,4,a);aura(j,-15,11,a)}
 seal(0,-24,8,a);seal(0,-24,4,colors[(c+1)%7]);h.restore()}

const ixRoutes={"1": [[210.0, 30.0, 211.0, 54.0, 246.0, 77.0, 259.0, 99.0, 240.0, 122.0, 199.0, 134.0, 143.0, 139.0, 107.0, 155.0, 94.0, 181.0, 94.0, 204.0, 130.0, 224.0, 174.0, 234.0, 244.0, 240.0, 296.0, 256.0, 318.0, 279.0, 313.0, 309.0, 291.0, 332.0, 240.0, 353.0, 200.0, 368.0, 177.0, 392.0, 178.0, 421.0, 181.0, 469.0], [106.0, 311.0, 266.0, 416.0, 222.0, 295.0, 338.0, 193.0, 161.0, 182.0, 90.0, 107.0, 215.0, 190.0, 185.0, 87.0]], "2": [[189.0, 50.0, 188.0, 99.0, 199.0, 119.0, 286.0, 148.0, 304.0, 171.0, 300.0, 196.0, 271.0, 218.0, 210.0, 231.0, 130.0, 243.0, 92.0, 267.0, 78.0, 295.0, 91.0, 325.0, 124.0, 347.0, 192.0, 365.0, 222.0, 393.0, 208.0, 475.0], [122.0, 405.0, 300.0, 414.0, 166.0, 294.0, 250.0, 319.0, 116.0, 188.0, 214.0, 180.0, 121.0, 123.0, 292.0, 100.0]], "3": [[197.0, 31.0, 173.0, 101.0, 174.0, 145.0, 202.0, 220.0, 213.0, 277.0, 199.0, 338.0, 184.0, 402.0, 182.0, 452.0], [108.0, 400.0, 277.0, 393.0, 270.0, 255.0, 144.0, 223.0, 296.0, 184.0, 102.0, 142.0, 267.0, 91.0, 103.0, 54.0]], "4": [[199.0, 54.0, 203.0, 89.0, 278.0, 110.0, 296.0, 137.0, 283.0, 161.0, 246.0, 174.0, 145.0, 174.0, 103.0, 192.0, 88.0, 220.0, 103.0, 247.0, 145.0, 258.0, 232.0, 260.0, 271.0, 274.0, 293.0, 300.0, 291.0, 331.0, 264.0, 352.0, 217.0, 362.0, 170.0, 376.0, 152.0, 404.0, 153.0, 471.0], [94.0, 384.0, 318.0, 407.0, 121.0, 316.0, 353.0, 278.0, 192.0, 214.0, 306.0, 212.0, 112.0, 132.0, 191.0, 129.0]], "5": [[207.0, 48.0, 212.0, 90.0, 255.0, 102.0, 300.0, 110.0, 322.0, 130.0, 315.0, 156.0, 278.0, 177.0, 200.0, 185.0, 106.0, 199.0, 79.0, 218.0, 79.0, 251.0, 108.0, 279.0, 167.0, 293.0, 251.0, 301.0, 282.0, 328.0, 293.0, 360.0, 268.0, 379.0, 210.0, 399.0, 181.0, 419.0, 182.0, 475.0], [111.0, 373.0, 339.0, 302.0, 196.0, 344.0, 160.0, 241.0, 274.0, 235.0, 135.0, 145.0, 231.0, 140.0, 263.0, 55.0]], "6": [[202.0, 49.0, 201.0, 201.0, 191.0, 211.0, 93.0, 220.0, 60.0, 236.0, 55.0, 252.0, 73.0, 272.0, 110.0, 279.0, 227.0, 284.0, 297.0, 298.0, 318.0, 317.0, 314.0, 345.0, 290.0, 354.0, 221.0, 370.0, 188.0, 384.0, 182.0, 408.0, 184.0, 477.0], [124.0, 412.0, 252.0, 414.0, 169.0, 326.0, 258.0, 239.0, 122.0, 174.0, 273.0, 175.0, 151.0, 100.0, 252.0, 101.0]], "7": [[209.0, 110.0, 210.0, 144.0, 261.0, 166.0, 271.0, 183.0, 247.0, 205.0, 171.0, 216.0, 122.0, 236.0, 114.0, 258.0, 135.0, 283.0, 229.0, 302.0, 267.0, 322.0, 269.0, 351.0, 244.0, 366.0, 169.0, 390.0, 143.0, 413.0, 155.0, 472.0], [94.0, 373.0, 243.0, 418.0, 164.0, 336.0, 321.0, 299.0, 196.0, 252.0, 309.0, 233.0, 145.0, 182.0, 310.0, 154.0]], "9": [[214.0, 53.0, 212.0, 90.0, 184.0, 110.0, 114.0, 125.0, 91.0, 146.0, 99.0, 170.0, 150.0, 194.0, 263.0, 190.0, 320.0, 205.0, 347.0, 232.0, 334.0, 269.0, 290.0, 290.0, 148.0, 291.0, 79.0, 309.0, 54.0, 338.0, 63.0, 367.0, 115.0, 384.0, 177.0, 397.0, 198.0, 422.0, 188.0, 462.0], [104.0, 438.0, 255.0, 382.0, 162.0, 339.0, 336.0, 332.0, 183.0, 241.0, 274.0, 241.0, 193.0, 153.0, 265.0, 100.0]], "8": [[106.0, 53.0, 107.0, 133.0, 129.0, 174.0, 124.0, 201.0, 97.0, 247.0, 102.0, 274.0, 132.0, 323.0, 131.0, 354.0, 114.0, 402.0, 114.0, 444.0], [53.0, 101.0, 157.0, 128.0, 65.0, 179.0, 40.0, 256.0, 168.0, 310.0, 76.0, 329.0, 170.0, 380.0, 62.0, 406.0]]}
const epilogues=[null,
[11,'So! Beide Füße frei. Und du hast sogar den Steg heil gelassen.','Piri, woher kommt der Lehm an deinen Wurzeln?','Von den alten Steinen im Wald. Die atmen seit gestern. Du kannst es selbst hören.'],
[-1,'Der Lehm ist abgefallen. Unter der siebten Hand ist ein kleiner Ritter eingeritzt.','Ich zeichne ihn in mein Buch. Vom anderen Ufer klingt eine Glocke. Einmal.'],
[12,'Alle drüben! Die Seile können bleiben.','Wer hat die Glocke geläutet? Ich sah nur einen grauen Handschuh.','Dann hast du mehr gesehen als ich. Frag Piri am Schrein. Er kennt jede Stimme hier.'],
[11,'Da! Der dritte Schlag ist wieder da.','Der kommt aus meinem Anhänger.','Nein, er kommt von oben. Steck mich in deine Kapuze, wir müssen zu den Baumhäusern.'],
[12,'Die Kinder haben sich um die schwarzen Früchte gestritten. Ich habe sie alle vergraben.','Alle? Was hältst du hinter dem Rücken?','Eine ist aufgebrochen. Schau, derselbe Ritter wie in deiner Zeichnung. Die Spur führt nach Ixolun.'],
[-1,'Die unterste Hand ist keine Hand. Es ist ein Panzerhandschuh, genau wie der an der Brücke.','Er hat uns gewarnt. Warum hat jemand versucht, ihn aus dem Stein zu kratzen?'],
[1,'Du hast den Samen getragen, ohne ihn zu öffnen.','Weil ich gesehen habe, was aus den Früchten kommt.','Dann versuche jetzt, dem Wald zuzuhören. Im Garten unter dem Turm erwarte ich dich zur Prüfung.'],
[1,'Du hast gewonnen. Aber behalte die Kristalle noch einen Augenblick.','Der Baumhüter ruft. Warum antwortest du ihm nicht?','Er hört mich nicht mehr. Zerschlage die drei Schattenwurzeln am Riss. Dann kann ich zu ihm durchdringen.']]
const trials=[null,
['Lichter im Moor','Im Nebel nehmen Irrlichter nur ein Viertel Schaden. Piris Licht deckt sie auf.','Glühpollen',12,11,'Drei Irrlichter kitzeln mich an den Wurzeln. Soll ich sie heller leuchten lassen?','8 s Licht','+70 Mana'],
['Die siebte Kerbe','Steinwächter tragen Rüstung. Brich sie mit der Rune, sobald mehrere auf dem Weg sind.','Rune brechen',13,0,'Die Kerbe passt zu meinem Anhänger. Soll ich die Rune zweimal laden?','Kurze Abklingzeit','+3 Leben'],
['Ein zweiter Schlag','Nachtflügel beschleunigen in der Brückenmitte. Die Glocke hält die ganze Gruppe an.','Glocke',15,12,'Ich kann die Glocke länger schwingen. Oder wir spannen ein zweites Seil.','Langer Halt','Kein Rückenwind'],
['Das dritte Echo','Quellgeister heilen nahe Schatten. Markiere sie oder spüle die Gruppe zurück.','Flutstoß',14,11,'Die Strömung teilt sich hier. Welchen Arm soll ich öffnen?','Stärkere Flut','Heilung halbieren'],
['Feuer in den Kronen','Glutmotten betäuben Podeste auf halbem Weg. Der Regen löst die Sperre und schützt kurz.','Löschregen',11,12,'Ich habe noch Wasser und zwei freie Hände. Was brauchst du?','Langer Schutz','+85 Mana'],
['Die offene Pyramide','Splitterkäfer zerfallen in zwei schnelle Larven. Das Sonnenzeichen verhindert die Teilung.','Sonnenzeichen',14,0,'Die Scheibe lässt sich drehen. Ich kann die Sonne bündeln oder ihre Kraft speichern.','Langes Zeichen','Volle Nova'],
['Schwarze Früchte','Saatträger rufen Verstärkung am Turm. Die grüne Flamme verbrennt ihre Saat.','Grüne Flamme',12,1,'Der Wald kann deine Zauber nähren oder den Keim im Inneren der Früchte versengen.','Langes Feuer','Schneller Regen'],
null,
['Der letzte Hüter','Drei Wurzeln schützen den Hüter. Tippe auf die Wurzeln. Der Bann löst Ranken und bremst den Ansturm.','Wurzelbann',16,11,'Ich kenne den Baumhüter. Wenn wir ihn verletzen, schlägt er blind um sich. Lass mich dir helfen.','Langer Bann','+95 Mana']]
const sets=[null,
['ssvssvss','vssvfsfvsv','ffvvsavsvsf','avsvfvsvvass','vfvavvsvfavve'],
['asasassa','aassaafssa','affasasaafa','aavaavsfaava','aafvaafaasve'],
['fsffssfsf','ffsaffsaff','ffvasffvfffs','asfffaffffasf','fftffffaffffe'],
['sshsasfss','ahssafhssa','ashffasfhas','avhsvfahsvfa','ashafvhafhsae'],
['sgfsgfsgfs','gafgafgsffs','vhgfafghgfas','gagvfagvffag','gfahggfavgfae'],
['sbsbssbs','baasbsbfs','bfsbhbsbfab','ababbhfbsbfa','bhbafbbfbsabe'],
['stsfstass','ttaffttfss','tgbstafgbts','afthgtbfttba','ttgbhtgftbtae'],
null,['sfasfasfas','abassafbfa','gvhfafgvaas','tfbgafhftaf','agthbafbhgtfa','ssffssasfsasfs']]
const ixNames={s:'Rankenwicht',f:'Nachtflügel',a:'Steinwächter',v:'Irrlicht',h:'Quellgeist',g:'Glutmotte',b:'Splitterkäfer',t:'Saatträger',e:'Anführer',l:'Larve'}
const elite=split('|Moorläufer|Torwächter|Sturmschwinge|Quellenschlund|Glutkönigin|Obsidianpanzer|Kronenschrecken')
function forest(){return g.i>0&&g.i<10&&!g.D}
function ixPending(){return forest()&&g.w===2&&!g.active&&!g.gift}
function ixGift(n){if(!ixPending())return;g.gift=n
if(n===2){let a=g.team[0];a.mana+=({1:70,5:85,9:95})[g.i]||0;if(g.i===2)a.hp+=3;if(g.i===6)g.charge=100}
checkpoint();ui();ping(650)}
function ixPanel(){
let [title,tip,ability,cd,id,question,l,r]=trials[g.i],j=g.active?g.w-1:g.w,pack=sets[g.i][j]||'',m=g.mon.find(m=>m.elite)
let s='<div class="logbook"><div class="tag">Ixaluna · '+(j+1)+' / '+g.max+'</div><strong>'+title+'</strong><div class="knots">'+sets[g.i].map((x,i)=>'<i class="'+(i<j?'passed':i===j?'now':'')+'"></i>').join('')+'</div><small>'+(g.active?m?elite[g.i]+' · '+Math.ceil(m.hp)+' LP':g.phase?warning():g.amount-g.spawn+g.mon.length+' übrig · '+tip:'Als Nächstes · '+[...new Set(pack)].map(t=>t==='e'?elite[g.i]:ixNames[t]).join(', '))+'</small></div>'
if(ixPending())return s+'<div class="tamo">'+bust(id)+'<small><b>'+cast[id]+'</b>　'+question+'</small></div><div class="row">'+btn(l,'ixGift(1)')+btn(r,'ixGift(2)')+'</div>'
if(g.active){let left=Math.ceil((g.skillReady||0)-g.t),on=Math.ceil((g.skillEnd||0)-g.t)
s+=btn(ability+(on>0?' · wirkt '+on+' s':left>0?' · '+left+' s':' · bereit'),'ixCast()','wide '+(left>0?'':'forestBtn'),left>0)}
else s+='<div class="info">'+tip+'</div>'
return s}
function ixCast(){
 if(!forest()||!g.active||g.skillReady>g.t)return
 let i=g.i,boost=g.gift===1;g.casts=(g.casts||0)+1
if(i===3)g.stunCount=Math.max(g.stunCount||0,g.mon.length)
if(i===4)g.pushed=Math.max(g.pushed||0,g.mon.filter(m=>m.d>0).length)
if(i===5&&g.pads.some(p=>p.u&&p.lock>g.t))g.rescued=true;g.skillReady=g.t+trials[i][3]*(i===2&&boost?.58:1)
 g.skillEnd=g.t+([0,5,1,2.4,1,4,5,5,0,3][i])*(boost?1.65:1)
 if(i===5||i===9)for(let p of g.pads)if(!p.rootId)p.lock=0
 for(let m of g.mon.slice()){
 if(i===2){m.armor=0;strike(m,38,0)}
 if(i===4)m.d=Math.max(0,m.d-g.paths[0].len*(boost?.29:.17))
 if(i===7&&m.kind==='t'&&!m.seedless&&!m.used){g.burns=(g.burns||0)+1;m.seedless=true}
 if(i===9&&m.obj)strike(m,88,0)
 g.shot.push({x:m.x,y:m.y-60,b:m.x,e:m.y,life:.31,col:'#b0ff9a'})}
 ping(740);ui()}
function ixSpawn(t=sets[g.i][g.w-1][g.spawn],d=0){
let i=g.i,n=g.w,base=35+i*6+n*14
let hp=base*({f:.72,v:.76,a:1.55,b:1.08,g:.98,h:1.1,t:1.25,l:.36}[t]||1)
let m=enemy(0,{kind:t,elite:t==='e',d,fast:'fgvl'.includes(t),tank:'abte'.includes(t),k:0,speed:t==='e'?25:({f:69,v:49,a:26,b:33,g:57,h:36,t:32,l:73}[t]||40),hp:t==='e'?530+115*i:hp,armor:t==='a'?6+i*.6:0})
m.beat=g.t+1.6;return m}
function ixMove(m,dt){
let i=g.i,q=m.d/g.paths[0].len,on=g.skillEnd>g.t,kind=m.kind
if(m.hp<=0)return 1
if(kind==='h'&&m.beat<g.t){m.beat=g.t+1.8;for(let a of g.mon)if(a!==m&&a.hp>0&&dist(m,a)<83&&!a.obj&&!a.boss){a.hp=Math.min(a.max,a.hp+a.max*(i===4&&g.gift===2?.07:.14));a.healed=g.t+.42}}
if(kind==='g'&&!m.used&&q>.48){m.used=true
if(!(i===5&&on)){let p=g.pads.filter(p=>p.u&&!p.rootId).sort((a,b)=>dist(m,a)-dist(m,b))[0];if(p)p.lock=g.t+3.4}}
if(kind==='t'&&!m.used&&q>.56){m.used=true;if(i===7&&on&&!m.seedless)g.burns=(g.burns||0)+1;if(!m.seedless&&!(i===7&&on)){ixSpawn('l',m.d);ixSpawn('l',m.d-18)}}
if(i===3){if(on)return 0;if(g.gift!==2&&q>.31&&q<.74&&m.fast)return 1.65}
if(i===9&&on&&!m.obj)return m.boss?.62:.16
return 1}
function ixBoss(){
g.phase=1;g.event=8;g.leaks=0;g.mirror=0;g.enrage=0
let len=g.paths[0].len
enemy(0,{boss:true,hp:3550,speed:len/55,k:0})
for(let j of [0,1,2]){
 let root=enemy(0,{obj:true,d:len*(.21+j*.27),speed:0,hp:275,k:0})
 let p=g.pads.filter(p=>!p.rootId).sort((a,b)=>Number(!!a.u)-Number(!!b.u)||dist(a,root)-dist(b,root))[0]
 p.rootId=root.id;p.lock=g.t+999;root.slot=g.pads.indexOf(p)}
}
function ixDuel(){
if(g.c!==0||!g.D)return
if(g.w===3||g.w===6||g.w===9)for(let s of [0,1])enemy(s,{hp:75+g.w*28,speed:29,tank:true,champion:true})
}
function ixCreature(m){
let {x,y}=m,t=g.t*4+m.id,h=ctx,k=m.kind
if(m.obj){
 let p=g.pads[m.slot]
 h.save();h.beginPath();h.moveTo(x,y);h.quadraticCurveTo(x,y-34,p.x,p.y);h.strokeStyle='#321e28';h.lineWidth=7;h.stroke();h.strokeStyle='#c363ca';h.lineWidth=1.6;h.stroke();h.restore()
 aura(x,y,31,'#af41ef')
 for(let j=0;j<7;j++){let a=t*.3+j*6.28/7;line({x,y},{x:x+17*Math.cos(a),y:y+15*Math.sin(a)},'#432647',5)}
 circle(x,y,12,'#39243e');circle(x,y,11,'#eb79f2',1.8);shard(x,y,9,'#fe8cfc')
 rect(x-16,y-22,32,5,'#190f1b');rect(x-15,y-21,30*m.hp/m.max,3,'#ffb233')
}else if(m.boss){
 let r=g.phase,guard=g.mon.some(a=>a.obj)
 oval(x,y+9,28,10,'#140822ac')
 h.save();h.translate(x,y);h.scale(1+r*.09,1+r*.09)
 for(let s of [-1,1]){
 let b=Math.sin(t+s)*4;line({x:s*8,y:-9},{x:s*(10+b),y:8},'#3b1e2b',10)
 poly([s*4,4,s*10,1,s*(18+b),11,s*6,10],'#472a37','#996660')
 line({x:s*11,y:-18},{x:s*23,y:-9+b},'#31212a',11)
 line({x:s*23,y:-9+b},{x:s*21,y:3+b},'#633349',9)
 for(let j=0;j<3;j++)line({x:s*21,y:2+b},{x:s*(18+4*j),y:10+b-j},'#2d1226',2.8)
 for(let j=0;j<3;j++){
 let q=s*(12+6*j),z=-37+5*j+Math.sin(j+t)
 line({x:s*7,y:-18},{x:q,y:z},'#3a2034',5);line({x:q,y:z+5},{x:q+s*6,y:z-3},'#733754',2)
 oval(q,z,9,6,'#251636');oval(q,z-2,7,4,r===3?'#a34665':'#594480')}
 }
 poly([-12,6,-17,-22,-9,-18,0,-36,10,-18,17,-24,11,6,0,1],m.flash>g.t?'#ab5684':'#402439','#9d6278')
 for(let j of [-1,1]){aura(j*5,-17,9,'#d72cff');oval(j*5,-17,3,1.7,'#fff5ff')}
 shard(0,-6,6,r===3?'#ff8b38':'#94f87f')
 if(guard){h.beginPath();h.ellipse(0,-11,32,36,0,0,6.29);h.strokeStyle='#ef91fa';h.lineWidth=1.4;h.stroke()}
 h.restore()
}else{
 h.save();let hue={g:'#ff7333',h:'#42fbca',t:'#a6e34f',a:'#ffcb63',b:'#f5a1ff',v:'#7ffafe',l:'#acff8e'}[k]
 if(m.elite)hue='#ffdc78'
 if(hue)aura(x,y-4,m.elite?32:22,hue)
 if(k==='v'&&mist(m))h.globalAlpha=.48
 creature(m)
 if(k==='h'){line({x:x-5,y:y-9},{x:x+5,y:y-9},hue,3);line({x,y:y-14},{x,y:y-4},hue,3)}
 if(k==='g'){for(let i=0;i<5;i++)circle(x+Math.sin(t+i)*4,y+2*i,1.7-i*.2,hue)}
 if(k==='t'||k==='b'){for(let j of [-1,0,1])oval(x+j*5,y-9+Math.abs(j),2.5,4,hue)}
 if(k==='a'&&m.armor){h.beginPath();h.arc(x,y,15,.1,3.05);h.strokeStyle=hue;h.lineWidth=2;h.stroke()}
 if(m.elite)textAt('♛',x,y-32,'#ffdf84',18)
 if(k==='v')circle(x,y-7,13+Math.sin(t),hue,1)
 h.restore()
 }
 if(m.healed>g.t)textAt('+',x+12,y-17,'#90ffc0',17)
 if(g.focus===m.id)circle(x,y,22,'#fff3a7',2)
}
function ixWeather(){
let t=sceneTime(),h=ctx,i=g.i
if(i===1||i===4){
 for(let j=0;j<20;j++){
 let a=(t*.42+j*.34)%1;h.save();h.globalAlpha=(1-a)*.53;h.beginPath();h.ellipse(18+(j*147)%362,130+j*53%340,a*12,a*4,0,0,Math.PI*2);h.strokeStyle='#c3fbff';h.lineWidth=.9;h.stroke();h.restore()}}
if(i===3||i===5){for(let j=0;j<19;j++){let x=((t*47+j*137)%460)-30,y=39+j*79%421+Math.sin(t*2+j)*6;line({x,y},{x:x+9,y:y-2},'#f7e6ac8a',1.3)}}
if(i===7||i===1||i===5||i===9){for(let j=0;j<14;j++){let x=22+((j*111)%356)+Math.sin(t+j)*9,y=50+j*67%401+6*Math.cos(t+j);aura(x,y,5+Math.cos(t*2+j)*2,i==9?'#fa90ff':i==5?'#ffad58':'#cfff70')}}
if(i===6||i===2){for(let j=0;j<3;j++){let q=pos(g.paths[0],g.paths[0].len*(.3+j*.24));h.save();h.translate(q.x,q.y);h.scale(1,.58);h.rotate(t*.3);for(let n=0;n<6;n++){h.rotate(Math.PI/3);seal(0,-12,1.8,'#edc16d')}h.restore()}}
if(g.skillEnd>g.t&&g.active){let p=g.paths[0];h.beginPath();for(let v of p.points)h.lineTo(v.x,v.y);h.lineWidth=23;h.strokeStyle='#96ffd32e';h.stroke()}
}
function mist(m){return !(g.i===1&&g.skillEnd>g.t)&&m.d>g.paths[0].len*.22&&m.d<g.paths[0].len*.69}
function ixCourt(m){
 let h=ctx,{x,y}=m,t=g.t*6+m.id
 oval(x,y+6,10,4,'#0c231ea1');h.save();h.translate(x,y+Math.sin(t)*1.5)
 if(m.tank){for(let s of [-1,1]){line({x:s*4,y:-4},{x:12*s,y:3+Math.sin(t+s)*3},'#674021',5);oval(s*8,-8,7,6,'#476828');oval(s*7,-11,6,4,'#92c94c')}
 poly([-8,6,-6,-10,0,-14,6,-10,8,6,0,4],'#774e2c','#c2984d');oval(0,-11,8,5,'#85bd45')}
 else if(!m.fast){for(let s of [-1,1]){line({x:s*4,y:0},{x:s*(6+Math.sin(t)*3),y:8},'#653c25',3);line({x:s*3,y:-5},{x:s*8,y:-16},'#533420',2);line({x:s*6,y:-11},{x:s*2,y:-14},'#eed388',1.5)}
 oval(0,0,8,6,'#bb8142');oval(0,-5,6,6,'#735127')}
 else{for(let s of [-1,1]){oval(s*5,-7,4,5,'#6dcc66');line({x:0,y:0},{x:s*10,y:Math.sin(t)*4},'#4eaf4b',2)}oval(0,0,7,7,'#38783a')}
 for(let s of [-1,1])circle(s*2.6,-2,1.3,'#faffad');h.restore()
 if(m.champion)circle(x,y,17,'#ffdb7c',2)
}
const afterIx=[null,
[11,'Mein Fuß ist wieder frei! Der Schlamm hat mir sogar eine neue Zehe geschenkt.','Piri, an deiner Wurzel klebt Lehm mit einem Zeichen. Woher hast du den?','Von den Ruinen. Leg dein Ohr an die Steine. Aber erschrick nicht, wenn sie dir antworten.'],
[-1,'Unter der siebten Hand ist ein winziger Ritter eingeritzt. Beim Abzeichnen merke ich, dass sein Handschuh fehlt.','Eine Glocke schlägt. Nur einmal. Der Ton kommt von der anderen Seite der Schlucht.'],
[12,'Alle drüben! Ich kann die Seile wieder festzurren.','Wer hat die Glocke geläutet? Ich sah nur einen grauen Handschuh.','Dann hast du mehr gesehen als ich. Frag Piri am Schrein. Er erkennt jeden im Wald an seinem Schritt.'],
[11,'Da ist er! Der dritte Schlag. Aber diesmal kommt er von oben.','Aus dem Dorf in den Wipfeln?','Steck mich in deine Kapuze. Ich kann gut klettern, aber ganz schlecht runtergucken.'],
[12,'Die Kinder haben sich um schwarze Früchte gestritten. Ich habe sie alle vergraben.','Alle? Was hältst du hinter deinem Rücken?','Eine ist aufgebrochen. Schau, derselbe Ritter wie in deiner Zeichnung. Der Zweig soll euch zur Pyramide führen.'],
[-1,'Die Hand unter den sechs anderen ist ein Panzerhandschuh. Genau wie der an der Brücke.','Er hat uns gewarnt. Warum hat jemand versucht, ihn aus dem Stein zu kratzen? Ich will den Smaragdenen selbst fragen.'],
[1,'Du kommst wegen des Ritters. Sein Zeichen trägst du auf jeder Seite deines Buchs.','Er hat die Menschen an der Brücke gerettet. Weshalb fehlt sein Name?','Wenn ich ihn ausspreche, hört der Riss mit. Komm in den Garten. Dort verständigen wir uns anders.'],
[1,'Du hast gewonnen. Doch behalte die Kristalle noch einen Augenblick.','Der Baumhüter ruft! Warum antwortest du ihm nicht?','Er hört mich nicht mehr. Zerschlage die drei Schattenwurzeln am Riss. Dann kann ich zu ihm durchdringen.']]

const locals={"0": [10, "Ich habe zwölf Fahrgäste übergesetzt. Zwölf Münzen im Beutel. Und jetzt zähle ich dreizehn Schatten am Steg.", "Ist noch jemand unter Deck, Fährmann?", "Unter Deck ist nur Ballast. Sieh mal, der da löst sich gerade vom Holz.", "Mein Anhänger wird heiß. Bring die Leute durchs Tor, Tamo. Ich halte die Schatten hier auf!"], "1": [11, "He! Auf dem nächsten Brett stehst du auf meinem Fuß.", "Entschuldige. Ich dachte, das wäre ein Zweig.", "Ist es auch. Der Rest von mir steckt im Schlamm. Wenn du mir hilfst, zeige ich dir, wer den Steg von unten annagt."], "2": [-1, "Auf dem Stein sind dieselben sechs Farben wie an meiner Spange. Jemand hat die Zwischenräume mit frischem Lehm gefüllt.", "Seltsam. Der Lehm pulsiert im Takt meines Anhängers. Ich lasse ihn lieber, wo er ist."], "3": [12, "Wenn die Glocke zweimal schlägt, schneide ich die Seile durch.", "Auf der anderen Seite sind noch Leute!", "Deswegen warte ich ja auf den zweiten Schlag. Gib mir Zeit, die Letzten herüberzuholen."], "4": [11, "Psst. Der Wasserfall schluckt die leisen Schläge. Leg dein Ohr hier an meine Rinde.", "Einer für dich, einer für den Wald. Wo ist der dritte?", "Genau das wollte ich dich fragen. Seit gestern ist da nur noch ein Loch im Takt."], "5": [12, "Die Kinder haben dir etwas aus dem Baumhaus heruntergeworfen.", "Ein Zweig? Der dreht sich ja in meiner Hand.", "Er zeigt nach Ixolun. Da steht der älteste Baum, den wir je auf Wanderschaft gesehen haben."], "6": [-1, "Die Pyramide wirft ihren Schatten auf sechs Hände. Und da unten, unter all dem Moos, ist noch eine.", "Die Finger sind nach oben gebogen. Als hätte jemand versucht, die Splitter aufzufangen."], "10": [-1, "Gestern war der Zweig noch grün. Jetzt ist er voll Sand. Wenn ich ihn schüttle, klingt er wie Tamos Münzbeutel.", "Eine Wurzel bohrt sich durch das Leder meiner Tasche. Sie zeigt Richtung Küste."], "11": [13, "Eine Laterne für den Weg? Heute die zweite zum halben Preis.", "Mitten am Tag?", "In Qamis zählen wir mittags die Schatten. Heute fehlen siebzehn. Wer seinen sucht, braucht Licht von zwei Seiten."], "12": [13, "Behalte dein Geld. Das Glas hier bezahlst du mir mit einem Gefallen.", "Was soll ich tun?", "Falls du die Karawane findest, sag meiner Schwester, sie schuldet mir noch eine Partie Würfel. Der Sand zeigt dir den Weg."], "13": [14, "Du siehst zwei Sonnen. Welche von beiden soll ich für dich verschlingen?", "Warte. Wenn ich einen Kiesel ins Wasser werfe, zittert nur die linke.", "Gut beobachtet. Dann kannst du auf dem Rückweg vielleicht auch meinen echten Schatten erkennen."], "14": [-1, "Eine Zeile im Mosaik fehlt. Der Meißel ist an derselben Stelle drei Mal abgerutscht.", "Wer hier einen Namen ausgelöscht hat, dem zitterte die Hand."], "15": [13, "Bleib stehen. Zähl die Schritte nach deinem letzten.", "Eins, zwei … jetzt laufen sie vor uns!", "So fing es an, als die Karawane verschwand. Diesmal laufe ich ihnen nicht hinterher."], "16": [-1, "Unter der Salzkruste steckt blaues Glas. Als ich es anfasse, frieren meine Finger daran fest.", "Ich kann das Meer hören. Bis zur Küste sind es vier Tagesreisen."], "20": [17, "Heb die Flasche am Hals hoch. Das Siegel verträgt kein Süßwasser.", "Seit wann bringen Wellenrosse Flaschenpost?", "Seit die Menschen aufgehört haben, ihre Briefe zu öffnen."], "21": [17, "Zwei Höhlen schmecken nach Salz. Die dritte schmeckt nach Sand.", "Da vorne liegt ein Würfel aus Qamis. Sind hier Händler durchgekommen?", "Ja. Eine Frau hat mich gebeten, ihrem Bruder auszurichten, dass er diesmal die Würfel mitbringen soll."], "22": [15, "Ich drehe seit Sonnenaufgang an dieser Kurbel. Der schwarze Strahl bleibt auf den Booten.", "Und wenn wir die Linse abdecken?", "Dann findet die letzte Fähre nicht nach Hause. Halte mir die Treppe frei, ich tausche das Glas."], "23": [15, "Die Möwen haben heute kein einziges Mal geschrien.", "Vielleicht sind sie satt?", "Die hier? Niemals. Schau unter den Steg. Da fährt ein Schiff mit gesetzten Segeln auf dem Meeresgrund."], "24": [-1, "Das Fährseil spannt sich stromaufwärts. Tamo hätte gesagt, dass Wasser nur bergab fließt.", "Jetzt schwimmt sogar das Treibholz den Hügel hinauf. Ich muss die Brücke sichern."], "25": [16, "Das Siegel kenne ich. Für diesen Brief habe ich mein schnellstes Boot gebaut.", "Ist der Bote je zurückgekehrt?", "Ich stehe doch vor dir. Das Boot allerdings läuft noch immer irgendwo da draußen."], "26": [-1, "Das Papier zerfällt am Rand. „Hört die siebte Stimme an.“ Darunter kann ich sechs Unterschriften lesen.", "Die Tinte der ersten ist noch nass."], "27": [17, "Welcher Mond bringt dich sicher zum Turm?", "Der ganz links. Nur unter ihm zittern die Wellen.", "Dann steig auf. Die beiden anderen versuchen gerade, uns einzuholen."], "30": [18, "Hörst du das Knistern? Seit gestern hält der Amethystene den Blitz über uns fest.", "Wie viele sind noch im Dorf?", "Zwei Familien und mein Vater. Er behauptet, die Esse brauche ihn. Ich hole ihn. Bewach den Weg."], "31": [-1, "Da sind Fußspuren unter dem Eis. Ich sehe Rüstungen, aber keine Gesichter.", "Einer der Helme dreht sich, wenn ich mich bewege. Besser, ich bleibe in der Nähe des Ufers."], "32": [18, "Fünf Schläge aus dem Berg. Dann hat es unseren Turm getroffen.", "Immer nach dem fünften?", "Immer. Merk dir das, wenn du zum Gipfel gehst."], "33": [19, "Meine Tochter schickt dich, was? Ich gehe, sobald das Eisen kalt ist.", "Euer Herd ist voller Schnee.", "Eben. Und der Amboss glüht noch immer. Irgendetwas stimmt da oben ganz und gar nicht."], "34": [19, "Die Kerbe hier hat meine Zange hinterlassen. Den Schild habe ich vor vierzig Wintern repariert.", "Warum fehlt das Wappen?", "Sein Träger wollte keins. Hat den Lohn in die Schale für die Waisen gelegt und ist gegangen."], "35": [20, "Zwei Eingänge. Eine Brücke. Dein Blick fliegt zu oft hin und her.", "Dann stelle ich die Wache an den Zusammenfluss.", "Und ich behalte von hier oben die Höhlen im Auge. Wenn ich rufe, kommen sie von beiden Seiten."], "36": [20, "Du suchst das Ende der Spur? Sie führt in die Wolken.", "Hier draußen kann doch niemand einfach …", "Hier lag eine Insel vor Anker. Ich habe auf ihrem höchsten Mast geschlafen."], "40": [21, "Fang die Leine! Und um Himmels willen, wickle sie dir nicht um die Hand.", "Was hält das andere Ende fest?", "Mein Luftschiff. Wenn wir Pech haben, gleich auch diese halbe Insel."], "41": [22, "Du riechst nach Schnee. Hast du den Falken gesehen?", "Er schläft jetzt auf einem Felsen am Grat.", "Dann bringen wir ihm seinen Mast zurück. Wenn wir nur herausfinden, wohin der Hafen treibt."], "42": [21, "Lass die Bremse los! Das Rad muss rückwärts laufen.", "Aber dann sinken wir doch.", "Langsam, ja. Ohne das Rad wären wir schon vor einer Minute unten gewesen."], "43": [-1, "Die Feder steigt im Wasserfall nach oben. Am Rand ist sie schwarz, in der Mitte noch silbern.", "Mein Anhänger zieht in dieselbe Richtung. Ich hoffe, der Leviathan lebt noch."], "44": [22, "Auf der Karte war ein Stück Himmel, das man zusammenfalten konnte.", "Hast du es gefressen?", "Nur eine Ecke. Der Silberne hat den Rest im Turm versteckt."], "45": [-1, "Wenn die Windkugel meinen Namen rückwärts spricht, kribbelt es in meinen Zähnen.", "Ich antworte ganz leise. Aus der Kugel dringt eine fremde Stimme. „Öffnet das Tor.“"], "46": [21, "Die Uhr hing im Tauwerk, als die Insel auseinanderbrach. Sie geht nur eine Stunde weit.", "Dieselbe Stimme wie in der Windkugel!", "Dann bring sie dem Goldenen. Ich fliege schon mal voraus und mache die Werft klar."], "50": [-1, "Dreizehn Schläge. Beim letzten sind alle Leute gleichzeitig stehen geblieben.", "Jetzt laufen sie weiter. Nur ein alter Mann neben mir zählt immer noch an den Fingern nach."], "51": [21, "Da bist du ja! Hier, der Hangarschlüssel. Versteck ihn unter deinem Umhang.", "Warum flüsterst du?", "Am Nebentisch sitzt der Mann, der gerade befohlen hat, alle Luftschiffe am Boden zu halten."], "52": [21, "Wenn ich das Glasdach öffne, sehen sie uns vom Palast aus.", "Wie lange brauchst du, bis der letzte Frachter in der Luft ist?", "Bis die Schatten am Tor sind, wenn du nichts tust. Ein bisschen länger wäre mir lieber."], "53": [-1, "Die Brücke hebt sich, und ein kleines Mädchen lässt die Hand seiner Mutter los.", "Ich erreiche sie nie rechtzeitig. Die Uhr aus den Wolken … vielleicht reicht eine einzige Sekunde."], "54": [23, "Die Akte zum Pakt? Drittes Regal, hinter den Steuerlisten.", "Du musstest gar nicht nachsehen.", "Ich lese sie jeden Abend. In der Hoffnung, dass irgendwann eine andere Unterschrift unter dem Befehl steht."], "55": [23, "Zieh an der Kordel, wenn die Wache wegschaut.", "Hinter den Bannern ist noch ein Bild. Ein Mann hält die Sonne in beiden Händen.", "So sah die Parade früher aus. Wir haben einmal alle sieben gefeiert."], "56": [24, "Gestern habe ich diese Hecke geschnitten. Heute halte ich wieder die Samen in der Hand.", "Kann man so auch einen Fehler rückgängig machen?", "Ich erinnere mich noch an jeden einzelnen Ast. Frag den Goldenen, woran er sich erinnert."], "60": [21, "Weiter kann ich dich nicht bringen. Hinter dem Pass vereisen die Steuerseile.", "Wie finde ich dich auf dem Rückweg?", "Du kennst doch die dreizehnte Stunde. Wenn sie schlägt, bin ich hier. Versprochen."], "61": [-1, "Sechs Steine im Bogen. Auf der Südseite haben sie geleuchtet. Von hier sehen sie aus wie kalte Asche.", "Als ich die Hand auf die Mauer lege, drückt jemand von der anderen Seite dagegen."], "62": [25, "Tritt neben die Wurzeln, kleiner Wanderer. Sie träumen, dass sie noch leben.", "Wer hat hier zuletzt einen Baum blühen sehen?", "Ich. Damals hatte ich noch kein Geweih."], "63": [-1, "Ich fahre mit dem Finger über die leere Wachliste. Immer an derselben Stelle ist das Papier dünn gerieben.", "Ein Abdruck von einem Handschuh aus Metall. Jede Nacht, Zeile für Zeile."], "64": [25, "Die Leute ließen dem Wächter jeden Abend einen Teller stehen.", "Kam er jemals zum Essen?", "Einmal. Er saß bis zum Morgen bei einem Kind, das Angst vor der Dunkelheit hatte."], "65": [-1, "Im Teich sehe ich mein Spiegelbild und sechs Farben. Dazwischen liegt ein schmaler grauer Streifen.", "Ich bewege die Hand. Der Streifen bleibt. Zum ersten Mal sehe ich, was die Splitter zusammenhält."], "66": [25, "Von hier an musst du allein gehen. Mein Geweih passt nicht durch das Tor.", "Du könntest es abwerfen.", "Ja. Aber dann vergisst der Wald, wie seine Äste aussahen."]}
const cast=split('Lehrling|Der Smaragdene|Der Topasene|Der Azurene|Der Amethystene|Der Silberne|Der Goldene|Der Graue|Der Ritter|Chronik|Tamo · Fährmann|Piri · Rankenwichtel|Yara · Waldläuferin|Nadir · Händler|Sphinx der Oase|Mara · Leuchtfeuerwache|Jorek · Bootsbauer|Neris · Wellenross|Edda · Wache|Bryn · Schmied|Sturmfalke|Liv · Pilotin|Fenn · Wolkenfuchs|Silas · Archivar|Ila · Gärtnerin|Hirsch des Waldes')
function meeting(i,end=false){let v=(end?replies16:scenes16)[i];if(v){let seq=scenePair(...v);if(end&&i===19)seq.duo.push([9,chronicle[2]]);return seq}if(i>=10&&i<20)return qScene(i,end);
if(i>0&&i<9&&end){let [guest,a,b,c]=afterIx[i];return {guest,duo:guest<0?[[0,a],[0,b]]:[[guest,a],[0,b],[guest,c]]}}
if(i===0&&end)return {guest:10,duo:[[10,'Zwölf Leute in Sicherheit. Und der dreizehnte Schatten?'],[0,'Er hat etwas verloren. Einen Zweig, der an meinem Ärmel zupft.'],[10,'Den kenne ich! Piri. Bring ihn zum Sumpfsteg und pass auf, wo du hintrittst.']]}
let c=Math.floor(i/10),custom=locals[i],guest=(!end&&custom)?custom[0]:c+1
let duo=end?[[0,aftermath[c][0]],[guest,aftermath[c][1]],[9,chronicle[c+1]]]:custom?custom.slice(1).map((t,j)=>[guest<0||j%2?0:guest,t]):[[0,lines[i][0]],[guest,lines[i][1]]]
return {guest,duo}}
function transcript(i){let {guest,duo}=meeting(i);return '<h3>'+(guest<0?'Gedanken unterwegs':'Begegnung · '+cast[guest])+'</h3>'+duo.map(([id,t])=>'<p><b>'+(guest<0?'Ich':cast[id])+'</b>　'+t+'</p>').join('')}
function conversation(i,end=false,replay=false){
 let c=Math.floor(i/10),{guest,duo}=meeting(i,end)
 scene={i,end,replay,duo,n:0,guest}
 dlg.className='scene';dlg.innerHTML='<div class="stage" style="background-image:linear-gradient(#07162133,#06142044 45%,#071621ed),url('+art[9+i]+')"><div class="location"><small>'+realms[c]+'</small><h2>'+label(i)+'</h2></div><div class="actors"><div class="actor">'+bust(0)+'</div>'+(guest<0?'':'<div class="actor">'+bust(guest)+'</div>')+'</div><div id="speech"></div></div>';dlg.showModal();speak(0)}
function speak(d){
 let s=scene;s.n+=d
 if(s.n>=s.duo.length)return exitScene()
 let [who,t]=s.duo[s.n],last=s.n==s.duo.length-1,mono=s.guest<0
 speakFace(who,t);$('.actors').className='actors '+(mono?'alone':who==9?'both':who?'right':'left')
 $('#speech').innerHTML='<div class="speech '+(mono?'thought':who===9?'narrator':who?'rhs':'')+'"><div class="tag">'+(mono?'In Gedanken':cast[who])+'　'+(s.n+1)+' / '+s.duo.length+'</div>'+t+'</div><div class="row">'+btn('Zurück','speak(-1)','',!s.n)+btn('Überspringen','exitScene()')+btn(last?s.replay?'Tagebuch':s.end?'Abschluss':'Zum Level':'Weiter ▸','speak(1)','gold')+'</div>'}
function harbor(){
let paths=[shape([198,49,195,78,165,113,162,129,182,142,245,162,268,185,253,207,185,237,173,252,179,275,191,304,193,370,191,478].map(n=>n/2))]
return {paths,pads:[[130,298],[252,297],[114,221],[290,246],[186,187],[106,161],[239,113],[132,85]].map(([x,y])=>({x,y,s:0}))}}
const manifest=['0000000','0101101101','20020020020','111011101110','22010221023']
const calls=split('Schatten am Steg|Flügel über dem Wasser|Panzer aus Korallen|Der Schwarm|Der dreizehnte Fahrgast')
const hints=split('Ein Kristallling an der ersten Kurve deckt Steg und Dorf ab.|Splitterwächter feuern schnell genug, um die Nachtflügel abzufangen.|Die Panzerkrabben wehren kleine Treffer ab. Setze auf Weitschüsse.|Klangkristalle treffen dicht gedrängte Gruppen. Nutze den Splitterregen.|Die Flut bringt den Gezeitenpanzer. Markiere ihn und halte deine Nova bereit.')
function harborPanel(){
let w=Math.min(4,g.w-(g.active?1:0)),t=g.mon.find(m=>m.captain),left=g.active?g.amount-g.spawn+g.mon.length:g.amount
let current=g.active?g.w:g.w+1
return '<div class="logbook"><div class="tag">HAFENWACHE　'+current+' / 5</div><strong>'+calls[w]+'</strong><div class="knots">'+calls.map((t,i)=>'<i class="'+(i<w?'passed':i===w?'now':'')+'"></i>').join('')+'</div>'+(t?'<div class="bossbar">Gezeitenpanzer <progress max="'+t.max+'" value="'+t.hp+'"></progress></div>':g.active?'<small>'+left+' Gegner verbleiben</small>':'<small>'+hints[w]+'</small>')+'</div>'
}
function harborSpawn(){
let a=Number(manifest[g.w-1][g.spawn]),h=g.w
enemy(0,{fast:a===1,tank:a>1,captain:a===3,armor:a===2?5:0,hp:[36+h*9,25+h*8,80+h*22,1220][a],speed:[39,75,27,22][a],k:0})
}
function favor(net){if(g.i!==0||g.w!==2||g.active||g.favor)return;g.favor=net?'net':'mana';if(!net)g.team[0].mana+=65;checkpoint();ui()}
function oval(x,y,a,b,col){ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
function poly(pts,c,stroke){ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.85;ctx.stroke()}}
function skyport(){let h=ctx,t=sceneTime()
h.save();h.beginPath();h.rect(61,379,72,121);h.rect(247,373,77,127);h.rect(0,456,61,44);h.clip()
for(let j=0;j<125;j++){
 let x=(j*67+t*5)%400,y=374+(j*31)%126+Math.sin(j+t*2)*2
 h.globalAlpha=.35+.33*Math.sin(j+t*3);line({x,y},{x:x+2+(j%8),y:y-.6},'#c2ffff',j%3?.8:1.6)}
h.restore()
for(let i=0;i<3;i++){let x=(t*14+1500-i*22)%560-80,y=68+Math.sin(t*.6+i)*16+i*10;let f=Math.sin(6*t+i)*3.3;h.beginPath();h.moveTo(x-7,y+f);h.quadraticCurveTo(x-4,y-2,x,y+1);h.quadraticCurveTo(x+2,y-2,x+7,y+f);h.strokeStyle='#20332b';h.lineWidth=1.3;h.stroke()}
if(g.favor==='net'){h.save();h.globalAlpha=.66;for(let i=0;i<8;i++){line({x:159+i*9,y:350},{x:171+i*7,y:395},'#a1f2eb',1);line({x:161,y:350+i*6},{x:223,y:350+i*6},'#dbfaf5',1)}h.restore()}
for(let [x,y] of [[145,441],[238,441],[154,307],[230,307],[150,54],[248,54]])aura(x,y,10+Math.sin(t*5+x)*2,'#ffd978')
}
function shard(x,y,r,c){let pts=[x,y-r,x+r*.66,y-r*.05,x,y+r,x-r*.66,y]
poly(pts,'#175072','#0a2835');poly([x,y-r,x-2,y+2,x-r*.66,y],c)
poly([x,y-r,x+r*.66,y-r*.05,x-2,y+2],'#efffff')
poly([x-2,y+2,x+r*.66,y-r*.05,x,y+r],'#4599c6')
line({x,y:y-r},{x:x-r*.66,y},'#fbfeff',1)}
function guardian(p){
let {x,y,u}=p,t=g.t*3+x,s=1+(u.l-1)*.043,r=[10,11,12][u.t],h=ctx
oval(x,y,13,5,'#001c2e9c');h.save();h.translate(x,y-14+Math.sin(t)*2);h.scale(s,s);aura(0,0,22,'#60ecff')
if(u.t===1){for(let j of [-1,1]){poly([j*4,-5,j*16,-11,j*13,1,j*7,8],'#246782','#c5fcff');shard(j*12,2+Math.sin(t+j)*2,6,'#73f6ff')}}
if(u.t===2){poly([-12,9,-7,-9,0,-15,7,-9,12,9,0,12],'#194672','#e8fafa');for(let j=0;j<2;j++){h.beginPath();h.ellipse(0,1,16+j*2,4+j*2,t/4+j*2.7,0,Math.PI*2);h.lineWidth=1;h.strokeStyle='#94f7ff';h.stroke()}}
shard(0,-3,r,'#60efff')
poly([-6,-5,0,-3,6,-5,4,2,0,4,-4,2],'#0e293d')
for(let j of [-1,1]){oval(j*2.4,-.7,1.1,1.6,'#f4fcff');if(!u.t)shard(j*10,3+Math.sin(t+j)*2,4,'#c8ffff')}
if(u.l>=4)for(let j of [-1,1])shard(j*6,-12,4,u.a?'#abcfff':'#ffe3a2')
if(u.l>=7)shard(0,-19,4,'#ffd670')
h.restore();if(p.walking)return;circle(x+14,y+8,7,'#102737');textAt(u.l,x+14,y+8,'#fffada',11)
}
function creature(m){
let {x,y}=m,h=ctx,t=g.t*8+m.id,flip=Math.sin(t),s=m.captain||m.elite?1.65:m.tank?1.12:.9
oval(x,y+5,10*s,4*s,'#140c216e')
h.save();h.translate(x,y-(m.fast?9:2)+flip*1.5);h.scale(s,s)
let c=m.flash>g.t?'#cd9aff':'#261636',rim=m.captain?'#ffba61':'#9963bf'
if(m.fast){for(let j of [-1,1]){h.save();h.scale(j,1);h.rotate(flip*.54);poly([4,-3,11,-11,20,-12,14,-4,13,3,9,1,5,5],c,rim);poly([6,-3,17,-10,11,-2,10,1],'#643178');h.restore()}}
else if(m.tank){for(let j of [-1,1]){for(let i=0;i<3;i++){let a=Math.sin(t+i*2+j)*2;line({x:j*7,y:-4+i*4},{x:j*(14+a),y:-3+i*4},c,3);line({x:j*(14+a),y:-3+i*4},{x:j*(16+a),y:2+i*4},'#421e51',2)}
poly([j*8,0,j*15,-8,j*20,-8,j*17,-2,j*22,-4,j*18,3,j*10,4],c,rim)}
poly([-12,2,-11,-7,-6,-12,0,-9,6,-12,11,-7,12,2,0,8],c,rim)
for(let j of [-1,1])poly([0,-8,j*6,-11,j*10,-5,j*1,-3],'#79428d')
if(m.captain||m.elite)shard(0,-12,6,'#ffb566')}
else{for(let j=0;j<5;j++){let v=Math.sin(t/2+j);oval(-9+j*4.5,4+v*1.6,3,4,c)}
poly([-8,-1,-11,-12,-4,-7,5,-8,10,-13,9,0],c,rim)}
oval(0,0,m.tank?9:8,7,c)
for(let j of [-1,1]){aura(j*3,-1,5,'#ea46ff');oval(j*3,-1,1.55,2.1,'#fff3ff')}
h.restore()
let d=m.captain?34:m.fast?27:m.tank?20:17,w=m.captain?46:23
queueLife(m,x,y-d-1,w+2,m.captain?'#ffb842':'#fb788e')
}
function harborBolt(q){
let f=Math.min(1,1-q.life/.17),x=q.x+(q.b-q.x)*f,y=q.y-14+(q.e-q.y+14)*f-17*Math.sin(Math.PI*f)
aura(x,y,10,q.col);circle(x,y,2.5,'white')
for(let j=1;j<=6;j++){let u=Math.max(0,f-j*.035);circle(q.x+(q.b-q.x)*u,q.y-14+(q.e-q.y+14)*u-17*Math.sin(Math.PI*u),2.3-j*.3,q.col)}
if(f>.7){circle(q.b,q.e,(f-.7)*37,q.col,1.5);aura(q.b,q.e,13,'#bfffff')}
}

function exitScene(){let {i,end,replay,epilogue}=scene;scene=null;dlg.close();dlg.className=''
if(epilogue)return finale();if(replay)return journal(Math.floor(i/10),i)
if(end)return results(true)
mission(i)}
function brief(i){if(i>save.open)return;save.seen??={};save.seen[i]=true;persist();conversation(i)}
function encounters(id=0){
let seen=places.map((_,j)=>j).filter(j=>dev||save.seen?.[j]||j<save.open)
let ids=[...new Set(seen.map(j=>meeting(j).guest))]
let list=seen.filter(j=>meeting(j).guest===id).map(j=>btn(label(j),'journal('+Math.floor(j/10)+','+j+')','wide')).join('')
page(1,'<section class="book"><div class="pane">'+btn('‹ Reisetagebuch','journal()')+'<h1>Begegnungen</h1><div class="faces">'+ids.map(n=>btn(bust(n<0?0:n)+'<span>'+(n<0?'Gedanken':cast[n].split(' · ')[0])+'</span>','encounters('+n+')',id===n?'on':'')).join('')+'</div></div><article class="pane">'+(id?'<div class="entry">'+bust(id<0?0:id)+'</div><h2>'+(id<0?'Meine Gedanken':cast[id])+'</h2>'+list:'<h2>Weggefährten</h2><p>'+(seen.length?'Wähle ein Porträt. Hier findest du die Orte, an denen sich eure Wege gekreuzt haben.':'Nach deinem ersten Gespräch in Veluna erscheint hier ein Porträt.')+'</p>')+'</article></section>')}
function journal(c=Math.floor(save.open/10),i=-1){
let total=0;while(save.stars[10*total+9]&&total<7)total++;if(dev)total=7
let hist=chronicle.slice(0,total+1).map((t,j)=>'<h3>'+(j?realms[j-1]:'Das Herz von Amedina')+'</h3><p>'+t+'</p>').join('')
let entries=places.map((n,j)=>Math.floor(j/10)==c?btn((j%10+1)+'　'+(dev||save.seen?.[j]||j<=save.open?n:'Unentdeckt'),'journal('+c+','+j+')',j==i?'gold':'',!(dev||save.seen?.[j]||j<=save.open)):'').join('')
let body=i<0?hist+(save.ending?'<h3>Dein Pakt</h3>'+ends[save.ending-1]:''):'<div class="scenic" style="background-image:url('+art[9+i]+')"></div><h2>'+label(i)+'</h2><p>'+story[i]+'</p>'+transcript(i)+btn(meeting(i).guest<0?'Monolog abspielen':'Gespräch abspielen','conversation('+i+',false,true)','gold')
+((i%10==9||i<19||replies16[i])&&(dev||save.stars[i])?btn('Nachspiel','conversation('+i+',true,true)'):'')
if(i===69&&save.ending)body+=btn('Epilog wiederholen','ending('+save.ending+',true)');page(c+2,'<section class="book"><div class="pane">'+btn('‹ Hauptmenü','home()')+'<h1>Reisetagebuch</h1>'+btn('Die bisherige Geschichte','journal('+c+')','wide')+btn('Begegnungen & Gedanken','encounters()','wide')+'<div class="chips">'+realms.map((n,j)=>btn(j*10>save.open?'◇':n,'journal('+j+','+j*10+')',j==c?'on':'',j*10>save.open)).join('')+'</div><div class="list">'+entries+'</div></div><article class="pane">'+body+'</article></section>')}
function enterDev(c=0){inputProbe=null;
 if(!dev){regular=save;save={...save,stars:{...save.stars},medals:{...save.medals},lights:{...save.lights},leaves:{...save.leaves},seen:{...save.seen},run:null,open:69};dev=true}
 page(c+2,'<div class="pane" style="max-width:760px;margin:auto"><div class="tag">DEV · Testmodus</div><h1>Alle Level testen</h1><p>Deine Kampagne bleibt unverändert. Im Kampf öffnet DEV die Cheats. Die letzten beiden Level jedes Kapitels sind Duell und Boss.</p><div class="chips">'+realms.map((r,j)=>btn(r,'enterDev('+j+')',j==c?'on':'')).join('')+'</div><div class="list">'+places.map((p,j)=>Math.floor(j/10)==c?btn(label(j)+(j%10==9?' · Boss':j%10==8?' · Duell':''),'brief('+j+')',j%10>=8?'gold':''):'').join('')+'</div><div class="row">'+btn('Tagebuch','journal('+c+')')+btn('Freies Duell','duel()')+btn('Gerätetest','probeScreen('+10*c+')','dev')+btn('Testmodus verlassen','leaveDev()')+'</div></div>')}
function leaveDev(){inputProbe=null;save=regular;regular=null;dev=false;home()}
function cheats(){if(!dev||!g||g.end)return
 popup('DEV · '+(g.i<0?'Arena':label(g.i)),'Nur in dieser Testpartie aktiv. Ein Sprung startet den letzten Abschnitt mit der aktuellen Aufstellung.','<div class="list">'+(inputProbe?.board===g?btn('Testergebnis','probeSummary()','gold'):'')+btn('+1.000 Mana','cheat(0)')+btn('Leben schützen · '+(g.god?'an':'aus'),'cheat(1)')+btn('Zauber aufladen','cheat(2)')+btn(g.D?'Runde 10':g.i%10==9?'Boss starten':'Letzte Welle','cheat(3)')+btn('Sieg testen','cheat(4)')+btn('Level wechseln','enterDev('+g.c+')')+btn('Weiter','dlg.close()','gold')+'</div>')}
function cheat(n){if(!dev||!g||g.end)return;dlg.close()
if(n==0)g.team[0].mana+=1000
if(n==1)g.god=!g.god
if(n==2){g.charge=100;g.cd=0}
if(n==3){g.w=g.max-1;g.active=false;g.grey=-1;g.phase=0;g.curse=0;g.mon=[];g.shot=[];g.reset=false;g.silence=0;g.team[0].mana+=1000;for(let p of g.pads){p.lock=0;delete p.rootId}wave()}
if(n==4)return finish(true);ui()}

let layer=null
function relief(canvas){
 let old=ctx;ctx=canvas.getContext('2d')
 const h=ctx;h.scale(canvas.width/400,canvas.width/400)
 let seed=(g.i+82)*993+g.c
 function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 let stone=[
 ['#34261b','#885133','#c38753','#f3c778','#184332'],
 ['#6c3220','#b96239','#e4aa63','#ffe3aa','#79391f'],
 ['#19393f','#467477','#8bb7b5','#ffe9b8','#003d59'],
 ['#24324c','#637d9d','#acccdf','#efffff','#293150'],
 ['#4c465a','#aa9390','#dfcec1','#fff6c2','#435471'],
 ['#412e31','#8b6555','#c59774','#ffdc8d','#392834'],
 ['#161528','#413d58','#696783','#aba8bc','#181326']][g.c]
 let [deep,edge,base,shine,fog]=stone
 let vign=h.createRadialGradient(188,220,72,194,249,324)
 vign.addColorStop(0,'#00000000');vign.addColorStop(.63,fog+'30');vign.addColorStop(1,'#010815d9');rect(0,0,400,500,vign)
 function slab(a,b,c,d,fill){h.beginPath();h.moveTo(a.x,a.y);h.lineTo(b.x,b.y);h.lineTo(c.x,c.y);h.lineTo(d.x,d.y);h.closePath();h.fillStyle=fill;h.fill()}
 function contour(p,d,w){let v=pos(p,d),a=pos(p,d-6),b=pos(p,d+6),theta=Math.atan2(b.y-a.y,b.x-a.x);return {x:v.x-Math.sin(theta)*w,y:v.y+Math.cos(theta)*w*.87}}
 h.lineCap=h.lineJoin='round'
 if(g.i>=20){shoreBase(rand);groundFinish(rand)}
 if([20,22,23,24,28,29,33,40,43,53,65].includes(g.i))saltPiers()
 if(g.i===69){deep='#231718';edge='#76362a';base='#645353';shine='#ff9062'}
 if(g.i===65){deep='#221136';edge='#754d87';base='#ac8ec6';shine='#ead5ff'}
 if(g.i===22){deep='#554039';edge='#946743';base='#e1c6a0';shine='#fff0c1'}
 const wood=[0,1,3,5,20,23,24,26,40,41,42,46].includes(g.i)
 for(let p of g.paths){
  for(let [w,y,col] of [[37,7,'#04070961'],[32,5,deep],[31,2,edge],[30,0,shine],[28,0,deep],[23,0,edge]]){
   h.beginPath();for(let v of p.points)h.lineTo(v.x,v.y+y);h.strokeStyle=col;h.lineWidth=w;h.stroke()}
  let n=Math.ceil(p.len/(wood?5:8)),gap=p.len/n
  for(let j=0;j<n;j++){
   let d=j*gap,z=d+gap-.34,mid=wood?0:j%2?4:-4,edges=wood?[-13-rand(),13+rand()]:[-11,mid,11]
   for(let k=1;k<edges.length;k++){
    let left=edges[k-1]+.2,right=edges[k]-.2,a=contour(p,d,left),b=contour(p,d,right),c=contour(p,z,right),e=contour(p,z,left)
    slab(a,b,c,e,wood?['#985534','#bb8052','#95613b','#a86d40'][j%4]:base)
    slab(a,b,c,e,rand()<.48?'#341a1231':'#fff4d319')
    line(a,b,shine+'cd',.75);line(c,e,deep+'c5',.7)
    for(let n=0;n<6;n++){let f=rand(),r=rand(),l=contour(p,d+r*gap,left+(right-left)*f);rect(l.x,l.y,wood?2.4:.9,.6,rand()>.5?'#fffbd747':'#2e152b42')}
   }
   for(let sign of [-1,1]){let m=contour(p,d,sign*13);if(j%3==0)circle(m.x,m.y,1,shine)
     if(j%6==0&&wood){circle(m.x,m.y,2.4,'#261717');circle(m.x,m.y-2,2,base);circle(m.x,m.y-2,.85,deep)}}
  }
 }
 for(let p of g.pads){
  let x=p.x,y=p.y;h.save();h.translate(x+5,y+8);h.scale(1,.55);circle(0,0,25,'#000a128c');h.restore()
  for(let j=0;j<12;j++){let a=j*Math.PI/6,b=a+.51,pt=(a,z)=>({x:x+20*Math.cos(a),y:y+z+14*Math.sin(a)})
   if(Math.sin(a)>=0)slab(pt(a,0),pt(b,0),pt(b,9),pt(a,9),j<2?deep:j<4?edge:base)
  }
  h.save();h.translate(x,y);h.scale(1,.7);circle(0,0,21,deep);circle(0,0,20,base);circle(0,0,20,shine,1);h.restore()
 }
 // Paired ward stones at the entrances
 for(let p of g.paths){for(let sign of [-1,1]){
  let v=contour(p,12,sign*22),{x,y}=v
  if(g.pads.some(r=>dist(r,v)<25)||x<9||x>391||y<28||g.paths.some(a=>a!==p&&a.points.some(r=>dist(v,r)<20)))continue
  rect(x-6,y-2,14,7,deep);rect(x-5,y-20,10,20,edge);rect(x-5,y-20,4,20,base)
  rect(x-7,y-21,14,4,deep);rect(x-7,y-22,14,2,shine);seal(x,y-25,4,colors[g.c+1]||'#dcbdff')
 }}
 crossingFinish();ctx=old;return canvas
}
function atmosphere(){
 const t=sceneTime(),c=g.c,wind=t*(c==3?24:7)
 for(let j=0;j<24;j++){
 let y=(j*173+wind)%520-10,x=(420+j*89+Math.sin(j*.5+t)*10+(c==1?wind*2:0))%420-10
 if(c===0||c===4)line({x,y},{x:x+3,y:y+Math.cos(t+j)*4},c?'#ffffffaf':'#e2ed7b92',1.25)
 else if(c===2)line({x,y},{x:x+4,y:y-8},'#ccf6ff58',.7)
 else circle(x,y,.9+Math.sin(t+j)*.5,['','#ffd38d99','','#fff','#fff','#ffec99b0','#cb97ff9c'][c])
 }
}
function unitFace(m,x,y){
 let k=m.k,t=m.tank?2:m.fast?0:1,col=colors[k],r=m.tank?15:m.fast?10:12,icon=portrait(k,t)
 if(g.foe===7&&!m.s){icon=[atlas[7],502,314,178];col='#d9d8e4'}
 y+=Math.sin(g.t*5+m.id)*1.6
 aura(x,y,r+8,col);circle(x,y,r+1.6,'#081822')
 if(!cameo(icon,x,y,r))seal(x,y,7,col)
 circle(x,y,r,m.flash>g.t?'#ffffff':col,1.5)
 seal(x,y+r,3.8,m.s?'#79f6fc':'#ff967f')
}
function duelName(m){return !m.s&&g.foe===7?'Namenloser Ritter':names[m.k][m.tank?2:m.fast?0:1]}
function duelEffect(m){if(!g.D||!m.tank||m.used||m.d<g.paths[m.lane].len*.44)return
 m.used=true
 if(!m.s&&g.foe===7){let p=g.pads.filter(p=>p.u&&!p.s).sort((a,b)=>dist(a,m)-dist(b,m))[0];if(p)p.lock=g.t+1.4;return}
 if(m.k===1||m.k===3){for(let a of g.mon)if(a.hp>0&&a.s==m.s&&dist(a,m)<74)a.hp=Math.min(a.max,a.hp+a.max*.14)}
 else if(m.k==4||m.k==5)m.speed*=1.32
 else if(!(g.c===1&&!m.s&&qOn()))m.ward=g.t+1.25}

const realms=split("Ixaluna|Qir’Zahara|Azurmeer|Veyrkholt|Himmelsinseln|Valdoria|Castrum Nocturnus"),mages=split("Smaragdener|Topasener|Azurener|Amethystener|Silberner|Goldener|Grauer"),el=split("Kristall|Natur|Sand|Wasser|Blitz|Wind|Licht"),colors=split("#83f5ff|#93ee71|#ffad54|#69afff|#d097ff|#d9edff|#ffe781"),bosses=split("Verdorbener Baumhüter|Schatten-Sphinx|Verdorbener Tidenriese|Donnerkoloss|Himmelsleviathan|Schatten-Ich|Der namenlose Ritter")
const places=split("Hafen Veluna|Sumpfsteg|Dschungelruinen|Hängebrücke|Wasserfall-Schrein|Baumkronen-Dorf|Ixolun-Pyramide|Smaragdener Turm|Prüfung am Turmfuß|Kristallriss|Wüstenrand|Stadt Qamis|Karawanenbasar|Palmenoase|Ruinen|Roter Canyon|Salzsee|Topasener Sonnenturm|Sonnenplatz-Prüfung|Sphinx|Salzmarsch|Drei Meereshöhlen|Steinerner Leuchtturm|Möwenhafen|Flussfurt-Brücke|Walddorf|Kliffwald|Azurener Turm|Prüfungsterrasse|Großer Strudel|Dorf am Bergfuß|Gefrorener See|Wachturm|Wikingerstadt|Frostgard|Eishöhlen|Gletschergrat|Amethystener Turm|Prüfungsplateau|Eisgipfel|Gezeitenwacht|Hafenmeer|Windmühleninsel|Wasserfallinsel|Sternwarte|Insel der Windkugel|Zerbrochene Insel|Silberner Turm|Turmgarten|Arena|Fachwerkviertel|Taverne am Fluss|Luftschiffwerft|Große Flussbrücke|Adelsviertel|Paradeplatz|Palastgärten|Palast|Goldener Turm|Schatten-Ich|Passweg|Das Graue Tor|Toter Wald|Zerbrochener Wachturm|Verlassenes Dorf|Kristallteich|Burgtreppe|Burghof|Prüfung des Grauen|Namenloser Ritter")
const story=split("Unter dem Steg bewegt sich ein Schatten gegen die Strömung. Schütze das Dschungeltor, bis alle zwölf Fahrgäste sicher sind.|Im Schlamm leuchten Fußspuren. Jede endet an einer Wurzel.|Auf einer Stele zählst du sechs farbige Kerben. Zwischen ihnen klafft ein frischer Riss.|Am anderen Ufer hängt die Glocke der Wache. Sie läutet von allein.|Hinter dem Wasserfall hörst du den Herzschlag des Waldes stocken.|Die Kinder werfen dir einen grünen Zweig zu. Er zeigt nach Ixolun.|Im Stein erkennst du das Herz von Amedina, noch ungeteilt.|Der Baum trägt schwarze Früchte. In jeder sitzt ein winziger Ritter.|„Kannst du wachsen lassen, was dir fremd ist?“|Unter der Rinde bittet eine leise Stimme um Hilfe.|Der Zweig schlägt mitten im Sand Wurzeln.|In Qamis werfen selbst die Laternen Schatten.|Ein Händler schenkt dir ein Glas mit singendem Sand.|Nur im Spiegel der Oase siehst du die zweite Sonne.|Ein Mosaik zeigt sechs Hände an einem Tor.|Die Felsen antworten auf jeden Schritt mit zweien.|Die Salzkruste bricht. Darunter liegt blaues Glas.|Am Mittag erlischt die Sonnenscheibe.|„Welche Farbe hat die Sonne im Schatten?“|Die Sphinx wechselt das Zeichen auf ihrer Stirn.|Die Flut bringt eine versiegelte Flasche zurück.|Nur aus der dritten Höhle weht warmer Wind.|Die Linse wirft einen schwarzen Strahl aufs Meer.|Die Möwen sitzen stumm auf den Masten.|Etwas zieht die Brücke flussaufwärts.|Ein Bootsbauer erkennt das Siegel auf der Flasche.|Der Brief aus Valdoria fordert die Sechs auf, der siebten Stimme zuzuhören.|Die Kristallkrone spiegelt drei Monde.|„Vertraust du dem, was du siehst?“|Drei Riesen steigen auf. Nur einer verdrängt Wasser.|Über den Dächern steht ein Blitz still.|Unter dem Eis marschiert ein Heer.|Die Wache hat fünf Schläge aus dem Berg gehört.|In der Halle riecht es nach verbranntem Schnee.|Frostgards Schmiede bergen ein Stück grauer Rüstung.|Die Höhlen leiten jeden Funken zum Gipfel.|Eine Spur im Schnee endet mitten in der Luft.|Die Spitze des Turms zieht das Gewitter an.|„Finde die Ruhe im Sturm.“|Sechs Wege winden sich zum Auge des Sturms.|Die Flut hebt eine Insel aus dem Nebel.|Ein Kapitän wirft dir eine silberne Leine zu.|Das Windrad dreht rückwärts. Die Insel sinkt.|Ein Wasserfall trägt Federn nach oben.|Am Himmel fehlt ein ganzer Sternenbogen.|Die Kugel flüstert deinen Namen rückwärts.|Zwischen den Trümmern schwebt eine goldene Uhr.|Die Segel des Spiralturms stehen still.|„Wann lässt du los?“|Ein Schatten streift die Ränge der Arena.|Alle Uhren schlagen dreizehn.|Eine Pilotin schiebt dir einen Schlüssel zu.|Im gläsernen Hangar wartet das letzte Luftschiff. Schütze die Werft für die Flucht über den Pass.|Die Brücke hebt sich vor dem ersten Flüchtling.|Unter den goldenen Dächern liegt das Archiv des Pakts.|Sechs Banner verdecken das Bild eines siebten Hüters.|Die Hecken wachsen in die Vergangenheit.|Der Pakt verrät, wer das Gleichgewicht bewahrte. Die Sechs sperrten den Grauen aus.|„Was würdest du an deiner Stelle tun?“|Dein Spiegelbild hebt zuerst den Stab.|Das Luftschiff setzt dich vor dem schmalen Pass ab.|Sechs Steine glühen im Bogen. Auf der Rückseite fehlt jede Farbe.|Kein Ast knackt unter deinen Schritten.|Die Wachliste enthält nur eine leere Zeile.|Auf jedem Tisch steht ein unberührter Teller.|Der Kristall zeigt die Lücke zwischen den Farben.|Dein Anhänger wird mit jeder Stufe schwerer.|Ein Ritter sinkt vor dem leeren Thron auf die Knie.|„Gibt es in deiner Welt Platz für die Leere?“|Der Ritter legt seinen Namen in deine Hände. Deine Handflächen bleiben leer.")
const coords=['20 80 37 69 44 52 50 34 71 80 81 40 27 21 87 30 78 49 86 65','49 87 24 68 35 58 26 23 48 28 62 35 81 42 61 48 58 58 78 73','57 91 81 70 41 39 42 23 48 15 57 9 73 15 81 27 75 40 19 87','64 91 36 66 30 47 23 28 54 28 86 30 71 15 48 6 46 17 26 11','28 86 50 71 23 61 57 50 86 39 54 37 54 20 72 22 71 31 35 11','14 55 27 59 34 79 48 52 80 68 82 48 66 36 74 23 63 10 76 9','50 94 49 81 32 70 37 55 55 47 51 35 43 29 49 23 61 17 49 10']
const routes=[[98, 16, 117, 44, 148, 61, 153, 72, 133, 84, 100, 101, 97, 114, 121, 130, 124, 146, 99, 170, 80, 202, 47, 235], [103, 24, 72, 52, 62, 70, 82, 90, 125, 108, 135, 126, 116, 141, 56, 160, 50, 177, 83, 200, 118, 218, 119, 239], [124, 44, 110, 70, 85, 85, 86, 103, 134, 125, 139, 142, 113, 158, 103, 175, 136, 198, 139, 216, 97, 240], [100, 37, 100, 99, 99, 149, 101, 206, 103, 235], [135, 16, 168, 39, 173, 68, 159, 99, 132, 117, 80, 131, 65, 153, 64, 193, 58, 236], [150, 27, 106, 64, 99, 84, 140, 104, 128, 121, 72, 144, 66, 168, 106, 199, 92, 218, 62, 239], [116, 17, 102, 55, 84, 85, 113, 106, 100, 124, 68, 141, 66, 160, 99, 184, 104, 205, 100, 239], [57, 52, 29, 69, 22, 96, 40, 117, 96, 126, 142, 133, 138, 148, 107, 158, 56, 152, 33, 164, 40, 187, 97, 209, 106, 238], [98, 71, 52, 83, 30, 110, 30, 145, 50, 172, 98, 190], [138, 73, 91, 94, 82, 116, 120, 143, 122, 163, 89, 184, 83, 211, 69, 235], [76, 12, 67, 34, 85, 60, 145, 93, 161, 120, 149, 144, 101, 173, 93, 196, 111, 237], [99, 72, 65, 85, 37, 111, 37, 134, 69, 157, 105, 182, 109, 234], [125, 14, 136, 52, 118, 80, 85, 97, 78, 116, 108, 147, 133, 172, 107, 202, 90, 237], [81, 12, 92, 50, 87, 76, 48, 94, 32, 118, 40, 148, 93, 178, 107, 200, 113, 239], [119, 44, 144, 65, 164, 111, 155, 150, 113, 176, 106, 203, 107, 239], [117, 12, 98, 28, 43, 40, 26, 62, 57, 81, 107, 96, 96, 115, 45, 130, 22, 151, 44, 169, 118, 192, 147, 212, 99, 238], [65, 13, 83, 48, 130, 82, 171, 105, 166, 130, 124, 158, 106, 187, 112, 210, 147, 237], [74, 24, 76, 60, 57, 78, 23, 99, 14, 126, 25, 155, 80, 181, 94, 199, 94, 236], [14, 14, 46, 72, 35, 103, 16, 126, 18, 153, 62, 190, 69, 237], [52, 32, 54, 88, 78, 119, 133, 138, 126, 154, 94, 177, 68, 206, 53, 237], [55, 13, 68, 54, 55, 87, 58, 108, 95, 158, 129, 186, 132, 212, 87, 236], [16, 36, 33, 53, 38, 93, 55, 119, 53, 134, 69, 155, 108, 177, 122, 195, 122, 236], [186, 15, 163, 38, 153, 58, 101, 77, 84, 97, 100, 111, 131, 125, 130, 138, 96, 158, 88, 177, 125, 202, 132, 220, 104, 238], [98, 14, 99, 52, 151, 87, 150, 101, 145, 116, 150, 148, 92, 194, 104, 212, 120, 226, 119, 237], [66, 13, 56, 49, 67, 62, 91, 76, 117, 111, 121, 138, 110, 149, 66, 171, 63, 187, 65, 208, 49, 238], [132, 12, 120, 39, 72, 65, 67, 89, 114, 114, 151, 124, 153, 139, 131, 150, 77, 161, 57, 181, 60, 201, 85, 221, 82, 238], [92, 12, 83, 43, 80, 81, 76, 113, 76, 140, 100, 164, 132, 185, 142, 207, 124, 238], [49, 12, 77, 25, 69, 44, 78, 61, 119, 80, 153, 68, 162, 56, 160, 80, 125, 103, 57, 71, 51, 84, 76, 99, 107, 108, 146, 126, 182, 113, 161, 130, 109, 117, 74, 105, 39, 86, 40, 113, 63, 131, 109, 145, 142, 172, 135, 199, 111, 221, 107, 238], [90, 13, 88, 45, 72, 65, 31, 96, 28, 133, 64, 163, 86, 185, 89, 237], [91, 13, 128, 28, 131, 42, 110, 54, 58, 62, 25, 82, 13, 115, 23, 148, 53, 171, 115, 192, 136, 213, 139, 237], [134, 13, 120, 41, 114, 67, 85, 100, 93, 121, 125, 143, 125, 162, 99, 193, 117, 214, 108, 238], [81, 14, 92, 52, 89, 72, 138, 98, 157, 130, 145, 160, 102, 188, 122, 213, 121, 238], [82, 67, 41, 81, 25, 100, 42, 120, 90, 139, 94, 155, 36, 176, 24, 194, 55, 222, 62, 237], [104, 14, 96, 53, 112, 70, 144, 87, 145, 105, 111, 129, 64, 110, 62, 135, 42, 167, 57, 198, 104, 222, 113, 238], [101, 64, 68, 98, 103, 122, 137, 127, 171, 151, 156, 170, 112, 198, 105, 215, 137, 238], [151, 67, 132, 108, 111, 130, 70, 101, 55, 68, 78, 112, 109, 139, 125, 150, 86, 168, 58, 198, 54, 237], [87, 13, 65, 43, 89, 54, 149, 64, 143, 73, 61, 90, 54, 103, 123, 135, 133, 153, 79, 183, 94, 195, 137, 207, 119, 225, 99, 237], [76, 53, 46, 65, 44, 79, 82, 93, 154, 109, 126, 123, 56, 123, 82, 138, 139, 173, 142, 191, 103, 211, 106, 237], [50, 12, 65, 70, 42, 108, 43, 142, 71, 182, 75, 211, 63, 237], [88, 235, 96, 213, 119, 185, 125, 157, 106, 132], [152, 26, 100, 59, 59, 91, 73, 111, 107, 121, 70, 149, 73, 165, 96, 178, 83, 196], [99, 28, 96, 55, 62, 82, 51, 105, 64, 131, 92, 153, 98, 175, 99, 213], [148, 30, 111, 54, 102, 81, 55, 106, 45, 132, 66, 147, 111, 161, 112, 186, 87, 211, 78, 237], [71, 13, 51, 42, 74, 65, 121, 80, 133, 104, 119, 124, 69, 151, 69, 174, 96, 197, 80, 228], [82, 34, 67, 48, 73, 67, 48, 87, 45, 108, 94, 132, 99, 146, 67, 164, 79, 182, 106, 194, 139, 185, 158, 195], [157, 47, 141, 65, 159, 99, 157, 139, 132, 161, 102, 181, 98, 223], [76, 13, 146, 54, 143, 68, 125, 85, 126, 107, 67, 135, 46, 151, 74, 174, 111, 196, 113, 216, 92, 238], [102, 12, 96, 45, 54, 76, 42, 108, 42, 156, 41, 207], [83, 65, 61, 111, 59, 140, 80, 187], [99, 90, 61, 106, 49, 131, 60, 151, 100, 170, 90, 193], [67, 13, 90, 72, 128, 102, 146, 131, 137, 162, 93, 202, 76, 237], [22, 141, 56, 132, 111, 98, 145, 105, 158, 134, 148, 160, 102, 195, 98, 236], [89, 94, 127, 119, 130, 139, 83, 177, 79, 198, 96, 237], [18, 104, 117, 61, 163, 96, 160, 117, 129, 151, 136, 201, 133, 237], [90, 13, 90, 57, 118, 74, 122, 99, 102, 121, 112, 144, 100, 182, 121, 237], [96, 71, 96, 115, 46, 148, 95, 182, 96, 237], [79, 45, 72, 74, 78, 92, 32, 120, 38, 144, 89, 177, 98, 201, 98, 237], [101, 42, 97, 81, 65, 116, 77, 149, 127, 115, 153, 115, 167, 137, 162, 159, 147, 121, 115, 122, 75, 155, 74, 180, 97, 201, 100, 237], [62, 44, 62, 82, 49, 111, 49, 148, 62, 174, 62, 218], [102, 133, 96, 110, 119, 94, 142, 123, 129, 159, 84, 173, 56, 143, 60, 99, 99, 72, 146, 82, 172, 117, 165, 170, 124, 202, 62, 197, 29, 163, 23, 103, 47, 66, 94, 37], [97, 42, 90, 66, 114, 92, 85, 120, 87, 144, 130, 165, 114, 192, 90, 219, 99, 237], [101, 13, 96, 63, 99, 137, 70, 159, 98, 190, 92, 220, 109, 237], [96, 14, 104, 41, 48, 73, 65, 103, 62, 126, 122, 151, 125, 174, 91, 211, 86, 237], [125, 12, 115, 32, 113, 45, 43, 61, 37, 92, 25, 119, 39, 141, 72, 155, 80, 174, 114, 192, 106, 235], [116, 14, 55, 47, 70, 83, 109, 73, 128, 92, 104, 114, 85, 124, 53, 108, 15, 115, 19, 141, 92, 164, 116, 186, 101, 235], [99, 27, 56, 56, 27, 84, 40, 115, 32, 143, 64, 167, 113, 190, 124, 236], [121, 12, 87, 49, 43, 67, 91, 91, 125, 112, 75, 140, 43, 156, 110, 193, 71, 220, 66, 238], [98, 40, 67, 74, 75, 97, 47, 120, 53, 151, 90, 173, 72, 236], [44, 85, 68, 108, 59, 154, 48, 215], [99, 93, 93, 108, 69, 122, 82, 138, 135, 119, 164, 136, 144, 160, 79, 156, 68, 174, 120, 197, 117, 219, 99, 237]]
let save={open:0,stars:{},sound:true,fx:true},local=true,g=null,speed=1,ctx,ac,notice,chosen=0,mode=0
try{if(!localStorage.amedina3&&localStorage.amedina2){let {run,...prev}=JSON.parse(localStorage.amedina2);Object.assign(save,prev)}Object.assign(save,JSON.parse(localStorage.amedina3||'{}'))}catch{local=false}
function persist(){if(dev)return;try{localStorage.amedina3=JSON.stringify(save)}catch{local=false}}
function btn(t,a,c='',off=false){return '<button class="'+c+'" '+(off?'disabled':'onclick="'+a+'"')+'>'+t+'</button>'}
function popup(t,s,b){dlg.className='';dlg.innerHTML='<h2>'+t+'</h2><p>'+s+'</p>'+b;dlg.showModal()}
function say(t){$('#note').textContent=t;clearTimeout(notice);notice=setTimeout(()=>$('#note').textContent='',2100)}
function page(i,s){scene=null;dlg.className='';dlg.close();g=null;$('#back').style.backgroundImage='url('+art[i]+')';main.innerHTML=s;scrollTo(0,0)}
music.loop=true;music.volume=.28
function audio(){if(typeof waves!=='undefined'){if(g?.i===0&&!g.end&&save.fx&&!dlg.open){waves.volume=.38;waves.loop=true;waves.play().catch(()=>{})}else waves.pause()}if(typeof jungle!=='undefined'){let active=g&&!g.end&&!g.c&&g.i!==0?(g.phase||g.D?battle:jungle):music;for(let p of [music,jungle,battle]){p.loop=true;p.volume=p===battle?.24:.28;if(save.sound&&p===active){if(p.paused)p.play().catch(()=>{})}else if(!p.paused)p.pause()}}}
document.addEventListener('click',audio)
function ping(f){if(!save.fx)return;try{ac??=new AudioContext();let o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.value=.045;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.22);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+.23)}catch{}}
function label(i){return (1+Math.floor(i/10))+'-'+(i%10+1)+' · '+places[i]}
function home(){page(0,'<div class="hero" aria-label="Amedina – Die Sieben Türme" style="background-image:url('+art[0]+')"><div class="menu">'+btn(save.run?'Weiter spielen':save.ending?'Kampagnenabschluss':save.open?'Weiter · '+label(save.open):'Reise beginnen','resume()','gold')+btn('Storykampagne','world()')+btn('Kapitel '+buildNo+' testen','enterDev('+(buildNo-1)+')')+btn('Reisetagebuch','journal()')+'<div class="mini">'+btn('Einstellungen','settings()')+(dev?btn('Zurück','leaveDev()'):btn('Reisepass','journey()'))+btn(dev?'DEV ✓':'DEV','enterDev()','dev')+'</div><small>AMEDINA   ◆   0.18.4</small></div></div>')}
// Scenery uses elapsed foreground seconds. Simulation, UI and combat use their own clocks.
const ambientClocks=new WeakMap()
function motionMode(){
 return [0,1,2].includes(save.motion)?save.motion:(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?2:0)
}
function sceneTime(){return ambientClocks.get(g)||0}
function advanceScene(seconds){
 const rate=[1,.35,0][motionMode()]
 if(rate)ambientClocks.set(g,sceneTime()+seconds*rate)
}
function motionButton(paused){
 return btn('Umgebung · '+['Lebendig','Ruhig','Still'][motionMode()],
 'save.motion=(motionMode()+1)%3;persist();'+(paused?'pause()':'settings()'),'wide')
}
function settings(){popup('Einstellungen',dev?'DEV · Änderungen gelten nur bis zum Verlassen des Testmodus.':local?'Fortschritt und laufende Partie werden lokal in diesem Browser gesichert.':'Speichern ist hier gesperrt. Nutze einen normalen Browser.',motionButton(false)+btn('Musik '+(save.sound?'an':'aus'),'save.sound=!save.sound;persist();settings()')+btn('Schwierigkeit · '+(save.hard?'Meister':'Reise'),'save.hard=!save.hard;persist();settings()','wide')+'<p class="sub">Meister verstärkt Gegner ab der nächsten Partie. Bosse rufen zusätzliche Wächter und die KI setzt häufiger Zauber ein.</p>'+btn('Effekte '+(save.fx?'an':'aus'),'save.fx=!save.fx;persist();settings()')+btn('Zurück','dlg.close()','wide'))}
function world(){page(1,'<div class="grid"><div class="map" style="background-image:url('+art[1]+')">'+(save.open<60?'<div style="position:absolute;inset:10% 22% 55% 36%;background:radial-gradient(#121820 45%,transparent 73%);display:grid;place-items:center;font-size:30px">?</div>':'')+'</div><div class="pane"><div class="tag">'+Object.keys(save.stars).length+' / 70 Level</div><h1>Weltkarte</h1><p>Das Herz von Amedina ist zerbrochen. Folge dem Riss und vereine die sechs Farbkräfte.</p><div class="list">'+realms.map((n,i)=>btn((i+1)+'　'+(i===6&&save.open<60?'Versiegelt':n)+'　'+(i*10>save.open?'⚿':Object.keys(save.stars).filter(k=>Math.floor(k/10)==i).length+'/10'),'chapter('+i+')',Math.floor(save.open/10)==i?'gold':'',i*10>save.open)).join('')+'</div>'+btn('‹ Hauptmenü','home()','wide')+'</div></div>')}
function chapter(c){let a=coords[c].split(' '),m='',s='';for(let j=0;j<10;j++){let i=c*10+j,f='brief('+i+')',cl=i==save.open?'gold':'';m+=btn(j+1,f,'pin '+cl,i>save.open).replace('<button','<button style="left:'+a[2*j]+'%;top:'+a[2*j+1]+'%"');s+=btn((c===0&&save.leaves?.[i]?'◆ ':'')+label(i)+(forks[i]?' · '+regional[c]:'')+' '+('★'.repeat(save.stars[i]||0)),f,cl,i>save.open)}
page(c+2,'<div class="grid"><div class="map" style="background-image:url('+art[c+2]+')">'+m+'</div><div class="pane"><div class="tag">Kapitel '+(c+1)+'</div><h1>'+realms[c]+'</h1>'+(c===0?btn('Yaras Feldbuch · '+Object.keys(save.leaves||{}).length+'/10','ixGuide()','wide forestBtn'):c===1?btn('Nadirs Laternen · '+Object.keys(save.lights||{}).length+'/10','qBook()','wide'):chapter16(c))+'<div class="list">'+s+'</div>'+btn('‹ Weltkarte','world()','wide')+'</div></div>')}
const tips=split('Zerstöre zuerst die drei Wurzeln. Tippe auf sie, um das Feuer zu bündeln.|Die Glyphe wechselt. Halte Kristall und Natur bereit. Andere Kräfte wirken zu 25 %.|Nur der echte Riese trägt eine Krone. Die Strömung kehrt sich um.|Sechs Spiralen münden im Sturm. Fünf Durchbrüche lösen einen Blitzschlag aus.|Schieße beim Tiefflug. Federn blockieren abwechselnd Podeste.|Zerstöre die drei Uhrwerke vor dem Zeitsprung. Trenne die Zwillinge durch Verlangsamung.|In Phase zwei wirken 15 Sekunden lang nur Kristalle.')
function mission(i){let c=Math.floor(i/10);popup(label(i),story[i]+(i%10===0?intro(i):'')+'<br><br>'+(c===1?sandInfo[i-10][1]+'<div class="rule">☀ '+sandInfo[i-10][3]+'</div>':'')+(trials[i]?trials[i][1]+'<br><br>':'')+(i%10==9?bosses[c]+' · '+tips[c]+(c>=2?'<div class="rule">'+omens[c]+'</div>':''):i%10==8?mages[c]+' Zauberer fordert dich zum Duell.':'Beschwöre auf den + Podesten Elementare. Die Schatten laufen vom violetten Portal zum blauen Kristall.')+(i<10?'<div class="rule">◇ Bonusziel · '+feats[i]+'</div>':'')+(save.run?'<br><small>Ein Start ersetzt die laufende Partie.</small>':''),btn('Zurück',dev?'enterDev('+c+')':g?.end?'world()':'dlg.close()')+btn(i%10==8?'Fraktion wählen':'Verteidigen',i%10==8?'duel('+i+')':'start('+i+')','gold'))}
function duel(i=-1){chosen=0;mode=0;page(1,'<div class="grid"><div id="arenaPreview" class="map"></div><div class="pane"><div class="tag">10 Runden · 20 Leben</div><h1>Duell gegen KI</h1><p>Baue auf der linken Bahn. Rechts greifen deine Elementare an. Links kommen die des anderen Zauberers. Jede Entsendung erhöht dein Einkommen. In Runde 5 und 9 erhält das höchste Gebot den Grauen. Bei Gleichstand nach Runde 10 zählen Abschüsse, dann Mana.</p><p class="sub">Blitz › Wasser › Sand › Licht › Natur › Wind › Blitz<br>Konter ±30 % · Kristall bleibt neutral.</p><h3>Deine Fraktion</h3><div class="chips">'+el.map((e,k)=>btn(e+(!dev&&i>=0&&k>Math.floor(i/10)?' · nach Kapitel '+k:''),'chosen='+k+';mark(this)',k?'':'on',!dev&&i>=0&&k>Math.floor(i/10))).join('')+'</div><p>'+(i<0?'Arena und Gegner <select style="background:#173039" id="opp" onchange="arenaPreview(this.value-1)">'+mages.map((m,k)=>'<option value="'+(k+1)+'">'+courts[k]+' · '+m+'</option>').join('')+'</select>':mages[Math.floor(i/10)]+' Zauberer')+'</p>'+btn('Zurück',i<0?'home()':'chapter('+Math.floor(i/10)+')')+btn('Duell beginnen','start('+i+',true,chosen,'+(i<0?"Number($('#opp').value)":Math.floor(i/10)+1)+')','gold')+'</div></div>');arenaPreview(i<0?0:Math.floor(i/10))}
function arenaPreview(c){let a=$('#arenaPreview');a.style.backgroundImage='url('+art[17+10*c]+')';a.innerHTML='<div style="position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#05131cf5);padding:50px 18px 16px;text-align:center"><div class="tag">'+realms[c]+'</div><h2>'+courts[c]+'</h2>'+perks[c]+'</div>'}
function mark(b){for(let x of b.parentNode.children)x.classList.toggle('on',x===b)}
function path(points){let len=0;points.forEach((p,j)=>{if(j)len+=dist(p,points[j-1]);p.d=len});return {points,len}}
function pos(p,d){let j=1;while(j<p.points.length-1&&p.points[j].d<d)j++;let a=p.points[j-1],b=p.points[j],t=Math.min(1,Math.max(0,(d-a.d)/(b.d-a.d)));return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
const courts=split('Smaragdring|Sonnenhof|Gezeitenkrone|Sturmspalte|Wolkengarten|Pendelhalle|Hof der Leere')
const perks=split('Ranken bremsen die Vorhut|Sonnenfeuer trifft Gruppen|Flut wirft Gegner zurück|Blitz trifft die Spitze|Rückenwind beschleunigt Angriffe|Zeitstopp hält die Bahn an|Leere schwächt die Gegner')
function shape(raw,rev=true){
 let a=[];for(let j=0;j<raw.length;j+=2)a.push({x:raw[j]*2,y:raw[j+1]*2})
 if(rev)a.reverse()
 let ps=[a[0]]
 for(let j=1;j<a.length-1;j++){
 let b=a[j],l=a[j-1],r=a[j+1],v={x:(b.x*3+l.x)/4,y:(b.y*3+l.y)/4},z={x:(b.x*3+r.x)/4,y:(b.y*3+r.y)/4}
 for(let k=0;k<=6;k++){let t=k/6,h=1-t;ps.push({x:v.x*h*h+2*t*h*b.x+z.x*t*t,y:v.y*h*h+2*t*h*b.y+z.y*t*t})}}
 return path([...ps,a.at(-1)])
}
const forks={
11:'109 234 109 188|105 182;68 159 38 134 37 112 61 87/142 158 171 129 158 105 130 82;99 72|85 49 73 20',
13:'112 237 107 208|96 181;44 156 32 119 49 95/140 159 160 123 143 96;93 76|94 52 82 13',
16:'148 237 108 208|106 178;44 145 38 110 67 83/156 140 173 110 131 82/136 145 105 119 62 91;87 60|80 38 64 12',
17:'94 235|93 185;37 167 15 133 25 101 60 78/145 166 171 134 161 104 117 84;81 64|76 28',
21:'55 119 73 145 121 190/118 82 85 115 94 145 121 190/179 103 154 142 121 190|124 234',
23:'118 236 103 211|90 189;48 170 85 150 121 131/133 162 150 144 142 109;152 94|103 54 100 15',
24:'47 237 63 212|62 182;29 161 36 144 75 119/94 157 128 144 116 111;95 80|58 50 65 15',
26:'122 236 142 202 124 172|80 139;39 122 38 84 57 64/84 104 142 94 166 65;153 47|161 20',
31:'122 237 117 214|101 190;45 163 16 127 32 92 49 78/143 164 160 132 143 103 111 86;84 70|91 47 81 13',
32:'61 236 55 222 23 199 29 177|69 158;98 145 35 120 26 94 60 77/134 158 169 135 166 111 138 87;84 69|87 43',
34:'138 236 106 215 143 175|172 152;144 130 109 129 66 106/173 108 148 81 117 72;98 60|67 42 39 15',
35:'53 65 77 106 109 134/154 65 135 105 109 134|122 151 81 169 56 194 54 236',
41:'99 212|98 167;57 128 51 98 68 76/132 128 151 98 135 76;98 54|99 26',
44:'45 208 74 180|87 154;50 123 41 96 71 74/124 137 145 104 118 79/87 116 107 104 82 92;82 66|84 39',
45:'99 226|99 176;41 149 31 109 57 76/157 149 167 109 142 76;99 70|100 52',
47:'42 198 42 159|101 148;58 136 42 94 59 72/147 130 161 91 141 69;102 47|101 13',
54:'121 237 107 202 103 174 114 147|99 126;64 108 55 86 66 68/115 112 125 86 116 68;90 51|90 13',
55:'96 236|96 187;44 165 26 151 61 129/148 165 172 151 131 128/96 162 96 141;96 115|96 72',
56:'98 236 97 195|86 176;33 142 25 122 53 101/140 149 178 135 166 112;79 88|71 69 80 46',
57:'101 236 102 204 75 185|75 155;54 138 60 108 92 96/135 103 160 117 156 149 115 123;98 82|100 40',
61:'22 230 52 211 81 204/178 228 146 207 81 204|96 191 70 160 99 134|98 114;69 83 81 51/113 83 111 51;101 39|100 13',
62:'88 235 96 203|121 174;90 142 56 129 64 105 47 80/112 142 148 115 158 83;104 44|94 13',
63:'105 235 115 189|99 177;69 169 72 151 36 137/138 161 103 151 139 133;88 111|54 95;21 86 46 58/127 90 161 81 115 59;114 46|120 14',
64:'102 234 115 191|100 166;22 143 14 114 50 106/131 144 153 112 135 89;88 77|76 59 117 22',
67:'72 236 78 196|88 172;46 156 44 120 61 101/142 159 156 122 132 99;100 92|100 84;64 74 68 53/132 71 137 54;100 40|100 19'}
const regional=['','Sandsturm','Gezeiten','Glatteis','Windstoß','Uhrsprung','Grauer Schleier']
const weatherNote=['','Auf dem markierten Ast tragen Böen die Schatten 45 % schneller.','Bei Flut drückt das Wasser Gegner auf dem markierten Weg zurück.','Auf dem markierten Eis rutschen Schatten schneller und sind gegen Verlangsamung immun.','Der Wind beschleunigt abwechselnd die Gegner auf dem markierten Ast.','Die Uhr versetzt Gegner auf dem markierten Ast einmalig ein Stück vorwärts.','Auf diesem Ast halbiert der Schleier Elementarschaden. Kristall wirkt voll.']
const tints=['#78ebff','#ffba58','#eda8ff']
function parseRoad(txt){return txt.trim().split(/ +/).map(Number)}
function network(i){
let data=forks[i].split('|'),last=[],paths=[{coords:[],legs:[]}]
for(let j=0;j<data.length;j++){
 let sub=data[j].split(';'),multi=sub.length>1,opts=multi?sub[1].split('/').map(q=>sub[0]+' '+q+' '+sub[2]):data[j].split('/')
 let group=opts.map((a,k)=>{
  let seq=parseRoad(a)
  if(j&&!multi)seq=[...last,...seq]
  let e=seq.length===2?path([{x:2*seq[0],y:2*seq[1]}]):shape(seq,false)
  e.channel=opts.length>1?k:-1;e.part=j;return e})
 // Every route uses exactly the same sampled vertices along shared stretches.
 let next=[]
 for(let a of paths)for(let e of group){
 let pts=a.coords.slice(),legs=a.legs.slice(),base=pts.length?pts.at(-1).d:0
 if(pts.length)base+=dist(pts.at(-1),e.points[0])
 legs.push({from:base,to:base+e.len,ch:e.channel,part:j})
 for(let v of e.points)if(!pts.length||dist(v,pts.at(-1))>.0001)pts.push({x:v.x,y:v.y,d:base+v.d})
 next.push({coords:pts,legs})}
 paths=next;let p=group[0].points.at(-1);last=[p.x/2,p.y/2]
}
return paths.map(a=>({points:a.coords,len:a.coords.at(-1).d,legs:a.legs}))
}
function leg(m){let p=g.paths[m.lane];return p.legs?.find(a=>a.ch>=0&&m.d>=a.from&&m.d<a.to)}
function routeCount(){return Math.max(...g.paths.flatMap(p=>p.legs.map(l=>l.ch)))+1}
function routeForecast(){return (g.i+Math.max(1,g.w+(g.active?0:1))-1)%routeCount()}
function planned(n,w){let k=g.paths.length,shift=(w+g.i)%k;return (shift+n+Math.floor(n/5))%k}
function crossingPanel(){
let w=g.active?g.w:g.w+1,h=routeForecast(),nums=Array(g.paths.length).fill(0)
for(let j=g.active?g.spawn:0;j<(g.active?g.amount:5+2*w+Math.floor(g.c/2));j++)nums[planned(j,w)]++
let routes=nums.map((n,j)=>'<span>'+g.paths[j].legs.filter(l=>l.ch>=0).map(l=>'<b style="color:'+tints[l.ch]+'">'+String.fromCharCode(65+l.ch)+'</b>').join('›')+' × '+n+'</span>').join('　')
return '<div class="logbook"><small>'+(g.active?'Noch am Start':'Wellenplan')+'</small><div>'+routes+'</div><strong style="color:'+tints[h]+'">'+regional[g.c]+' · '+String.fromCharCode(65+h)+'</strong><small>'+weatherNote[g.c]+'</small></div>'+(!g.active?'<div class="row">'+Array.from({length:routeCount()},(_,k)=>btn('Falle '+String.fromCharCode(65+k),'g.trap='+k+';ui()',g.trap===k?'on':'')).join('')+'</div><small>Eine kostenlose Falle pro Welle. Sie bremst den gewählten Ast um 35 %.</small>':'')
}
function branchVelocity(m,v){
let l=leg(m);if(!l)return v
if(g.trap===l.ch)v*=.65
if(l.ch!==g.hot)return v
if(g.c===1||g.c===4)v*=1.45
if(g.c===3)v=Math.max(v,g.trap===l.ch?.65:1)*1.25
if(m.d>l.from+(l.to-l.from)*.46&&m.shifted!==l.part){
 if(g.c===2)m.d=Math.max(l.from,m.d-56)
 if(g.c===5)m.d=Math.min(l.to,m.d+52)
 m.shifted=l.part}
return v}
// Plan signs once per board, outside the lane and away from selectable pads.
function planSigns(){
 const signs=new Map()
 if(!forks[g.i])return signs
 const endpoints=g.paths.flatMap(p=>[p.points[0],p.points.at(-1)])
 for(const p of g.paths)for(const leg of p.legs){
  if(leg.ch<0)continue
  const mid=pos(p,(leg.from+leg.to)/2),key=R(mid.x)+','+R(mid.y)
  if(signs.has(key))continue
  let best=-Infinity,sign
  for(const frac of [.5,.4,.6,.3,.7,.2,.8]){
   let d=leg.from+(leg.to-leg.from)*frac,anchor=pos(p,d)
   const a=pos(p,d-3),b=pos(p,d+3),normal=Math.atan2(b.y-a.y,b.x-a.x)+Math.PI/2
   for(const side of [0,Math.PI])for(const offset of [0,.38,-.38])for(const r of [30,35,41]){
    const angle=normal+side+offset,v={x:anchor.x+Math.cos(angle)*r,y:anchor.y+Math.sin(angle)*r}
    const edge=Math.min(v.x,400-v.x,v.y,500-v.y)
    if(edge<14)continue
    const lane=dist(v,nearestPoint(v,g.paths)),pad=Math.min(...g.pads.map(q=>dist(q,v)))
    let score=-Math.abs(frac-.5)*34-Math.abs(offset)*6-Math.abs(r-32)*.65
    score-=Math.max(0,30-lane)*7+Math.max(0,40-pad)*7
    if(lane>=24&&pad>=34){
     const foot={x:v.x,y:v.y+25}
     score-=Math.max(0,21-dist(foot,nearestPoint(foot,g.paths)))*.72
    }
    for(const q of endpoints)score-=Math.max(0,41-dist(v,q))*5
    for(const q of signs.values())score-=Math.max(0,34-dist(v,q))*12
    if(g.arch)score-=Math.max(0,48-dist(v,g.arch))*2
    if(score>best){best=score;sign={...v,anchor}}
   }
  }
  signs.set(key,sign||{...mid,anchor:mid})
 }
 return signs
}
let laneSigns=new Map()
function waymark(sign,ch,hot){
 const {x,y,anchor}=sign,c=tints[ch],active=ch===hot
 line(anchor,sign,'#04101ed9',3.6);line(anchor,sign,c,1.35)
 circle(anchor.x,anchor.y,2.4,c)
 circle(x,y+1,12,'#07131bd9')
 circle(x,y,10.6,'#081623');circle(x,y,10.6,c,active?2:1.2)
 textAt(String.fromCharCode(65+ch),x,y,active?'#fff9dd':c,13)
}

function junctions(){let hot=g.active?g.hot:routeForecast(),h=ctx,s=new Set()
for(let p of g.paths)for(let a of p.legs){if(a.ch<0)continue;let q=pos(p,(a.from+a.to)/2),key=R(q.x)+','+R(q.y)
if(s.has(key))continue;s.add(key)
let c=tints[a.ch];h.beginPath()
for(let d=a.from;d<=a.to;d+=3){let v=pos(p,d);h.lineTo(v.x,v.y)}
h.strokeStyle=c+(a.ch===hot?'c9':'84');h.lineWidth=a.ch===hot?5:3;h.stroke()
if(a.ch===hot)aura(q.x,q.y,26,c)
waymark(laneSigns.get(key),a.ch,hot)
if(g.trap===a.ch){let q=pos(p,a.from+(a.to-a.from)*.27);seal(q.x,q.y,6,'#80ffb3')}}
}

// Coordinates in the 280 × 350 layout, ordered from the entrance toward the goal.
const qSites=[
[[75,300],[186,287],[123,222],[219,187],[145,147],[43,115],[119,82],[192,42]],
[[104,304],[174,304],[76,252],[204,252],[88,167],[192,167],[84,79],[196,79]],
[[77,294],[176,307],[129,226],[242,217],[145,141],[35,122],[128,79],[226,68]],
[[86,302],[194,302],[64,259],[216,259],[65,148],[214,155],[84,44],[196,44]],
[[74,300],[172,281],[130,213],[231,196],[135,133],[37,112],[111,67],[228,76]],
[[82,299],[177,304],[113,196],[30,135],[208,146],[88,133],[166,63],[49,47]],
[[87,305],[198,305],[107,227],[179,227],[69,144],[214,144],[103,87],[183,87]],
[[90,300],[190,300],[37,237],[243,237],[93,173],[187,173],[53,93],[227,93]],
[[44,76],[115,88],[30,141],[109,149],[53,200],[116,218],[26,267],[107,283]],
[[95,283],[238,287],[141,202],[88,200],[228,210],[112,138],[168,143],[85,95]]
]
function qLayout(i){
 let left=qSites[i-10].filter((_,k)=>!({10:[7],12:[3,5],15:[5],19:[6]}[i]||[]).includes(k)).map(([x,y])=>({x:x*10/7,y:y*10/7,s:0}))
 return i===18?left.concat(left.map(p=>({x:400-p.x,y:p.y,s:1}))):left
}

function terrain(i,D){if(i===21)return reefBoard();if(i===0)return harbor()
if(i===18){let a=ixRoutes[18][0];return {pads:qLayout(i),paths:[shape(a.map(x=>x/2),false),shape(a.map((x,k)=>k%2?x/2:200-x/2),false)]}}
if(ixRoutes[i]){
 let [raw,spots,b]=ixRoutes[i],pads=[]
 for(let j=0;j<spots.length;j+=2)pads.push({x:spots[j],y:spots[j+1],s:0})
 let paths=[shape(raw.map(x=>x/2),!D)]
 if(D){paths.push(shape((b||raw.map((v,k)=>k%2?v:400-v)).map(x=>x/2),false));pads.push(...pads.map(p=>({...p,x:400-p.x,s:1})))}
 return {paths,pads}}
let paths=[],pads=[],a=routes[i]
if(i===39){for(let j=0;j<6;j++){let angle=j*Math.PI/3+.25;paths.push(path(Array.from({length:81},(_,k)=>{let r=1-k/80;return {x:196+181*r*Math.cos(angle+k*.021),y:243+224*r*Math.sin(angle+k*.021)}})));pads.push({s:0,x:196+145*Math.cos(angle+.91),y:243+175*Math.sin(angle+.91)})}return graded(i,D,paths)}
if(D){let c=Math.floor(i/10)
a=[[91,68,55,77,32,96,23,126,31,155,56,180,90,194],a,[92,14,90,44,80,61,54,78,34,102,34,130,48,150,78,172,90,191,90,220],a,[76,63,59,101,55,136,68,178,78,194],a,[24,84,55,85,71,98,63,156,52,224]][c]
a=a.map((v,j)=>j%2?Math.min(v,220):v);paths.push(shape(a,false),shape(a.map((x,j)=>j%2?x:200-x),false))
}else if(forks[i])paths=network(i)
else if(i==27)paths=[[42,12,76,25,68,46,87,68,135,81,161,58],[49,67,54,88,84,104,111,109,153,131,185,114],[35,92,42,122,91,144,139,172,146,197,108,224,103,238]].map(x=>shape(x))
else if(i==35)paths=[54,155].map(x=>shape([x,65,x<100?79:130,108,109,135,122,153,76,172,54,205,55,237],false))
else paths=[shape(a)]
if(i>=10&&i<20)return {paths,pads:qLayout(i)};if(i>=20)return graded(i,D,paths)
const spots={8:[55,58,18,77,59,103,54,143,17,173,68,158,39,204,81,219],18:[21,71,48,131,32,191,82,87,65,41,79,157,31,227,92,204],28:[75,13,33,78,18,119,38,161,62,220,52,43,59,122,85,157],38:[43,72,19,128,42,181,31,26,93,76,81,147,32,221,97,208],48:[39,86,31,122,39,161,64,43,89,101,87,155,39,195,74,222],58:[31,82,27,128,31,177,28,44,86,78,87,164,29,216,87,212],68:[39,110,33,145,22,187,26,52,86,56,88,132,88,184,80,225],
0:[64,77,172,115,98,67,159,165,48,128,71,153,134,199,177,65],3:[56,44,143,69,55,105,148,132,55,166,139,180,51,220,160,222],
10:[131,66,74,137,149,169,70,214],11:[92,68,143,136,68,165,129,193],13:[68,71,128,72,15,128,64,185,141,196,180,126],15:[53,56,87,108,51,189],20:[91,94,58,151,157,169],21:[62,70,69,95,126,144,158,166,154,200],30:[62,88,145,87,66,138,159,221],35:[33,79,171,80,135,136,56,170,31,215],49:[64,95,80,148,140,162,165,126],50:[67,62,120,62,66,131,169,142,82,187,130,206],54:[67,24,115,43,43,84,147,82,57,125,133,118,78,161,142,173,76,218],55:[66,113,134,113,62,182,133,182,49,221,144,221],60:[65,46,126,56,76,101,114,135,82,168,122,213],62:[49,38,130,50,73,102,134,142,68,164,132,213],69:[53,105,136,93,48,142,133,141,37,173,157,167,73,208,151,212]}
let samples=paths.flatMap(p=>Array.from({length:250},(_,j)=>pos(p,p.len*j/249)))
let fixed=spots[i]||[],candidates=[]
function test(x,y,priority){
if(x<21||x>(D?178:379)||y<21||y>(D?440:479)||D&&Math.hypot(x-200,y-250)<46)return
let d=Infinity;for(let q of samples)d=Math.min(d,(x-q.x)**2+(y-q.y)**2)
if(d>=(D&&priority?28:38)**2&&d<99**2)candidates.push({x,y,priority,s:0})}
for(let j=0;j<fixed.length;j+=2)test(fixed[j]*2,fixed[j+1]*2,1)
for(let x=24;x<380;x+=9)for(let y=24;y<480;y+=9)test(x,y,0)
for(let j=0;j<8;j++){
let p=paths[j%paths.length],b=pos(p,p.len*(j+.5)/8),best=Infinity,q
for(let v of candidates){if(pads.some(r=>dist(r,v)<(D?51:58)))continue
let score=dist(v,b)-v.priority*95+((v.x>b.x)==!!(j%2)?0:16)
if(score<best){q=v;best=score}}
if(q)pads.push(q)}
if(D)pads.push(...pads.map(p=>({...p,x:400-p.x,s:1})))
return {paths,pads}}

const names=['Kristallling|Splitterwächter|Klangkristall','Rankenwichtel|Dornenhirsch|Baumhüter','Sandskarabäus|Dünenfuchs|Sonnensphinx','Tropfenkobold|Wellenross|Tidenriese','Funkenimp|Sturmfalke|Donnerkoloss','Wolkenwicht|Sturmschwinge|Himmelsleviathan','Lichtmotte|Strahlenlöwe|Sonnenwächter'].map(split)
function side(D){return {mana:D?100:170,hp:20,income:20,bid:0,queue:[],sent:0,kills:0}}
function start(i,D=false,f=0,foe=0){let c=i<0?foe-1:Math.floor(i/10);let state={portVersion:12,hard:!!save.hard,i,c,D,f,foe,w:0,max:D?10:4+i%3,t:0,clock:30,active:false,sel:-1,kind:f,type:0,team:[side(D),side(D)],mon:[],shot:[],cd:0,nova:0,charge:0,id:0,focus:0,phase:0,grey:-1,ai:1,...terrain(i<0?10*c+8:i,D)};if(!D&&c>=2)state.max=(i%10===9?6:5)+Math.floor((c-2)/2);state.qVersion=15;state.score=0;state.traps=0;state.brokenSeals=0;state.sunReady=0;state.ixVersion=13;if(c===1&&!D){state.max=i===19?6:5;if(forks[i])state.trap=0}if(i>=0&&i<=9&&!D)state.max=i===0?5:sets[i].length;if(i===39)state.team[0].mana=240;mount(state)}
function mount(state){inputProbe=null;let i=state.i<0?10*state.c+8:state.i;page(i+9,'<div class="grid battle"><canvas tabindex="0" aria-label="Spielfeld. Mit Pfeiltasten einen Bauplatz auswählen." width="1200" height="1500"></canvas><div class="pane battlePane"><div class="tag">'+(dev?'DEV · ':'')+(state.hard?'Meister · ':'')+(state.D?'Duell · '+mages[state.foe-1]+' Zauberer':realms[state.c])+'</div><h2>'+(state.D?(state.i<0?'':(state.c+1)+'-9 · ')+courts[state.c]:label(i))+'</h2><div class="stats" id="stats"></div><button type="button" class="gold" id="sealBreak" hidden onclick="unseal()" title="Sonst heilt sich der Boss und betäubt dein stärkstes Elementar."></button><div id="panel" tabindex="0" aria-label="Spielaktionen"></div><div class="row tools">'+btn('Ⅱ Pause','pause()')+btn(speed+'×','speed=speed==1?2:speed==2?4:1;this.textContent=speed+String.fromCharCode(215)').replace('<button','<button id="pace"')+btn('Weg','g.guide=!g.guide;this.setAttribute(\'aria-pressed\',String(g.guide));this.classList.toggle(\'on\',g.guide)')+btn('Hilfe','help()')+(dev?btn('DEV','cheats()','dev'):'')+'</div></div></div>'.replace('speed+"×"',"speed+'×'"))
g=state;layer=null;
if(g.c===1&&g.qVersion===14){
 let fresh=qLayout(i)
 for(let p of g.pads.slice().sort((a,b)=>Number(!!b.u)-Number(!!a.u))){
 let best=fresh.filter(q=>q.s===p.s).sort((a,b)=>dist(p,a)-dist(p,b))[0]
 if(best){Object.assign(p,best);fresh.splice(fresh.indexOf(best),1)}else{if(p.u)g.team[p.s].mana+=p.u.paid||0;p.retired=true}}
 g.pads=g.pads.filter(p=>!p.retired);g.sel=-1;g.qVersion=15}
if(g.c===1&&!g.qVersion){start(g.i,g.D,g.f,g.foe);return}if(forks[g.i]&&!g.paths[0].legs){start(g.i);return}if(g.i===0&&g.portVersion!==12){start(0);return}if(!g.c&&g.ixVersion!==13){start(g.i,g.D,g.f,g.foe);return}g.arch=(g.i===21||g.i===22)?null:archPoint();laneSigns=planSigns();if(g.c>1&&g.i!==21&&typeof document.createElement==='function'){let board=document.createElement('canvas');board.width=1200;board.height=1500;layer=relief(board)}ctx=$('canvas').getContext('2d');ctx.scale(3,3);if(g.guide){let b=$('.tools button[onclick^="g.guide"]');b?.classList?.add('on');b?.setAttribute?.('aria-pressed','true')}$('canvas').style.backgroundImage='url('+art[i+9]+')';bindBoard($('canvas'));ui();checkpoint()}
let pressPad=null
function boardPoint(e){
 const b=e.target.getBoundingClientRect()
 return {x:400*(e.clientX-b.left)/b.width,y:500*(e.clientY-b.top)/b.height}
}
function padAt(v){
 let best=null,d=31
 for(const p of g.pads)if(!p.s){const r=dist(v,p);if(r<d){best=p;d=r}}
 return best
}
function bindBoard(board){
 pressPad=null
 let pointer=null
 board.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  pointer=e.pointerId
  pressPad=padAt(boardPoint(e))
 }
 board.onpointermove=e=>{if(pointer===e.pointerId)pressPad=padAt(boardPoint(e))}
 board.onpointercancel=board.onpointerleave=board.onpointerup=board.onlostpointercapture=e=>{
  if(pointer===e.pointerId){pointer=null;pressPad=null}
 }
 board.onclick=e=>{pressPad=null;chooseBoard(boardPoint(e))}
 board.onkeydown=e=>{
  if(!g||g.end||dlg.open||e.altKey||e.ctrlKey||e.metaKey)return
  const delta={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key]
  if(!delta)return
  e.preventDefault();e.stopPropagation()
  const list=g.pads.filter(p=>!p.s).sort((a,b)=>a.y-b.y||a.x-b.x)
  if(!list.length)return
  const at=list.indexOf(g.pads[g.sel])
  const next=at<0?(delta>0?0:list.length-1):(at+delta+list.length)%list.length
  chooseBoard(list[next])
  
 }
}
function chooseBoard(v){
 const p=padAt(v)
 if(p)g.sel=g.pads.indexOf(p);else{let m=g.mon.find(m=>dist(m,v)<24);if(m&&forest())say((m.boss?bosses[0]:m.obj?'Schattenwurzel':m.elite?elite[g.i]:ixNames[m.kind]||'Rankenwicht')+' · '+Math.ceil(m.hp)+' LP');if(m&&g.c===1&&!g.D)say((m.boss?bosses[1]:qNames[m.q]||'Schatten')+' · '+Math.ceil(m.hp)+' LP');if(m&&(g.D||g.i===0))say((g.D?duelName(m):m.captain?'Gezeitenpanzer':m.tank?'Panzerkrabbe':m.fast?'Nachtflügel':'Strandwicht')+' · '+Math.ceil(m.hp)+' LP');g.focus=m&&!m.s?m.id:0;g.sel=-1}
 const slots=g.pads.filter(q=>!q.s).sort((a,b)=>a.y-b.y||a.x-b.x)
 $('canvas').setAttribute?.('aria-label',(p?'Bauplatz '+(slots.indexOf(p)+1)+' von '+slots.length:'Spielfeld')+'. Mit Pfeiltasten wechseln.')
 ui();let box=$('#panel');box.scrollTop=0
 if(p&&!p.u){let call=box.querySelector?.('button[onclick="act(0)"]');if(call&&call.offsetTop>0)box.scrollTop=Math.max(0,call.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom+4)}

}
function focusCorners(p,preview){
 const h=ctx
 h.save();h.translate(p.x,p.y+1);h.lineCap='round';h.lineJoin='round'
 for(let sx of [-1,1])for(let sy of [-1,1]){
  h.beginPath();h.moveTo(sx*17,sy*19);h.lineTo(sx*20,sy*19);h.lineTo(sx*25,sy*14);h.lineTo(sx*25,sy*10)
  h.strokeStyle='#09152b';h.lineWidth=5;h.stroke()
  h.strokeStyle=preview?'#8bffef':'#ffe084';h.lineWidth=2.6;h.stroke()
 }
 h.restore()
}

function checkpoint(){if(g&&!g.end){save.run=g;persist()}}
function resume(){if(save.run)mount(save.run);else if(save.ending)finale();else brief(save.open)}
function pause(){if(!g||g.end)return;checkpoint();popup('Pause',dev?'DEV · Diese Testpartie verändert deine Kampagne nicht.':'Dein Spielstand bleibt beim Verlassen erhalten.',(dev?btn('DEV','cheats()','dev'):'')+btn('Weiter','dlg.close()','gold')+motionButton(true)+btn('Neu starten','inputProbe?probeStart(g.i):retry()')+btn('Hauptmenü','home()'))}
function retry(){start(g.i,g.D,g.f,g.foe)}
function help(){popup('Spielregeln','Tippe auf + und beschwöre ein Elementar. Es feuert automatisch. Tippe auf einen Gegner, um ihn zu markieren. Ein erneuter Tipp auf ein besetztes Podest öffnet die Aufwertung.<br><br>♥ Leben · ◆ Mana · ✦ Ladung durch Abschüsse. Der Regen trifft alle Gegner, die Nova verbraucht 100 Ladung.<br><br>'+(g.D?'Links verteidigst du. Kleine Elementare sind schnell und bringen +3 Einkommen. Große bringen +5 und kosten bei einem Durchbruch zwei Leben. Auf halbem Weg heilen Natur und Wasser ihre Gruppe, Blitz und Wind beschleunigen, die übrigen Kräfte bilden einen Schild. Der Graue entsendet nur seinen Ritter. Pro Runde kannst du fünf Gegner schicken. Die Arenakraft wirkt auf beiden Seiten nach fünf Sekunden. In der Auktion zahlt nur der Gewinner. Der Graue lähmt die gegnerische Verteidigung kurzzeitig.':'Jeder besetzte Platz erhöht Baukosten um 18 % und Stufenkosten um 9 %. Auf Stufe 4 und 7 wählst du eine Form. Ein Boss am Ziel beendet den Kampf.'),btn('Weiter','dlg.close()'))}
function count(s){return g.pads.filter(p=>p.s===s&&p.u).length}
function cost(p){let n=count(p.s),u=p.u;return g.D?(u?20+u.l*11:32):R((u?(22+u.l*12)*(1+n*.09):48*(1+n*.18))*(1+g.c*.035+g.i%10*.009))}
function buy(p,k,t,b=0){let a=g.team[p.s],v=cost(p);if(p.lock>g.t||v>a.mana||p.u?.l>=(g.D?3:9))return
a.mana-=v;if(!p.u)p.u={k,t,l:1,paid:v,wait:0,hits:0};else{let u=p.u;u.l++;u.paid+=v;if(u.l==4)u.a=b;if(u.l==7)u.b=b}if(!p.s)g.most=Math.max(g.most||0,count(0))}
function act(b){$('#panel').scrollTop=0;let p=g.pads[g.sel];if(b==-1){g.team[0].mana+=Math.floor(.7*p.u.paid);delete p.u}else buy(p,g.kind,g.type,b);ping(635);ui();checkpoint()}
function range(u){return [148,112,105,126][u.t]+u.l*4+(u.a===1?38:0)}
function power(u){return [19,8,17,10][u.t]*(1+(u.l-1)*.62)*(u.a===0?1.38:1)*(u.b===0?1.6:1)*(g.D?1:1+g.c*.08)}
function unitName(u){return names[u.k][u.t]+(u.l>=4?(u.a?' · Fernsicht':' · Kraft'):'')+(u.l>=7?(u.b?' · Echo':' · Zorn'):'')}
function stats(){let a=g.team[0];$('#stats').innerHTML='<span class="danger">♥ '+a.hp+'</span><span style="color:#8de6ff">◆ '+a.mana+'</span><span>'+(g.D?'Runde ':'Welle ')+Math.min(g.max,g.w+(!g.active?1:0))+'/'+g.max+'</span>'+(g.D?'<span>KI ♥ '+g.team[1].hp+'</span>':'')}
function auction(){return g.D&&!g.active&&[4,8].includes(g.w)}
function ui(){if(!g||g.end)return;stats();let a=g.team[0],p=g.pads[g.sel],u=p?.u,D=g.D,s='',v=p&&cost(p),ban=p?.lock>g.t
if(!p)s='<div class="info">'+(g.phase?bosses[g.c]+' · Phase '+g.phase+'<br>'+warning():D?'Links verteidigen · rechts angreifen<br>KI '+g.team[1].mana+' ◆':count(0)?'Tippe auf ein Elementar zum Aufwerten oder auf einen Gegner als Ziel.':'Tippe auf ein goldenes + am Weg. Beschwöre dann dein erstes Elementar.')+'</div>'
else if(ban)s='Podest versiegelt'
else if(!u){
if(!D)s+='<div class="chips">'+el.slice(0,dev?7:g.c+1).map((e,k)=>btn(e,'g.kind='+k+';ui()',g.kind===k?'on':'')).join('')+'</div>'
s+='<div class="chips">'+names[g.kind].map((e,k)=>btn('<canvas class="avatar" width="72" height="72" data-kind="'+g.kind+'" data-form="'+k+'"></canvas>'+e,'g.type='+k+';ui()',g.type===k?'on':'')).join('')+'</div><div class="info">'+['Weitschuss','Schnellfeuer','Flächenschaden',talents[g.kind]][g.type]+' · '+['jeder 4. Treffer doppelt','Wurzeln bremsen','Sandexplosion','starke Verlangsamung','Kettenblitz','Rückstoß','Zeitstopp'][g.kind]+'</div>'+btn('Beschwören · '+v+' ◆','act(0)','gold wide',a.mana<v)}
else{s='<b>'+unitName(u)+' · Stufe '+u.l+'</b><div class="info">'+R(power(u))+' Schaden · '+range(u)+' Reichweite</div><div class="row">'
if(!D&&[3,6].includes(u.l))s+='</div><small>'+(u.l==3?'Kraft +38 % Schaden · Fernsicht +38 Reichweite':'Zorn +60 % Schaden · Echo trifft ein zweites Ziel')+'</small><div class="row">'+btn((u.l==3?'Kraft':'Zorn')+' '+v,'act(0)','gold',v>a.mana)+btn((u.l==3?'Fernsicht':'Echo')+' '+v,'act(1)','',v>a.mana)
else if(u.l<(D?3:9))s+=btn('Stufe '+(u.l+1)+' · '+v+' ◆','act(0)','gold',v>a.mana)
s+=btn('Abreißen +'+Math.floor(u.paid*.7),'act(-1)')+'</div>'}
if(g.phase&&g.c>=2)s+=counterPanel();if(g.phase){let b=g.mon.find(m=>m.boss);if(b)s+='<div class="bossbar">'+bosses[g.c]+'<progress max="'+b.max+'" value="'+b.hp+'"></progress>'+Math.ceil(100*b.hp/b.max)+'%</div>'
if(b&&g.curse>g.t)s+='<small>Siegel aktiv · Ohne Gegenzauber heilt sich der Boss und betäubt dein stärkstes Elementar.</small>'}
updateSealButton()

if(D&&!p)s+='<small>Dein Trupp · '+names[g.f].join(' · ')+'<br>Gegenüber · '+(g.foe===7?'Namenloser Ritter':names[g.foe].join(' · '))+'</small>'
if(D)s+='<div class="rule">'+perks[g.c]+' · '+(g.active?(g.pulse?'aktiviert':Math.ceil(5-g.clock)+' s'):'nach 5 s')+'</div>'
if(D&&!g.active)s+='<small>Gesendet '+a.sent+'/5 · Einkommen +'+a.income+' ◆</small>'+'<div class="row">'+btn(names[g.f][0]+' · 15','send(0,true)','',a.mana<15||a.sent>=5)+btn(names[g.f][2]+' · 25','send(0,false)','',a.mana<25||a.sent>=5)+(auction()?btn('Gebot +10 · '+a.bid,'bid()','',a.mana<a.bid+10):'')+'</div>'
if(!g.active&&!g.D&&g.i%10===9&&g.w===g.max-1)s+='<div class="rule">Bosswelle · '+tips[g.c]+' Halte 20 Mana pro Phasenwechsel bereit.</div>'
if(g.i===16&&!p)s+='<div class="rule">Lales Laterne · '+String.fromCharCode(65+(g.active?g.lightLane:(g.w+2)%3))+'　'+(g.active?(g.lightMana*3)+' / 15 ◆':'Falle hier für +3 ◆ pro Treffer')+'</div>';if(forks[g.i])s+=p?btn('Zum Wellenplan','g.sel=-1;ui()','wide'):crossingPanel();if(g.c===1&&(!p||g.active||(!g.D&&g.w===2&&!g.deal)))s+=qPanel();if(!p||g.active)s+=regionPanel();if(forest())s=ixPanel()+(ixPending()&&!p?'':s)
if(g.i===0){s=harborPanel()+(g.w===2&&!g.favor&&!p?'':s);if(g.w===2&&!g.active&&!g.favor)s+='<div class="tamo">'+bust(10)+'<small><b>Tamo</b>　Mein Netz bremst sie am Kai. Oder soll ich dir Mana bringen?</small></div><div class="row">'+btn('Fangnetz','favor(true)')+btn('+65 Mana','favor(false)')+'</div>';if(g.favor==='net')s+='<small>Fangnetz am Steg aktiv</small>'}
if(g.D&&!g.c&&!g.active)s+='<small>Runden 3, 6 und 9 · Ein Champion führt jeden Trupp an. In Runde 5 und 9 bietet ihr um den Grauen.</small>'
if(g.active)s+='<div class="row">'+btn((g.f?el[g.f]+'regen':'Splitterregen')+(g.cd>0?' '+Math.ceil(g.cd)+' s':''),'spell(false)','',g.cd>0)+btn(el[g.f]+'nova '+g.charge+'%','spell(true)','',g.charge<100)+'</div>'
else s+=btn((D?'Bereit · '+Math.ceil(g.clock)+' s':'Welle '+(g.w+1)+' starten'),'wave()','gold wide',!D&&!count(0)||ixPending()||g.i===0&&g.w===2&&!g.favor)
if($("#panel").dataset.last!==s){$("#panel").innerHTML=s;$("#panel").dataset.last=s;for(let cv of document.querySelectorAll(".avatar")){let [img,x,y,w]=portrait(+cv.dataset.kind,+cv.dataset.form);if(img?.naturalWidth)cv.getContext("2d").drawImage(img,x-w/2,y-w/2,w,w,0,0,72,72)}}}
function bid(){g.team[0].bid+=10;ui()}
function send(s){let a=g.team[s],fast=arguments[1]??(g.w%2==1),v=fast?15:25;if(a.mana>=v&&a.sent<5){a.mana-=v;a.income+=fast?3:5;a.queue.push(fast);a.sent++;if(!s)ui()}}
function ai(){let a=g.team[1],pads=g.pads.filter(p=>p.s&&(!p.u||p.u.l<3));pads.sort((x,y)=>cost(x)-cost(y));if(auction()&&g.clock<9&&!a.bid)a.bid=Math.min(a.mana,10*(1+Math.floor(Math.random()*3)))
if(a.mana-a.bid>=(g.w%2?15:25)&&(count(1)>=Math.min(4,2+Math.floor(g.w/3))||!pads.length)&&a.sent<1+Math.floor(g.w/6))send(1)
else if(pads.length&&cost(pads[0])<=a.mana-a.bid)buy(pads[0],g.foe%7,count(1)%3)}
function wave(){if(g.active||g.end)return;$('#panel').scrollTop=0;if(ixPending()){say('Wähle deine Hilfe.');return}if(g.i===0&&g.w===2&&!g.favor){say('Wähle Tamos Hilfe.');return}if(g.D){for(let j=0;j<10;j++)ai()
if(auction()){let [a,b]=g.team;a.bid=Math.min(a.bid,a.mana);g.grey=a.bid===b.bid?-1:a.bid>b.bid?0:1;if(g.grey>=0)g.team[g.grey].mana-=g.team[g.grey].bid;say('Gebote '+a.bid+' / '+b.bid+' · '+['Gleichstand','Du gewinnst','KI gewinnt'][g.grey+1]);a.bid=b.bid=0}else g.grey=-1}
if(g.c===1){if(!g.D&&g.w===2&&!g.deal)qGift(2);g.sunReady=g.sunEnd=0;if(g.trap!=null)g.traps|=1<<g.trap}g.w++;siteStart();lanternWave();g.active=true;g.clock=0;if(forks[g.i])g.hot=routeForecast();g.pulse=false;g.cast=false;g.doubleCast=false;g.spawn=0;g.next=0;g.sel=-1;g.amount=g.D?6+g.w:5+2*g.w+Math.floor(g.c/2);if(g.i===0)g.amount=manifest[g.w-1].length;
if(forest()){g.amount=sets[g.i][g.w-1].length;g.skillReady=g.skillEnd=0}
ixDuel();if(g.D&&g.c>=2&&g.w===10-g.c)enemy(0,{tank:true,fast:false,champion:true,hp:110+g.c*22,speed:30});if(g.c===1&&g.D&&[3,6,9].includes(g.w))enemy(0,{tank:true,fast:false,ward:g.t+5.25,hp:62+g.w*22,speed:29,champion:true});if(!g.D&&g.i%10==9&&g.w==g.max)boss();ui();checkpoint()}
function enemy(s=0,opt={}){let n=g.spawn,fast=n%5==3,tank=n%6==5,hp=(g.D?22+g.w*11+g.w*g.w*.69:27+g.c*10+g.i%10*2+g.w*12+g.c*g.w*2.15)*(tank?1.75:fast?.78:1),lane=g.D?s:forks[g.i]?planned(n,g.w):n%g.paths.length
let m={id:++g.id,s,lane,d:0,hp,speed:(fast?55:tank?23:34)+(g.D?g.w*.8:g.c),fast,tank,k:g.D?(s?g.f:g.foe%7):1+((g.c+n)%6),...opt};if(g.D)m.speed*=g.paths[lane].len/465;else if(!m.boss&&!m.obj&&!m.fake&&!m.twin)m.speed*=Math.min(1.3,Math.max(.5,g.paths[lane].len/490));if(g.c>=2&&!g.D&&!m.boss&&!m.obj)m.hp*=1+.087*(g.c-1)+Math.max(0,g.c-2)*.063;if(g.hard&&(!g.D||!s))m.hp*=m.boss?1.18:1.24;m.max=m.hp;Object.assign(m,pos(g.paths[m.lane],m.d));g.mon.push(m);return m}
function boss(){if(g.i===9)return ixBoss();g.phase=1;g.leaks=0;g.event=7;g.defend=0;g.guard=0;g.thunder=5;g.slash=4;g.rewind=30;g.copyAt=0;g.mirror=0;let h=1430+g.c*398;enemy(0,{boss:true,hp:h,speed:g.paths[0].len/(g.c===6||g.c===1?60:48),k:0})
if([0,5].includes(g.c))for(let j=0;j<3;j++){enemy(0,{obj:true,d:g.paths[0].len*(.2+.29*j),speed:0,hp:95+g.c*18});if(!g.c){let p=g.pads.find(p=>!p.u&&!p.lock);if(p)p.lock=g.t+90}}
if(g.c==2)for(let j of [1,2])enemy(0,{fake:true,hp:90,d:j*42,speed:9})}
function warning(){return [g.mon.some(m=>m.obj)?'Wurzeln zuerst zerstören!':'Riss beschleunigt', 'Glyphe · '+el[Math.floor(g.clock/6)%2]+(g.active&&g.phase&&g.clock%9>5&&g.clock%9<=7&&!qOn()?'   |   Sandsturm in '+Math.ceil(7-g.clock%9)+' s':''),g.clock%10>8?'Strudel!':'Achte auf die Krone',g.leaks+' / 5 Ladungen',low()?'Tiefflug!':'Außer Reichweite',g.copyAt>g.t?'Kopie · '+el[g.copy.k]:g.mon.some(m=>m.obj)?'Rücksprung · '+Math.ceil((g.rewind||30)-g.clock)+' s':g.phase===3?'Zwillinge trennen':'Zeitsprung gebannt',g.silence>g.t?'Kristall · '+Math.ceil(g.silence-g.t)+' s':g.slash-g.clock<1.6?'Parade!':'Ritter im Anmarsch'][g.c]}
function low(){return g.guard>g.t||g.clock%7<(g.phase==3?3:4.7)}
function strike(m,d,k){lanternHit(m);if(m.hp<=0)return
if(forks[g.i]&&g.c===6&&k&&leg(m)?.ch===g.hot)d*=.5;if(g.c===1){if(m.shell>0){m.shell--;d*=.45}if(m.q==='m')d*=.25;if(m.q==='w'&&g.i===14&&qOn())d*=2;if(g.D&&qOn()&&!m.s)d*=1.35}if(m.ward>g.t)d*=.5
if(g.silence>g.t&&k)return
if(m.boss){if(!g.c&&g.mon.some(m=>m.obj)||g.c==4&&!low())return;if(g.c==1&&!qOn()&&k!=Math.floor(g.clock/6)%2)d*=.25;if(g.c==4&&g.phase==3)d*=2}
let beats=[0,5,6,2,3,4,1];if(k&&m.k&&!(g.phase&&g.c==6))d*=beats[k]==m.k?1.3:beats[m.k]==k?.7:1
if(m.kind==='v'&&mist(m))d*=.25;if(m.armor)d=Math.max(d*.4,d-m.armor);m.hp-=d;if(m.boss&&g.c>=2&&g.phase<3)m.hp=Math.max(m.hp,m.max*(g.phase===1?.655:.325));if(m.boss&&g.c===1&&g.jumpAt>g.t)m.hp=Math.max(m.hp,g.phase===2?m.max*.335:1);if(m.boss&&g.c===1&&g.phase<3)m.hp=Math.max(m.hp,m.max*(g.phase===1?.655:.325));m.flash=g.t+.09}
function spell(n){if(!g.active||(n?g.charge<100:g.cd>0))return;if(n){g.charge=0;g.novaUsed=true}else g.cd=g.i===7&&g.gift===2?9:17
for(let m of g.mon)if(!m.s){strike(m,(g.D?(n?195:68):(n?128:48))+g.c*8,g.f);m.slow=g.t+(n?3:1);g.shot.push({x:m.x-25,y:m.y-95,b:m.x,e:m.y,col:colors[g.f],life:.32})}ping(980);ui()}
function fire(p,dt){let u=p.u;if(!u||p.lock>g.t||g.D&&g.grey==1-p.s&&g.clock<4)return
u.wait-=dt*(p.bloom>g.t?1.22:1)*(g.D&&g.c==4&&g.clock>=5&&g.clock<10?1.55:1);if(u.wait>0)return
let targets=g.mon.filter(m=>m.s==p.s&&m.hp>0&&dist(m,p)<=range(u)&&!(m.boss&&(g.c==4&&!low()||!g.c&&g.mon.some(a=>a.obj))))
targets.sort((a,b)=>(b.id==g.focus)-(a.id==g.focus)||Number(!!b.obj)-Number(!!a.obj)||(g.paths[a.lane].len-a.d)-(g.paths[b.lane].len-b.d))
let m=targets[0];if(!m)return
u.wait=[.86,.34,.98,.79][u.t];u.hits++;p.kick=g.t+.16;if(u.t===3)assist(p,m,u.k)
let d=power(u),k=u.k;strike(m,d*(m.mark>g.t&&m.marker!==g.pads.indexOf(p)?1.35:1)*(!k&&u.hits%4==0?2:1),k)
if(k==1||k==3||k==6&&u.hits%3==0){m.slow=g.t+1.3;m.factor=k==1?.68:k==3?.45:0}
if(k==5&&!m.obj)m.d=Math.max(0,m.d-(m.boss?.8:5))
for(let a of g.mon)if(a!=m&&a.s==m.s&&(u.t==2||k==2)&&dist(a,m)<53)strike(a,d*.54,k)
if(targets[1]&&(k==4||u.b===1))strike(targets[1],d*.77,k)
g.shot.push({arc:true,x:p.x,y:p.y,b:m.x,e:m.y,col:colors[k],life:.17})}
function updateSealButton(){
 const control=$('#sealBreak')
 if(!control)return
 const seconds=Math.ceil(g.curse-g.t)
 const visible=!!(g.phase&&seconds>0&&g.mon.some(m=>m.boss&&m.hp>0))
 if(control.hidden===visible)control.hidden=!visible
 if(control.hidden)return
 if(control.disabled!==(g.team[0].mana<20))control.disabled=g.team[0].mana<20
 const label='Siegel brechen · 20 ◆ · '+seconds+' s'
 if(control.textContent!==label)control.textContent=label
}
function unseal(){let a=g.team[0];if(g.curse>g.t&&a.mana>=20){a.mana-=20;if(g.c===1)g.brokenSeals++;g.curse=0;g.charge=Math.min(100,g.charge+20);ping(900);ui()}}
function bossStep(dt){let b=g.mon.find(m=>m.boss&&m.hp>0);if(!b)return
let c=g.c,phase=b.hp/b.max<.33?3:b.hp/b.max<.66?2:1,units=g.pads.filter(p=>p.u).sort((a,b)=>power(b.u)-power(a.u))
if(c===1)qBossTick(b,phase);if(g.curse&&g.curse<=g.t){g.cursed=true;g.curse=0;b.hp=Math.min(b.max,b.hp+b.max*.055);if(units[0])units[0].lock=g.t+2;say('Siegel ausgelöst · Heilung und Betäubung')}
if(phase>g.phase){g.phase=phase;g.curse=g.t+(g.hard?4:6);speed=1;if($('#pace'))$('#pace').textContent='1×';if(g.hard)enemy(0,{tank:true,hp:110+g.c*13,d:b.d*.65,speed:30});say('Phase '+phase+' · '+warning());if(c==6&&phase==2)g.silence=g.t+15

if(c==5&&phase==3)enemy(0,{twin:true,d:b.d,hp:b.hp*.65,speed:b.speed*1.6})
if(c===0)for(let j=0;j<4;j++)enemy(0,{d:j*17,speed:45,hp:64})}
if(c==5){let t=g.mon.find(m=>m.twin);if(t&&dist(b,t)<45&&!(g.guard>g.t)){t.hp=Math.min(t.max,t.hp+dt*14);b.hp=Math.min(b.max,b.hp+dt*14)}
if(g.clock>=(g.rewind||30)&&g.mon.some(m=>m.obj)){g.rewind=g.clock+30;for(let m of g.mon)if(!m.obj)m.d*=.5;for(let p of units)p.u.l=Math.max(1,p.u.l-1);say('Zeitsprung!')}}
if(g.clock>=g.event){g.event+=6;if(c===6&&phase===3)enemy(0,{d:g.paths[0].len/2,hp:130});if(c===1)for(let j=0;j<3;j++)enemy(0,{q:'s',hp:58,d:j*16,speed:48,shell:1})
if(c==0){ixSpawn('s');if(phase>1){let p=units.find(p=>!p.rootId&&p.lock<=g.t);if(p&&!(g.skillEnd>g.t))p.lock=g.t+3}if(phase===3)ixSpawn('f')}
if(c==2&&!(g.guard>g.t)){let f=g.mon.find(m=>m.fake&&m.hp>0);if(f){let d=b.d;b.d=Math.min(f.d,g.paths[0].len*.78);f.d=d}for(let j of [1,2])if(g.mon.filter(m=>m.fake).length<2)enemy(0,{fake:true,hp:90,d:Math.max(30,b.d-95*j)})}
if((c==4||c==5)&&!(g.guard>g.t)){let p=units[Math.floor(g.clock/6)%units.length];if(c==5)p=units[0];if(p){if(c!==4||phase===3)p.lock=g.t+(c==5?3:2);if(c==5){g.copyFrom=g.pads.indexOf(p);g.copy={...p.u};g.copyAt=g.t+2}}
if(c==4)g.pads[Math.floor((g.event-6)/6)%g.pads.length].lock=g.t+5
}}}
function step(dt){g.t+=dt;g.shot=g.shot.filter(q=>(q.life-=dt)>0)
if(!g.active){if(g.D){g.clock-=dt;if((g.ai-=dt)<=0){ai();g.ai=3}if(g.clock<=0)wave()}return}
g.cd=Math.max(0,g.cd-dt);g.clock+=dt
if(g.D&&g.w==10&&g.spawn==0){for(let side of [0,1])enemy(side,{hp:640,speed:24,tank:true})}
if(g.clock>=g.next&&g.spawn<g.amount+(g.D?Math.max(...g.team.map(a=>a.sent)):0)){
g.next+=g.D?.82:g.c===1?[.91,.73,.75,.68,.84,.72,.68,.71,0,.79][g.i-10]*(g.hard?.86:1):forest()?[0,.81,.9,.61,.8,.69,.79,.72,0,.8][g.i]:g.c>=2?.94-.041*(g.c-2):.94
if(g.i===0)harborSpawn();else if(forest())ixSpawn();else if(!g.D&&g.c===1)qSpawn();else if(!g.D)siteSpawn(enemy())
else for(let s=0;s<2;s++){
let fast=g.team[1-s].queue[g.spawn-g.amount]
if(g.spawn<g.amount)enemy(s)
else if(fast!=null)enemy(s,fast?{fast:true,tank:false,speed:68,hp:32+g.w*12}:{tank:true,fast:false,speed:28,hp:91+g.w*21})}
g.spawn++}
if(g.D&&!g.pulse&&g.clock>=5){g.pulse=true;ping(518)
for(let side of [0,1]){let group=g.mon.filter(m=>m.s==side).sort((a,b)=>b.d-a.d)
group.forEach((m,j)=>{if(g.c===0&&j<3||g.c===5){m.slow=g.t+(g.c?1.6:4);m.factor=g.c?0:.35}
if(g.c===1||g.c===3&&j===0||g.c===6)strike(m,[0,24,0,125,0,0,m.hp*.28][g.c],0)
if(g.c===2)m.d=Math.max(0,m.d-78)
g.shot.push({x:200,y:250,b:m.x,e:m.y,col:colors[g.foe%7],life:.35})})}}

if(g.phase){bossStep(dt);escalation(dt)}if(g.D&&g.clock>=6&&!g.cast){g.cast=true;for(let m of g.mon)if(m.s)strike(m,46,g.foe%7)}
if(g.D&&g.hard&&g.clock>11&&!g.doubleCast){g.doubleCast=true;for(let m of g.mon)if(m.s)strike(m,42,g.foe%7)}
for(let m of g.mon){if(m.echo)echoAttack(m);duelEffect(m);let v=m.slow>g.t?m.boss?.8:m.factor??.5:1
if(g.phase){if(!g.c&&!m.boss)v*=1.24;if(!g.c&&g.phase===3&&m.boss)v*=1.45;if(g.c==2&&g.clock%10>8||g.c==3&&g.phase==3&&g.clock%6>5)v*=-1;if(m.countered>g.t)v=0
if(g.phase==3&&(g.c==3||g.c==6))v*=1.5}
if(forks[g.i])v=branchVelocity(m,v);if(m.pin>g.t)v=0;if(g.c===1&&!g.D)v*=qMove(m,dt);if(forest())v*=ixMove(m,dt);if(g.i===0&&g.favor==='net'&&m.y>350&&m.y<395)v*=.36
if(m.captain&&!m.split&&m.hp>0&&m.hp<m.max*.5){m.split=true;for(let j of [0,1])enemy(0,{fast:true,tank:false,hp:58,speed:52,d:Math.max(0,m.d-30*j)});say('Der Panzer bricht · Zwei Nachtflügel!')}
m.d=Math.max(0,m.d+dt*m.speed*v);let route=g.paths[m.lane];Object.assign(m,pos(route,m.d))
if(m.d>=route.len){m.leak=true;m.hp=0;if(!g.god||m.s)g.team[m.s].hp-=m.boss||m.twin||m.captain?20:m.tank?2:1
if(g.c==3&&g.phase&&!(g.guard>g.t)&&++g.leaks>=5){g.leaks=0;let p=g.pads.filter(p=>p.u).sort((a,b)=>b.u.l-a.u.l)[0];if(p)p.lock=g.t+4}}}
for(let p of g.pads)fire(p,dt)
for(let m of [...g.mon])if(m.hp<=0&&!m.leak){let a=g.team[m.s];a.kills++;if(!g.D)a.mana+=m.tank?10:6;if(!m.s)g.charge=Math.min(100,g.charge+6)
if(g.c===1&&!g.D)qDeath(m);if(m.kind==='a'&&!m.armor)g.broken=(g.broken||0)+1
if(m.kind==='b'&&g.i===6&&g.skillEnd>g.t)g.prevented=(g.prevented||0)+1
if(m.kind==='b'&&!(g.i===6&&g.skillEnd>g.t))for(let j of [15,34])ixSpawn('l',Math.max(0,m.d-j))
if(m.fake)enemy(0,{hp:48,d:m.d,speed:44,medusa:true});if(m.boss)ping(920);if(m.obj&&!g.c){let p=g.pads[m.slot];if(p){p.lock=0;delete p.rootId}}}
g.mon=g.mon.filter(m=>m.hp>0)
let [a,b]=g.team
if(a.hp<=0||b.hp<=0)return finish(a.hp>b.hp)
if(g.spawn>=g.amount+(g.D?Math.max(...g.team.map(a=>a.sent)):0)&&(!g.mon.length||g.D&&g.clock>=45)){
g.active=false;g.clock=30;g.ai=1;g.mon=[]
if(g.w>=g.max)return finish(!g.D||a.hp>b.hp||a.hp==b.hp&&(a.kills>b.kills||a.kills==b.kills&&a.mana>=b.mana))
for(let t of g.team){t.mana+=g.D?t.income+Math.min(10,Math.floor(t.mana*.1))+Math.max(0,20-t.hp):55+g.w*7;t.sent=0;t.queue=[]}
g.cd=0;ping(780);ui();checkpoint()}}
function finish(win){if(typeof waves!=='undefined')waves.pause();if(typeof jungle!=='undefined'){battle.pause();jungle.pause()}if(g.end)return;g.end=true;delete save.run;let i=g.i,a=g.team[0],n=a.hp==20?3:a.hp>=10?2:1
if(win&&i>=0){if(tasks[i]&&earned16()){save.medals??={};save.medals[i]=true}if(g.c===1&&qWon()){save.lights??={};save.lights[i-10]=true}if(feat()){save.leaves??={};save.leaves[i]=true}save.stars[i]=Math.max(n,save.stars[i]||0);save.open=Math.max(save.open,Math.min(69,i+1))}
persist();ping(win?870:124);
if(win&&i>=0&&(i<19||i%10===9||replies16[i]))return conversation(i,true)
results(win)}
function results(win){let i=g.i,a=g.team[0],n=a.hp==20?3:a.hp>=10?2:1,txt=win?'★'.repeat(n||0)+' · '+a.hp+' Leben · '+a.kills+' besiegt':'Die Schatten haben deine Verteidigung durchbrochen.'
if(g.D)txt='Du '+a.hp+' ♥ / '+a.kills+' Abschüsse · KI '+g.team[1].hp+' ♥ / '+g.team[1].kills+' Abschüsse'
if(win&&tasks[i]&&earned16())txt+='<div class="rule">◆ '+badges[g.c]+' · '+goal16(i)+'</div>';if(win&&g.c===1&&i>=0&&qWon())txt+='<div class="rule">☀ Laterne entzündet · '+sandInfo[i-10][3]+'</div>';if(win&&feat())txt+='<div class="rule">◆ Smaragdblatt · '+feats[i]+'</div>';if(win&&i==69)return popup('Das Herz von Amedina','Der Ritter öffnet die Hand. Die sechs Siegel leuchten. Wer soll künftig die Wache tragen?',btn('Die Kräfte vereinen','ending(1)')+btn('Den Hüter befreien','ending(2)'))
if(win&&i>=0&&i%10==9)txt+='<br>'+el[g.c+1]+' freigeschaltet. '+realms[g.c+1]+' wartet.'
popup(win?'Sieg':'Niederlage',txt,(inputProbe?.board===g?btn('Testergebnis','probeSummary()','dev'):'')+(win&&i>=0?btn('Weiter','brief('+(i+1)+')','gold'):btn('Erneut','retry()','gold'))+btn(dev?'DEV':i<0?'Hauptmenü':'Weltkarte',dev?'enterDev('+g.c+')':i<0?'home()':'world()'))}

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
const atlas=[40,41,53,56,57,58,14,18,36,37].map((n,j)=>{if(typeof Image=='undefined')return null;let pic=new Image();pic.src=art[79+j];return pic})
const heads=[[[104,300,190],[359,252,238],[615,295,200]],[[89,720,135],[155,517,153],[118,202,210]],[[72,716,128],[76,541,173],[144,202,173]],[[547,761,135],[605,532,152],[571,118,162]],[[303,697,150],[357,498,178],[377,104,181]],[[542,681,132],[569,544,159],[578,220,206]],[[304,683,133],[333,534,165],[393,163,148]]]
function portrait(k,t){return artCell(k,t);return [atlas[[2,0,1,0,0,1,1][k]],...heads[k][t]]}
function cameo(img,x,y,r){
let [a,s,t,w]=img;if(!a?.naturalWidth)return false
ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();ctx.drawImage(a,s-w/2,t-w/2,w,w,x-r,y-r,2*r,2*r);ctx.restore();return true}
function aura(x,y,r,col){let f=ctx.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col+'cf');f.addColorStop(1,col+'00');circle(x,y,r,f)}
function seal(x,y,r,c){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);rect(-r,-r,r*2,r*2,'#071323');rect(-r+1,-r+1,2*r-2,2*r-2,c);rect(-r+3,-r+3,r-3,r-3,'#ffffffaa');rect(0,0,r-1,r-1,'#00000066');ctx.restore()}
function podiumOld(p,sel){
if(g.c===1)return sunDais(p,sel);if(g.c>=2)return stone15(p,sel);
if(!g.c&&(p.s||!p.u||!p.u.k)){
let h=ctx;h.save();h.translate(p.x,p.y+2);h.scale(1,.7);oval(5,9,24,17,'#0e111cb0')
for(let j=0;j<12;j++){let a=Math.PI*j/6,b=a+.51;let x=Math.cos(a)*20,y=Math.sin(a)*20,X=Math.cos(b)*20,Y=Math.sin(b)*20
poly([x,y,X,Y,X,Y+8,x,y+8],j<3?'#3a3431':'#766452','#332728')}
let rim=h.createLinearGradient(-10,-19,8,19);rim.addColorStop(0,'#ffeabd');rim.addColorStop(.51,'#a19276');rim.addColorStop(1,'#e4be82')
circle(0,0,20,rim);circle(0,0,16,'#374148');circle(0,0,13,p.u?'#1f697a':'#202f2d')
for(let j=0;j<8;j++){h.rotate(Math.PI/4);rect(-.5,15,1,6,'#392b26')}
if(p===sel)circle(0,0,23,'#fff0a0',2)
h.restore()
if(p.lock>g.t&&!p.u){textAt('×',p.x,p.y,'#ff8480',24);return}if(p.s){if(!p.u){seal(p.x,p.y+2,5,'#ffb273');return}ixCourt({x:p.x,y:p.y-9,id:p.y,fast:p.u.t===0,tank:p.u.t===2});circle(p.x+14,p.y+7,7,'#421e25');textAt(p.u.l,p.x+14,p.y+7,'#ffe7ce',11);return}if(!p.u){rect(p.x-5,p.y+1,10,2,'#ffecb9');rect(p.x-1,p.y-3,2,10,'#ffecb9');return}
if(!p.u.k){guardian(p);if(p.lock>g.t)textAt('×',p.x,p.y-4,'#ff9348',28);return}
}
let {x,y,u,s}=p,col=s?'#f68c74':u?colors[u.k]:'#ffe2a1',r=u?20:16
ctx.save();ctx.translate(x,y+3);ctx.scale(1,.74)
circle(0,5,r+4,'#0c090ca6');circle(0,2,r+3,'#36261e');let a=ctx.createLinearGradient(0,-r,0,r)
;['#ffe9ac','#8f683a','#584436','#b1905c'].forEach((q,j)=>a.addColorStop(j/3,q))
circle(0,0,r+2,a);circle(0,0,r-1,'#243437');circle(0,0,r-4,'#0d1b20');circle(0,0,r-4,'#92846a',1)
for(let j=0;j<8;j++){ctx.rotate(Math.PI/4);rect(-1,-r,2,4,col)}
ctx.restore()
if(p===sel){aura(x,y,38,'#fbd678');circle(x,y,25+1.5*Math.sin(g.t*4),'#fff4c2',2)}
if(u&&(g.i===0||g.c===1)&&!u.k){guardian(p);return}
if(!u){if(s)seal(x,y+3,4,col);else{rect(x-6,y+2,12,2,col);rect(x-1,y-3,2,12,col)}}
else{let z=y-7+Math.sin(g.t*3+x)*1.5; aura(x,z,27,col);if(!cameo(g.D&&s&&g.foe===7?[atlas[7],502,314,178]:portrait(u.k,u.t),x,z,16))sprite(x,z,u.t,col,3,x)
circle(x,z,17,'#12120e',3);circle(x,z,17,col,1.4)
if(u.l>=3)seal(x,z-17,4,col)
for(let j=0;j<3;j++){let a=g.t*1.6+j*2.094;circle(x+20*Math.cos(a),z+20*Math.sin(a),1.3,col)}
circle(x+14,y+8,8,'#0a1a21');circle(x+14,y+8,8,col,1);textAt(u.l,x+14,y+8,'white',12)}
if(p.lock>g.t)textAt('×',x,y,'#ff7755',36)}
function trail(p,j){let h=ctx,col=g.D?(j?'#ff9b7c':'#83f5ff'):'#ffdf9a'
h.beginPath();for(let v of p.points)h.lineTo(v.x,v.y)
if(g.i==39){h.strokeStyle='#240f49ae';h.lineWidth=16;h.stroke();h.strokeStyle='#be91ff92';h.lineWidth=8;h.stroke()}
if(!g.active||g.D||g.guide){h.strokeStyle=g.guide?'#0c1827ac':col+'52';h.lineWidth=g.guide?12:2;h.stroke();if(g.guide){h.strokeStyle=col;h.lineWidth=2;h.stroke()}}
for(let d=g.t*28%68;d<p.len-17;d+=68){if(d<16)continue
let v=pos(p,d),n=pos(p,d+4);h.save();h.translate(v.x,v.y);h.rotate(Math.atan2(n.y-v.y,n.x-v.x));h.globalAlpha=g.active?.46:.91;h.beginPath();h.moveTo(-3,-4);h.lineTo(1,0);h.lineTo(-3,4);h.lineWidth=4;h.strokeStyle='#22180999';h.stroke();h.lineWidth=2;h.strokeStyle=col;h.stroke();h.restore()}
let a=p.points[0],b=p.points.at(-1)
if(j&&forks[g.i]&&g.paths.slice(0,j).some(r=>dist(r.points[0],a)<1))return
aura(a.x,a.y,30,g.D?colors[j?g.f:g.foe%7]:'#d33aff');circle(a.x,a.y,12,g.D?'#152b36':'#210c2e')
for(let k=0;k<3;k++){let t=g.t*2+k*2.094;h.beginPath();h.arc(a.x,a.y,11,t,t+1.7);h.lineWidth=2.6;h.strokeStyle=g.D?colors[j?g.f:g.foe%7]:'#ee93ff';h.stroke()}
if(!j&&!g.D&&artUnits[0].naturalWidth){aura(b.x,b.y,32,'#92ffff');cutHero(7,3,b.x,b.y-7,46);return}if(!j||g.D||g.i===27){aura(b.x,b.y,29,col);circle(b.x,b.y,14,'#112435');circle(b.x,b.y,14,col,1.5);seal(b.x,b.y,8,g.D?col:'#77ecff')}}
function bossHeader(){
 const b=g.mon.find(m=>m.boss),left=g.i===39?174:0,w=400-left,tag=g.i===39&&g.curse>g.t?54:72
 const remaining=g.curse-g.t,seal=remaining>0&&b?(g.i===39?76:94):0
 const message=warning().replace('   |   Sandsturm in ',' · Sturm in ')
 const alert=/!|Sturm in|Kristall|Rücksprung|Kopie/.test(message)
 const accent=alert?'#ffcd81':'#a3eee3'
 ctx.save()
 rect(left,0,w,30,'#071323ef');rect(left,0,tag,26,alert?'#643225':'#15394a')
 rect(left+tag,4,1,18,accent)
 textAt((tag<72?'P ':'Phase ')+g.phase,left+tag/2,13,accent,14)
 ctx.font='bold 16px Georgia';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#fffae9';ctx.fillText(message,left+(w+tag-seal)/2,13,w-tag-seal-10)
 if(seal){
  const x=400-seal,urgent=remaining<=2
  rect(x,0,seal,26,urgent?'#802335':'#432357')
  rect(x,23,seal*Math.min(1,remaining/(g.hard?4:6)),2,'#ffdea4')
  textAt('Siegel '+Math.ceil(remaining)+' s',x+seal/2,12,'#fff6d4',seal===76?13:15)
 }
 rect(left,26,w,4,'#402639')
 if(b)rect(left,26,w*Math.max(0,Math.min(1,b.hp/b.max)),4,g.i===69?'#fff09a':'#ff8294')
 ctx.restore()
}
// One pass after the figures keeps neighbouring sprites from erasing health.
const lifeRows=[]
function queueLife(m,x,top,width,color){
 lifeRows.push({x,top,width,color,alpha:ctx.globalAlpha,ratio:Math.max(0,Math.min(1,m.hp/m.max))})
}
function paintLife(){
 const placed=[]
 ctx.save()
 for(const b of lifeRows){
  const limit=g.phase&&(g.i!==39||b.x>150)?32:2
  const bottom=g.D?460:493
  const top=Math.max(limit,Math.min(bottom,b.top))
  const fits=(x,y,w)=>{
   if(y<limit||y>bottom)return false
   for(const v of laneSigns.values())if(Math.abs(v.x-x)<w/2+12&&Math.abs(v.y-y-2.5)<14)return false
   for(const a of placed)if(Math.abs(a.y-y)<6&&Math.abs(a.x-x)<(a.w+w)/2+1)return false
   return true
  }
  let w=b.width,y=top,x=b.x,found=false
  for(const off of [0,-6,6,-12,12]){
   for(const size of [b.width,Math.min(15,b.width)]){
    if(fits(x,top+off,size)){w=size;y=top+off;found=true;break}
   }
   if(found)break
  }
  if(!found){
   w=Math.min(13,w)
   search:for(const off of [0,-6,6,-12,12,-18,-24,-30,-3,3,-9,9,-15,-21,-27,-33,15,18]){
    for(const dx of [0,-8,8,-12,12,-16,16]){
     const cx=b.x+dx
     if(cx>=8&&cx<=392&&fits(cx,top+off,w)){x=cx;y=top+off;break search}
    }
   }
  }
  x=Math.min(399-w/2,Math.max(1+w/2,x))
  placed.push({x,y,w})
  ctx.globalAlpha=b.alpha
  rect(x-w/2,y,w,5,'#090d18');rect(x-w/2+1,y+1,(w-2)*b.ratio,3,b.color)
 }
 ctx.restore()
 return placed
}
function draw(){lifeRows.length=0;let h=ctx;h.clearRect(0,0,400,500);rect(0,0,400,500,g.D?'#08102140':'#08121d20')
if(g.i===21)reefSurface();if(g.i===16)saltPiers();if(g.i===0)skyport();else if(!g.c)ixWeather();if(layer)h.drawImage(layer,0,0,400,500)
if(g.i>=0){if(g.i<20){earlyScenery();firstFinish()}else{if(g.i<30)coastalLights();else lateScenery();placeMotion()}}
h.save();h.globalAlpha=(g.active?.42:.72)*[1,.52,0][motionMode()]
if(h.globalAlpha)atmosphere()
h.restore()
h.lineCap='round';g.paths.forEach(trail);if(forks[g.i]&&(g.i!==21||g.guide||!g.active))junctions();if(g.c===1)qSky();weather15()
if(g.D){let x=200,y=g.c===0?239:250,col=colors[g.foe%7];aura(x,y,33,col)
h.save();h.translate(x,y);h.rotate(g.t*.5);for(let i=0;i<8;i++){h.rotate(.7854);seal(0,-22,2.4,col)}h.restore();circle(x,y,16,'#071c2a');circle(x,y,16,col,1.4);seal(x,y,9,col)}
arch();let sel=g.pads[g.sel];if(sel){let r=range(sel.u||{l:1,t:g.type});circle(sel.x,sel.y,r,'#7aeafa22');circle(sel.x,sel.y,r,'#c9ffffb8',1)}
let ordered=g.pads.slice().sort((a,b)=>a.y-b.y),index=0

for(let m of g.mon.slice().sort((a,b)=>a.y-b.y)){while(index<ordered.length&&ordered[index].y<=m.y)podium(ordered[index++],sel);let {x,y}=m,z=m.boss||m.fake?6:m.tank||m.obj?4:3
if(qStorm()&&y>240&&y<350&&!m.boss)continue
if((m.boss||m.fake||m.twin)&&g.c&&lords.naturalWidth){lord(m);continue}if(forest()){if(m.boss&&artUnits[2].naturalWidth){let w=64+g.phase*6;cutHero(8,8,x,y-18,w);if(g.mon.some(a=>a.obj))circle(x,y-16,36,'#db6ff3',2)}else ixCreature(m);continue}if(g.i===0){creature(m);if(m.id===g.focus)circle(x,y,21,'#ffe273',1.5);continue}
circle(x,y+6,z*3.5,'#0b0c1b88');if(m.id==g.focus)circle(x,y,z*4.5,'#fff291',2)
if(m.boss&&g.c==4&&!low())y-=20;if(m.medusa){for(let j of [-1,0,1])line({x:x+j*5,y},{x:x+Math.sin(g.t*8+j)*6+j*5,y:y+14},'#99efff',1.5);oval(x,y,11,8,'#93ecffe0');continue}
if(g.c>=2&&!g.D&&!m.boss&&!m.obj&&!m.twin&&!m.fake){if(artUnits[0].naturalWidth&&!m.echo)march16(m);else march15(m,x,y);continue}if(g.c===1&&!g.D){if((m.q==='f'||m.q==='w')&&artUnits[0].naturalWidth)march16(m);else qFigure(m,x,y);continue}if(g.D&&artUnits[0].naturalWidth){march16(m);continue}if(g.D){if(g.c===0&&!m.s)ixCourt(m);else if(!g.c&&!g.f){guardian({x,y:y+9,walking:true,u:{l:1,t:m.tank?2:m.fast?0:1}})}else unitFace(m,x,y);if(m.champion&&m.s)circle(x,y,18,'#ffda79',2);if(m.ward>g.t)circle(x,y,18,'#fff6b8',1.8)}else if(m.boss&&g.c===0&&atlas[5]?.naturalWidth){let pic=atlas[5],sx=Math.floor(g.t*4)%4*225;ctx.save();ctx.globalCompositeOperation="screen";ctx.drawImage(pic,sx,50,225,330,x-32,y-53,64,92);ctx.restore()}else if(!m.obj&&!m.boss&&!m.fake&&cameo([atlas[3],...(m.tank?[178,343,236]:m.fast?[375,502,169]:[297,727,145])],x,y,z*3.6)){circle(x,y,z*3.6,m.flash>g.t?'#ffffff':m.fast?'#ff8b67':'#b766e7',1.5)}else sprite(x,y,m.boss||m.fake?4:3,m.flash>g.t?'white':m.boss||m.fake?colors[(g.c+1)%7]:m.obj?'#ffe163':m.fast?'#ff6469':'#dc8bff',z,m.id)
if(m.obj&&g.c!==5)textAt(g.c?'◷':'♧',x,y)
if(m.boss)textAt('♛',x,y-37,'#ffd77c',21)
rect(x-3*z,y-4*z-3,6*z,4,'#291729');rect(x-3*z,y-4*z-3,6*z*m.hp/m.max,3,'#ff697d')}
while(index<ordered.length)podium(ordered[index++],sel);paintLife();newField();for(let q of g.shot){if(!g.c&&q.arc&&!g.D){harborBolt(q);continue}line(q,{x:q.b,y:q.e},q.col+'65',5);line(q,{x:q.b,y:q.e},'#fffde1',1);aura(q.b,q.e,18,q.col);circle(q.b,q.e,4+q.life*18,q.col,1)}
if(qStorm()){for(let i=0;i<35;i++)rect((i*73+g.t*120)%480-80,240+i*3,96,4,'#e3b57199')}
if(pressPad||sel)focusCorners(pressPad||sel,!!pressPad)
if(g.phase){bossHeader();updateSealButton()}
if(g.D){for(let j of [0,1]){let x=j?301:99;rect(x-77,467,154,29,'#071625ef');rect(x-77,467,154,2,j?'#f68c74':'#82edff');textAt((j?'KI':'DU')+'   ♥ '+g.team[j].hp+'   ◆ '+g.team[j].mana,x,482,'#fff2cf',14)}}}
let last=0,refresh=0,stored=0
function frame(t){const elapsed=Math.max(0,Math.min(.1,(t-last)/1000));let dt=elapsed*speed;last=t;if(g&&!dlg.open&&!g.end&&!document.hidden){advanceScene(elapsed);while(dt>0&&!g.end){step(Math.min(dt,.035));dt-=.035}draw();if(t-refresh>250){refresh=t;if(!document.querySelector('button:active'))ui()}if(t-stored>3000){stored=t;checkpoint()}}requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){music.pause();if(typeof jungle!=="undefined"){jungle.pause();battle.pause()}if(typeof waves!=='undefined')waves.pause();checkpoint();if(g&&!dlg.open)pause()}else audio()});window.onpagehide=checkpoint
dlg.oncancel=e=>{if(scene){e.preventDefault();exitScene();return}if(g?.end){e.preventDefault();world()}}
document.onkeydown=e=>{if(scene&&e.key==='ArrowRight'){e.preventDefault();speak(1);return}if(scene&&scene.n&&e.key==='ArrowLeft'){e.preventDefault();speak(-1);return}if(!g||dlg.open||g.end)return;if(e.key=='Escape')pause();if(e.code=='Space'&&e.target.tagName!='BUTTON'&&!g.active&&(g.D||count(0))){e.preventDefault();wave()}}
if(document.head){let css=document.createElement('style');css.textContent='.villager{background-image:url('+art[89]+')}.heroFace{background-image:url('+art[91]+')}';document.head.appendChild(css)}
Object.assign(forks,{
11:'100 236 100 203|100 188;85 163 50 141 37 121 44 97 82 71/116 163 151 141 163 121 156 97 118 71;100 54|100 31',
13:'99 236 99 211|99 193;86 175 40 146 16 127 17 100 36 78 87 49/113 175 158 146 183 127 182 100 162 78 113 49;101 34|105 15',
16:'102 236 102 221|102 204;84 194 43 178 50 136 10 111 15 84 54 62 41 39 61 30/102 162 102 99 102 48/119 194 170 178 149 137 192 110 190 84 152 62 166 39 147 30;102 24|102 12',
17:'100 237|100 215;84 187 26 138 24 113 40 96 83 77/116 187 174 138 176 113 160 96 117 77;100 62|100 51'})
Object.assign(routes,{
10:[105,13,105,38,132,55,131,70,113,80,67,95,58,115,78,127,123,139,133,156,125,176,87,193,85,211,99,235],
12:[107,20,107,33,125,53,117,72,72,88,61,107,81,124,122,142,135,166,122,183,91,201,88,234],
14:[83,25,130,43,133,59,114,70,63,82,48,98,63,116,122,128,135,147,122,170,84,188,79,207,90,236],
15:[100,15,96,34,55,44,40,61,56,75,119,78,129,94,115,107,51,118,29,133,32,151,97,167,105,186,88,210,91,236],
19:[101,62,101,72,111,80,150,87,161,99,151,113,127,120,59,122,35,132,31,148,44,162,72,169,116,174,134,188,132,204,107,230,105,238]})
ixRoutes[18]=[[117,68,124,105,89,181,137,265,90,367,110,437,110,470],[56,81,163,123,44,172,174,207,73,262,165,326,45,375,164,421]]
const sandScenes=[
[13,'Der grüne Zweig in deiner Tasche hat mich gebissen.','Er hat dich vor dem Brunnen zurückgezogen. Sieh mal hinein.','Kein Wasser. Nur Sterne, und das am helllichten Tag. Schnell, hilf mir, den Brunnen zu schließen!'],
[13,'In Qamis zünden wir mittags die Laternen an. Jede Familie zählt ihre Schatten.','Wie viele fehlen?','Siebzehn. Meine Tochter zählt seit einer Stunde neu. Sie hofft, sie hat sich vertan.'],
[13,'Hör mal. Diesen Sand habe ich aus siebzehn leeren Schuhpaaren geschüttelt.','Er singt ja. Wie der Wind am Hafen von Veluna.','Nimm das Glas. Wenn es verstummt, sind die Schatten ganz nah.'],
[14,'Zwei Sonnen im Wasser. Welche würdest du löschen?','Ich werfe einen Stein hinein. Die echte steht auch dann noch am Himmel.','Gut. Jetzt such den Schatten, der sich mit den Wellen bewegt. Er trägt meine zweite Stimme.'],
[-1,'Sechs Hände am Tor. Und hier, unter dem abgeplatzten Gold, der Abdruck eines Handschuhs.','Jemand hat den Namen darunter ausgemeißelt. In den Kerben steckt derselbe Sand wie in Nadirs Glas.'],
[13,'Bleib stehen. Zähl mit mir. Ein Schritt, zwei, drei …','Vier. Dabei bewegen wir uns gar nicht.','Meine Tochter hat immer so an die Tür geklopft. Die Schlucht gibt mir das Geräusch zurück.'],
[-1,'Drei Stege aus Salz. Auf dem mittleren liegt ein Stück blaues Glas.','Ich halte es ans Ohr. Erst die Brandung. Dann klopft jemand viermal von innen.'],
[2,'Du trägst die halbe Küste in deiner Tasche. Gib mir das Glas.','Erst will ich wissen, wessen Namen ihr entfernt habt.','Ich war es, der den Meißel hielt. Geh mit mir zum Sonnenplatz. Dort darf ich dich prüfen.'],
[2,'Welche Farbe hat die Sonne im Schatten?','Frag mich nach dem Kampf noch einmal. Wenn ich gewinne, beantwortest du dafür meine Frage.','Abgemacht. Meine Sonnensphinxe tragen beim Einzug einen Schild. Achte auf die fünfte Sekunde.'],
[14,'Sieh mir auf die Stirn. Wenn das Zeichen umspringt, spricht die andere Stimme.','Ich höre sie. Sie kennt die Namen aller siebzehn Verschwundenen.','Dann ruf sie zurück. Und wenn ich springe, folge dem goldenen Ring!']]
const sandAfter=[
[13,'Als der Deckel zufiel, hat drüben in Qamis eine Glocke geläutet.','Eine Warnung?','Die Mittagszählung. Komm. Heute fehlen uns jede Menge Leute.'],
[13,'Die Schatten kamen von beiden Seiten. Trotzdem hat eine Laterne weitergebrannt.','Die kleine blaue?','Die gehört meiner Tochter. Sie ist zum Basar gelaufen, um Hilfe zu holen.'],
[-1,'Die Stände sind leer. Das Glas zittert in meiner Hand.','Als ich den Korken löse, läuft der Sand gegen den Wind zur Oase.'],
[14,'Meine zweite Stimme ist entkommen. Sie ist bei den Ruinen.','Wie erkenne ich sie?','Sie antwortet dir, bevor du fragst. Und sie hat eine Schwäche für vergessene Namen.'],
[2,'Ja. Es waren sieben.','Ich hatte die Frage noch gar nicht gestellt. Wo bist du?','Beim Turm. Was du hier hörst, ist nur ein Echo.'],
[13,'Wieder vier Schläge. Diesmal von der anderen Seite der Schlucht.','Der Wind weht vom Salzsee her. Ich gehe voraus.','Und ich bringe die Laternen. Alle siebzehn.'],
[13,'Im Glas sehe ich meine Tochter. Sie malt etwas auf die Scheibe.','Einen Kreis mit Strahlen. Sie zeigt uns den Sonnenturm.','Dann soll sie mich auch sehen. Ich lasse das Licht an.'],
[2,'Die Scheibe dreht sich wieder. Der Fleck in ihrer Mitte bleibt.','Eine Sphinx. Sie hält etwas zwischen den Zähnen.','Gewinne die Prüfung. Dann können wir gemeinsam ihren Kiefer öffnen.'],
[2,'Nun? Welche Farbe?','Blau. Die Farbe einer Laterne, die weiterleuchtet, wenn die Sonne verschwindet.','Eine gute Antwort. Wir haben den Siebten allein am Tor zurückgelassen. Dahinter wartet die Sphinx.'],
[13,'Viermal hat es geklopft. Als ich geöffnet habe, stand meine Tochter vor mir. Die anderen sechzehn sind auch da.','Und im Maul der Sphinx lag dieser Brief. Die Tinte ist fast fort.','Hier unten kann man es noch lesen. „An die Wache am Azurmeer.“']]
const sandInfo=[
['Brunnenwacht','Skarabäen tragen Panzer. Die Wurzelwelle bricht sie und hält Gegner zwei Sekunden fest.','Wurzelwelle','Kein Durchbruch'],
['Laternengasse','Auf dem stürmischen Ast beschleunigen Schatten. Das Licht bremst beide Wege und trifft alle Gegner.','Laternenlicht','Beide Fallenpositionen nutzen'],
['Singender Sand','Träger heilen ihre Nachbarn. Läute die Marktglocke, um alle Träger zu treffen und die Heilung zu stoppen.','Marktglocke','Mindestens 16 Leben behalten'],
['Doppelsonne','Spiegelbilder nehmen nur 25 % Schaden. Ein Stein im Wasser löst sie auf.','Kieselwurf','Vier Spiegelbilder auflösen'],
['Das siebte Siegel','Dein Siegel verdoppelt für vier Sekunden den Schaden gegen die gepanzerten Wächter.','Siegel öffnen','Drei Wächter im offenen Siegel besiegen'],
['Vier Schläge','Jeder Echojäger hinterlässt beim Tod einen schnellen Nachhall. Schweigen verhindert das.','Schweigen','Sechs Echos verhindern'],
['Salzbruch','Drei Wege, eine Verteidigung. Ein Salzstoß wirft alle Gegner auf dem gewählten Fallenweg zurück.','Salzstoß','Alle drei Fallenpositionen nutzen'],
['Sonnenfinsternis','Heiler und Spiegelbilder ziehen gemeinsam ein. Sonnenlicht enttarnt die Bilder und unterbindet Heilung.','Sonnenlicht','Ohne Nova siegen'],
['Sonnenplatz','Sonnenbruch bricht feindliche Schilde und erhöht deinen Schaden um 35 %. In Runde 3, 6 und 9 marschiert eine geschützte Sonnensphinx voran. Nach fünf Sekunden trifft Sonnenfeuer beide Seiten.','Sonnenbruch','Mit mindestens 12 Leben gewinnen'],
['Schatten-Sphinx','Nur das angezeigte Element trifft voll. Der Spiegel passt alle Treffer vier Sekunden lang an die Glyphe an, hält die Sphinx fest und vertreibt den Sturm.','Spiegel','Beide Siegel rechtzeitig brechen']]
const qIndex=()=>g.c===1?(g.D?8:g.i-10):-1
function qScene(i,end){
let [guest,...words]=(end?sandAfter:sandScenes)[i-10]
let duo=words.map((a,j)=>[guest<0||j%2?0:guest,a])
if(end&&i===19)duo.push([9,chronicle[2]])
return {guest,duo}}
function qBook(){popup('Nadirs Laternen','<p>Erfülle beim Sieg das Ziel des Ortes, um eine Laterne zu entzünden.</p>'+sandInfo.map(([name,,,goal],j)=>'<div class="rule">'+(save.lights?.[j]?'☀ ':'◇ ')+label(j+10)+'<br>'+goal+'</div>').join(''),btn('Zurück','dlg.close()','wide'))}
function qWon(){let n=g.score||0,h=g.team[0].hp
return [h===20,g.traps===3,h>=16,n>=4,n>=3,n>=6,g.traps===7,!g.novaUsed,h>=12,g.brokenSeals>=2&&!g.cursed][qIndex()]}
function qOn(){return g.sunEnd>g.t}
function qStorm(){return g.phase&&g.c===1&&g.clock%9>7&&!qOn()}
function qPanel(){
let j=qIndex(),[title,info,name,goal]=sandInfo[j],cd=Math.ceil(g.sunReady-g.t)
if(!g.active)return (g.D?'':qPlan())+'<div class="rule">'+title+' · '+info+(g.i>=0?'<br>☀ '+goal:'')+'</div>'+(!g.D&&g.w===2&&!g.deal?'<small>Nadirs Vorrat · ohne Auswahl erhältst du die kürzere Abklingzeit</small><div class="row">'+btn('80 Mana','qGift(1)')+btn('Kürzere Abklingzeit','qGift(2)')+'</div>':'')
return '<div class="row">'+btn(name+(qOn()?' · aktiv':cd>0?' · '+cd+' s':''),'qCast()','gold',cd>0)+(g.phase?'<small>'+warning()+' · '+Math.ceil(6-g.clock%6)+' s</small>':'')+'</div>'}
function qGift(n){if(g.deal||g.active||g.w!==2||g.D)return;g.deal=n;if(n===1)g.team[0].mana+=80;ui();checkpoint()}
function qCast(){
if(!g.active||g.sunReady>g.t||g.end)return
let j=qIndex();g.sunReady=g.t+(g.deal===2?9:14);g.sunEnd=g.t+(j===0?2:4)
for(let m of g.mon)if(!m.s&&m.hp>0){
 if(j===0)m.shell=0
 if(j===1){m.slow=g.t+3;m.factor=.4;strike(m,38,0)}
 if(j===2&&m.q==='h')strike(m,125,0)
 if((j===3||j===7)&&m.q==='m'){m.hp=0;g.score++}
 if(j===6&&leg(m)?.ch===(g.trap??g.hot))m.d=Math.max(0,m.d-95)
 if(j===8)m.ward=0
 g.shot.push({x:200,y:40,b:m.x,e:m.y,col:'#ffcf69',life:.4})}
ping(673);ui()}
const qNames={s:'Skarabäus',h:'Krugträger',m:'Spiegelbild',e:'Echojäger',r:'Nachhall',w:'Grabwache',f:'Sandläufer'}
const qOrder=['fsfsf','ffssf','fhfsfh','fmfsmm','swfsw','efese','fswffh','mhfsmw','','shfewm']
function qSpawn(){
let j=qIndex(),q=qFoe(j,g.w,g.spawn,g.amount)

let big=q==='w',m=enemy(0,{q,tank:big,fast:q==='f',k:2,speed:big?23:q==='f'?49:q==='m'?43:33,shell:q==='s'?3:0})
m.hp=m.max=(40+j*2+g.w*15)*(g.hard?1.24:1)*(big?1.95:q==='m'?.64:q==='f'?.76:1)
if(q==='m'&&qOn()&&(j===3||j===7)){m.hp=0;g.score++}if(big&&g.spawn===g.amount-1&&g.w===g.max&&!g.phase){m.hp=m.max=m.hp*1.6;m.elite=true}}
function qMove(m,dt){
let j=qIndex()
if(j===0&&qOn()||m.boss&&(qOn()||g.jumpAt>g.t))return 0
if(m.q==='h'&&!(qOn()&&(j===2||j===7))&&m.hp>0)for(let a of g.mon)if(a!==m&&!a.boss&&a.hp>0&&dist(m,a)<65)a.hp=Math.min(a.max,a.hp+dt*6)
return 1}
function qDeath(m){
if(m.q==='w'&&qIndex()===4&&qOn())g.score++
if(m.q==='e'){if(qIndex()===5&&qOn())g.score++;else enemy(0,{q:'r',lane:m.lane,d:Math.max(0,m.d-26),hp:29,speed:53,tank:false,fast:true})}}
function qBossTick(b,phase){
if(phase>g.phase){g.landing=phase===2?.67:.12;g.jumpAt=g.t+2}
if(g.jumpAt&&g.t>=g.jumpAt){b.d=g.paths[0].len*g.landing;g.jumpAt=0;for(let j=0;j<5;j++)enemy(0,{q:'s',hp:50,speed:42,shell:1,d:14*j,tank:false})}}
function qSky(){
let h=ctx;if(qOn()){h.save();h.globalAlpha=.18;let r=120*(g.sunEnd-g.t);circle(200,245,r,'#ffd77b',12);h.restore()}
if(g.active&&g.phase&&g.clock%9>5&&g.clock%9<=7&&!qOn()){rect(0,240,400,110,'#ffb33020');rect(0,240,400,2,'#ffca6980');rect(0,348,400,2,'#ffca6980');}if(g.jumpAt>g.t){let v=pos(g.paths[0],g.landing*g.paths[0].len);circle(v.x,v.y,27+Math.sin(g.t*12)*3,'#ffb137',4);textAt('Sprung · '+Math.ceil(g.jumpAt-g.t),v.x,v.y-33,'#fff2a1',13)}
if(g.c===1&&g.active&&forks[g.i])for(let p of g.paths)for(let l of p.legs)if(l.ch===g.hot)for(let j=0;j<17;j++){let v=pos(p,l.from+(l.to-l.from)*((g.t*.24+j*.067)%1));rect(v.x-12+Math.sin(j)*9,v.y,16,1.8,'#ffdb85b0')}}
function qFigure(m,x,y){
let h=ctx,t=g.t*5+m.id,b=m.boss,k=m.q,sz=b?1.9:m.elite?1.45:k==='w'?1.2:k==='r'?.62:.87
h.save();h.translate(x,y);h.scale(sz,sz);oval(0,8,15,5,'#31173166');h.translate(0,Math.sin(t)*2)
let gold='#ffcf70',ink='#21122e',eye=m.flash>g.t?'#ffffff':'#78fbff'
let f=h.createLinearGradient(-8,-11,6,9);f.addColorStop(0,'#b06ad0');f.addColorStop(.4,'#53276d');f.addColorStop(1,'#190f31')
if(k==='m'){aura(0,0,23,eye);h.globalAlpha=.72}
if(b){
for(let s of [-1,1]){h.save();h.scale(s,1);poly([4,-2,19,-13,15,4,5,8],f,gold);oval(7,7,5,3,gold);poly([0,-16,10,-16,14,2,7,0,0,-8],gold,ink);for(let i=0;i<4;i++)line({x:8+i*.8,y:-12+3*i},{x:11+i*.7,y:-11+3*i},ink,1.5);h.restore()}
oval(0,-6,8,9,ink);seal(0,-14,3,colors[Math.floor(g.clock/6)%2]);poly([-3,-3,3,-3,0,0],gold)
}else if(k==='s'){
for(let s of [-1,1])for(let j=-1;j<2;j++){let yy=j*6+Math.sin(t*3+j)*2;line({x:s*6,y:0},{x:s*13,y:yy},ink,3);circle(s*13,yy,1.5,gold)}
oval(0,0,10,12,ink);oval(0,2,9,9,f);line({x:0,y:-4},{x:0,y:11},gold,1.4);if(m.shell)circle(0,0,12,gold,2)
}else{
poly([-13,10,-9,-8,0,-16,9,-8,13,10,0,6],f,ink);oval(0,-5,8,6,ink)
if(k==='w'){poly([-10,-8,-12,-17,0,-11,12,-17,10,-8],gold,ink);seal(0,5,6,gold)}
if(k==='h'){aura(10,1,16,'#7aff83');oval(10,1,6,8,'#50ce88');rect(6,-8,8,3,gold)}
if(k==='e')for(let j of [-1,1])circle(12*j,1,4,'#ff9775',2)
if(k==='m')seal(0,5,4,eye)}
for(let s of [-1,1])oval(3*s,-5,1.9,1.3,eye)
h.restore()
queueLife(m,x,y-21*sz-2,b?60:28*sz,'#ff786c')}
function qFoe(j,w,n,total){
 if(n===total-1&&w===g.max&&j!==9)return 'w'
 let a=qOrder[j]
 if(w>=4&&n%5===3&&j!==3&&j!==5)return j===0?'s':j===1?'f':j===4?'w':'h'
 return a[(n+w-1)%a.length]}
function qPlan(){
let w=g.w+1,total=5+w*2,units={}
for(let n=0;n<total;n++){let key=qFoe(qIndex(),w,n,total);units[key]=(units[key]||0)+1}
return '<small>'+Object.entries(units).map(([k,n])=>n+' × '+qNames[k]).join(' · ')+(w===g.max?g.i===19?' · Schatten-Sphinx':' · Elitewache':'')+'</small>'}

Object.assign(forks,{
21:'28 45 38 94 82 148/99 32 121 98 82 148/170 47 166 122 82 148|116 176 116 218',
27:'102 224 87 197|88 174;46 157 27 113 69 91/114 140 86 110 112 83/155 157 171 105 145 79;104 63|100 43',
35:'52 29 71 67 46 107 109 137/151 29 132 78 165 101 109 137|123 164 61 188 85 221',
49:'99 220 121 187|108 162;45 161 33 104 66 72/162 150 170 92 126 80;98 65|98 36'})
Object.assign(routes,{22:[41,52,84,66,136,68,155,102,126,133,66,138,46,168,97,195,102,222],37:[100,44,106,65,41,95,71,122,157,126,146,160,52,182,97,226],52:[98,43,142,78,130,114,49,133,35,162,100,185,96,226],69:[99,46,95,74,50,87,39,112,86,125,155,114,168,151,131,171,56,169,66,203,104,224]})
function graded(i,D,paths){
 let c=Math.floor(i/10),n=D?8:i===39?6:forks[i]?Math.min(10,7+paths.length):i%10===9?9:[7,8,7,8,7,8,8,9][i%10]
 if(D){
 let a=[[46,33,66,77,32,118,60,172,46,221],[63,34,41,88,68,133,38,172,63,224],[46,38,59,82,35,123,59,159,46,219],[54,34,32,83,60,128,34,175,54,220],[48,36,65,70,37,106,59,156,40,221]][c-2]
 paths=[shape(a,false),shape(a.map((x,j)=>j%2?x:200-x),false)]}
 else if(i!==39){
 let mx=Math.min(...paths.flatMap(p=>p.points.map(q=>q.y))),my=Math.max(...paths.flatMap(p=>p.points.map(q=>q.y)))
 let top=[21,27,35,37,49,52,69].includes(i)?mx:Math.max(mx,78)
 let bot=Math.min(450,my)
 paths=paths.map(p=>{
 let next=path(p.points.map(q=>({x:200+(q.x-200)*.91,y:top+(q.y-mx)*(bot-top)/(my-mx)})))
 if(p.legs){function remap(d){let j=p.points.findIndex(q=>q.d>=d-.001);return next.points[j<0?next.points.length-1:j].d}
 next.legs=p.legs.map(l=>({...l,from:remap(l.from),to:remap(l.to)}))}
 return next})
 }
 let sites=[],pool=[],steps=paths.slice(0,D?1:paths.length).flatMap(p=>Array.from({length:42},(_,k)=>({...pos(p,p.len*(k+.5)/42),count:0})))
 for(let x=D?34:42;x<=(D?166:360);x+=8)for(let y=D?68:98;y<=(D?430:439);y+=8){
 let p={x,y,s:0},q=nearestPoint(p,paths),d=dist(q,p)
 if(d<(D?40:46)||d>86||D&&dist(p,{x:200,y:250})<52)continue
 if(paths.some(a=>dist(a.points[0],p)<51||dist(a.points.at(-1),p)<51))continue
 if(forks[i]&&paths.some(a=>a.legs.some(l=>l.ch>=0&&dist(pos(a,(l.from+l.to)/2),p)<50)))continue
 pool.push({p,hits:steps.filter(v=>dist(v,p)<104),d})}
 for(let k=0;k<n;k++){
 let best=-1e9,pick
 for(let v of pool){let gap=sites.length?Math.min(...sites.map(a=>dist(a,v.p))):200
 if(gap<(D?64:72))continue
 let score=v.hits.reduce((s,h)=>s+1/(1+3*h.count),0)+Math.min(155,gap)*.044-Math.abs(v.d-57)*.075
 if(score>best){best=score;pick=v}}
 if(!pick)break
 sites.push(pick.p);for(let z of pick.hits)z.count++}
 if(D)sites.push(...sites.map(p=>({...p,x:400-p.x,s:1})))
 return {pads:sites,paths}}
const omens=['','','Die Krone verrät den Riesen. Zerschlage Trugbilder vor dem Platztausch.','Bei fünf Ladungen schlägt der Blitz ein. Aktiviere vorher die Erdung.','Der Bodenschatten kündigt den Tiefflug an. Windschutz löst alle Fesseln.','Uhrwerke verursachen alle 30 Sekunden einen Rücksprung. Trenne die Zwillinge.','Der Ritter verstummt bei einem Konter kurz. In Phase 2 wirkt zuerst nur Kristall.']
function counterPanel(){
 let c=g.c,ready=Math.max(0,Math.ceil((g.defend||0)-g.t))
 return '<div class="row">'+btn(['','','Flutanker','Erdung','Windschutz','Zeitspalt','Parade'][c]+(ready?' · '+ready+' s':''),'counterPlay()','gold',ready>0)+'</div><small>'+['','','Verhindert sechs Sekunden lang den Platztausch.','Entlädt den Sturm, löst den Bann und gibt 6 Mana je Ladung.','Löst Fesseln und erzwingt vier Sekunden Tiefflug.','Schiebt das Abbild zurück und trennt beide Hälften.','Wehrt den nächsten Angriff ab und verkürzt die Stille.'][c]+'</small>'}
function counterPlay(){
 if(!g.active||!g.phase||g.c<2||g.defend>g.t||g.end)return
 g.counterUsed=true;g.defend=g.t+16;g.guard=g.t+(g.c===2?6:4)
 if(g.c===3){g.team[0].mana+=g.leaks*6;g.leaks=0;g.thunder=g.clock+5}
 if(g.c===6&&g.silence>g.t)g.silence=Math.max(g.t,g.silence-7)
 if(g.c===5){let t=g.mon.find(m=>m.twin)||g.mon.find(m=>m.boss);if(t){let b=g.mon.find(m=>m.boss);if(t.twin&&b&&b.d<112)b.d=112;t.d=Math.max(0,(b?.d||t.d)-112);t.slow=g.t+4;t.factor=.08}}
 for(let p of g.pads)if(p.u){p.lock=0;g.shot.push({x:p.x,y:p.y-60,b:p.x,e:p.y,col:'#91ffeb',life:.4})}
 ping(740);ui()}
function escalation(dt){
 let c=g.c,b=g.mon.find(m=>m.boss),active=g.guard>g.t
 if(!b||c<2)return
 if(c===3&&!active&&g.clock>=(g.thunder||5)){
 g.thunder=g.clock+4.5;g.leaks+=g.phase===3?2:1
 if(g.leaks>=5){g.leaks=0;let p=g.pads.filter(p=>p.u).sort((a,b)=>power(b.u)-power(a.u))[0];if(p&&!active){p.lock=g.t+4;g.shot.push({x:200,y:0,b:p.x,e:p.y,col:'#dfb0ff',life:.5})}}}
 if(c===5&&g.copyAt&&g.t>=g.copyAt){g.copyAt=0;let u=g.copy
 enemy(0,{k:u.k,echo:true,hp:64+power(u)*3,d:b.d*.65,speed:u.t===1?52:32,tank:u.t===2,ward:g.t+(u.t===0?2:0)})}
 if(c===6&&g.clock>=(g.slash||4)){
 g.slash=g.clock+5;let p=g.pads.filter(p=>p.u).sort((a,z)=>dist(a,b)-dist(z,b))[0]
 if(active){g.guard=0;b.slow=g.t+3;b.countered=g.t+2.5;strike(b,140,0)}
 else if(p){p.lock=g.t+2.3;g.shot.push({x:b.x,y:b.y,b:p.x,e:p.y,col:'#fc354a',life:.32})}}
}
function weather15(){
 if(g.c<2||g.D)return
 let h=ctx,t=g.t
 if(!g.phase)return
 let b=g.mon.find(m=>m.boss)
 if(!b)return
 if(g.guard>g.t){circle(b.x,b.y,34+Math.sin(t*5)*4,'#80ffe9',1.8)}
 if(g.c===6&&g.slash-g.clock<1.6){let p=g.pads.filter(p=>p.u).sort((a,z)=>dist(a,b)-dist(z,b))[0];if(p){line(b,p,'#fd5456',2);circle(p.x,p.y,25,'#fe5454',2)}}
 if(g.c===3||g.c===5||g.c===2){
 h.save();h.translate(200,250);h.rotate(t*(g.c===2?-1:.7))
 for(let i=0;i<12;i++){h.rotate(Math.PI/6);rect(-1,43,2,i%3?5:12,g.c===2?'#b8ffff99':'#ffdea6b0')}
 h.restore()}}

const buildNo=7;
const artUnits=[93,94,95].map(i=>{if(typeof Image==='undefined')return {};let a=new Image();a.src=art[i];return a})
const companions=split('Prismeneule|Nektarflügel|Bernsteinstachel|Riffschlange|Gewitterwidder|Wolkenfuchs|Stundenschild')
const talents=split('Markiert das Ziel 3 s lang für 35 % mehr Schaden durch andere Verteidiger.|Beflügelt nahe Verbündete 2 s lang. Sie feuern 22 % schneller.|Durchdringt Rüstung und zersplittert einen Panzer.|Zieht jeden dritten Treffer samt nahen Gegnern zurück.|Donnerschlag betäubt bei jedem vierten Treffer eine Gruppe.|Vertreibt Schilde und befreit ein versiegeltes Podest alle fünf Treffer.|Verlangsamt die Zeit in einem Umkreis und lädt die Nova schneller.')
companions.forEach((v,k)=>names[k].push(v))
function artCell(k,t){
 let idx=k===7?0:k===8?2:t===3?2:k<4?0:1,n=idx===0?4:3,num=k>=7?t:idx===2?k:idx===1?(k-4)*3+t:k*4+t,img=artUnits[idx],w=(img.naturalWidth||1254)/n
 return [img,(num%n+.5)*w,(Math.floor(num/n)+.5)*w,w]}
function cutHero(k,t,x,y,w,flip=false){
 let [img,a,b,z]=artCell(k,t)
 if(!img.naturalWidth)return
 ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1)
 ctx.drawImage(img,a-z*.495,b-z*.495,z*.99,z*.99,-w/2,-w/2,w,w)
 ctx.restore()}
function ally(p,sel){
 let {x,y,u,s}=p,col=s?'#ffa77e':colors[u.k]
 if(g.i!==21)podiumOld({...p,u:null},null)
 if(p===sel){aura(x,y,38,'#ffecab');circle(x,y,25,'#fbedbd',1.4)}
 oval(x,y+1,14,6,'#05132bde')
 let w=(g.D?37:43)+Math.min(7,u.l*1.1)+(u.k===0&&u.t===0?8:0),kick=Math.max(0,(p.kick||0)-g.t)
 aura(x,y-13,24,col)
 if(g.foe===7&&s&&lords.naturalWidth)ctx.drawImage(lords,1024,468,512,556,x-w/2,y-w,w,w)
 else cutHero(u.k,u.t,x,y-w*.39+Math.sin(g.t*3+x)*1.5-kick*18,w,x>205)
 if(u.l>=4){for(let j of [-1,1])shard(x+17*j,y-6,4,col)}
 circle(x+15,y+9,8,'#071424');circle(x+15,y+9,8,col,1);textAt(u.l,x+15,y+9,'#ffedbc',11)
 if(p.lock>g.t){circle(x,y-10,15,'#250637bc');textAt('×',x,y-9,'#ffac72',24)}}
function podium(p,sel){if(g.i===21)return reefPad(p,sel);if(p.u&&artUnits.every(a=>a.naturalWidth))ally(p,sel);else podiumOld(p,sel)}
function march16(m){
 let {x,y}=m,t=g.t*(m.fast?13:7)+m.id,s=m.tank?41:m.fast?32:36
 oval(x,y+5,10,4,'#0e071896')
 ctx.save();ctx.translate(x,y-6+2*Math.sin(t));ctx.rotate(Math.sin(t*.6)*.075)
 if(g.D&&g.foe===7&&!m.s)ctx.drawImage(lords,1024,468,512,556,-s/2,-s*.7,s,s)
 else if(g.D)cutHero(m.k,m.tank?2:m.fast?0:1,0,-3,s,!!m.s)
 else cutHero(7,m.tank?11:m.fast?15:7,0,-3,s)
 ctx.restore()
 if(m.ward>g.t||m.champion)circle(x,y-7,s*.52,'#ffca73',1.6)
 if(m.flash>g.t)aura(x,y-7,14,'#efe5c3')
 if(m.id===g.focus)circle(x,y-8,20,'#fff78c',1.4)
 queueLife(m,x,y-s*.8,26,m.s?'#64eeff':g.i===69?'#fff09a':'#ff8073')}
function assist(p,m,k){
 let u=p.u
 if(k===0){m.mark=g.t+3;m.marker=g.pads.indexOf(p)}
 if(k===1)for(let q of g.pads)if(q!==p&&q.s===p.s&&q.u&&dist(q,p)<114)q.bloom=g.t+2
 if(k===2){m.shell=0;m.armor=0}
 if(k===3&&u.hits%3===0)for(let a of g.mon)if(a.s===m.s&&!a.obj&&dist(a,m)<56)a.d=Math.max(0,a.d-(a.boss?5:28))
 if(k===4&&u.hits%4===0)for(let a of g.mon)if(a.s===m.s&&dist(a,m)<64&&!a.boss){a.slow=g.t+.92;a.factor=0}
 if(k===5){m.ward=0;if(u.hits%5===0){let a=g.pads.find(a=>a.s===p.s&&a.lock>g.t&&!a.rootId);if(a)a.lock=0}}
 if(k===6){for(let a of g.mon)if(a.s===m.s&&!a.boss&&dist(a,m)<56){a.slow=g.t+1;a.factor=.45}if(!p.s)g.charge=Math.min(100,g.charge+2)}}
function intro(i){let j=Math.floor(i/10);return '<div class="rule">'+companions[j]+' · '+talents[j]+'</div>'}
function newField(){clock16();wingStep();runeGlow();lanternDraw();
 for(let m of g.mon)if(m.mark>g.t)seal(m.x,m.y-27,4,'#a4faff')
 for(let p of g.pads)if(p.bloom>g.t)aura(p.x,p.y,25,'#befb6e')}
function journey(){
 let code=JSON.stringify({game:'Amedina',stars:save.stars,leaves:save.leaves,lights:save.lights,medals:save.medals,ending:save.ending})
 popup('Reisepass','Kopiere den Text in die nächste Testversion. Beim Einlesen bleiben bessere Ergebnisse erhalten. Laufende Kämpfe werden nicht übertragen.<textarea id="passport" style="margin-top:10px;width:100%;height:100px" onclick="this.select()">'+code.replaceAll('<','&lt;')+'</textarea><small id="passmsg"></small>',btn('Markieren','selectPass()')+btn('Einlesen','readPass()','gold')+btn('Zurück','dlg.close()'))}
function selectPass(){let a=$('#passport');a.focus();a.select()}
function readPass(){
 try{let src=JSON.parse($('#passport').value);if(src.game!=='Amedina'||!src.stars||dev)throw Error()
 for(let j=0;j<70;j++){
 let n=src.stars[j]
 if(![1,2,3].includes(n))break
 save.stars[j]=Math.max(n,save.stars[j]||0);save.open=Math.max(save.open,Math.min(69,j+1))
 for(let a of ['leaves','lights','medals']){let k=a==='lights'?j-10:j;if(src[a]?.[k]===true&&((a==='leaves'&&j<10)||(a==='lights'&&j>=10&&j<20)||(a==='medals'&&j>=20))){save[a]??={};save[a][k]=true}}}
 if(save.stars[69]&&!save.ending&&[1,2].includes(src.ending))save.ending=src.ending
 persist();home();say('Reisepass übernommen')}
 catch{$('#passmsg').textContent='Bitte einen vollständigen Reisepass einfügen.'}}
const visitors=['Suri · Glockenhüterin','Lale · Laternenmacherin','Alea · Gezeitenkartografin','Orin · Feuerwächter','Jun · Mühlenbauer','Vela · Uhrmacherin','Enno · Torwache']
cast.push(...visitors)
function guestPortrait(n){let a=n-26;return '<div class="bust newguest" style="background-size:300% 300%;background-position:'+a%3*50+'% '+Math.floor(a/3)*50+'%"><i class="voice" style="left:'+[52,51,53,49,53,54,51][a]+'%;top:'+[52,53,53,52,52,54,51][a]+'%;width:13%"></i></div>'}
if(document.head){let st=document.createElement('style');st.textContent='.newguest{background-image:url('+art[96]+')}.newguest:before{display:none}';document.head.appendChild(st)}
function scenePair(guest,a,b,c){return {guest,duo:guest===-1?[[0,a],[0,b]]:[[guest,a],[0,b],[guest,c]]}}
const scenes16={
3:[26,'Leg deine Hand an das Seil. Spürst du die beiden Schläge?','Der zweite kommt aus der Schlucht. Wer läutet da unten?','Niemand mehr. Beim zweiten Schlag fliegen die Nachtflügel los. Lass die Glocke erst läuten, wenn sie über der Brücke sind.']}
const replies16={
3:[26,'Jetzt höre ich wieder den Wasserfall. Seit drei Tagen war alles still.','Dein Seil zittert noch. Soll ich es festbinden?','Lass es. Wer im Nebel den Schrein sucht, findet ihn am Klang. Nimm das kurze Ende mit.']}
replies16[16]=[27,'Vater? Ich sehe nur die Flamme. Kannst du mich hören?','Lale! Nadir hält deine Laterne hoch. Wo seid ihr?','Im Schatten der Scheibe. Wir sind alle siebzehn hier. Ich klopfe viermal, wenn ihr nah genug seid.']
replies16[19]=[27,'Ich habe ihm viermal an die Tür geklopft. Er hat mich so fest umarmt, dass der Brief ganz zerknittert ist.','Bei dir leuchtet die Laterne auch ohne Docht. Wie geht das?','Das Glas erinnert sich ans Licht. Bring den Brief zur Wache am Azurmeer. Sie hat uns diese Kunst beigebracht.']
sandInfo[6][1]='Lales Laterne leuchtet über einer der drei Bahnen. Wähle dieselbe Falle, um für fünf Treffer auf diesem Weg zusätzlich Mana zu erhalten. Salzstoß drängt Gegner dort zurück, wo die Falle steht.'
sandInfo[9][1]+=' Halte 40 Mana für beide Siegel zurück.'
function lanternWave(){
 if(g.i===16){g.lightLane=(g.w+1)%3;g.lightMana=0}}
function lanternDraw(){
 if(g.i!==16)return
 let j=g.active?g.lightLane:(g.w+2)%3,a=g.paths[j],l=a.legs.find(v=>v.ch===j),q=pos(a,l.from+(l.to-l.from)*.68)
 let y=q.y-9+Math.sin(g.t*3)*2
 aura(q.x,y,27,'#70ffff');rect(q.x-5,y-7,10,14,'#5e3a18');rect(q.x-3,y-5,6,10,'#7dfcff');seal(q.x,y-8,3,'#ffde84')}
function lanternHit(m){
 if(g.i===16&&m.hp>0&&g.lightMana<5&&g.trap===g.lightLane&&leg(m)?.ch===g.lightLane){g.lightMana++;g.team[0].mana+=3}}
forks[21]='26 42 36 70 48 94 56 105 74 123 82 135/99 35 103 58 116 84 110 99 85 121 82 135/176 43 166 62 157 97 147 109 132 115 93 125 82 135|86 142 101 153 103 177 102 199'
function reefBoard(){
 let pts=[[109,498],[377,429],[747,373],[209,714],[989,660],[387,859],[725,827],[386,1065],[762,1065]]
 return {paths:network(21),pads:pts.map(([x,y])=>({x:x/2.805,y:y/2.805,s:0}))}}
function reefSurface(){
 if(g.i!==21)return
 for(let j=0;j<20;j++){let t=sceneTime()+j*1.27,x=(j*191+38)%310+45,y=329+(j*59%139)
 ctx.beginPath();ctx.ellipse(x,y,7+Math.sin(t)*3,2,0,.4,2.5);ctx.strokeStyle='#e2ffff68';ctx.lineWidth=.8;ctx.stroke()}
 for(let j=0;j<3;j++){let a=g.paths[j].points[0];for(let z=0;z<3;z++){
 ctx.beginPath();let t=g.t*1.6+z*2.09;ctx.arc(a.x,a.y-6,17,t,t+1.6);ctx.strokeStyle='#dd97ff';ctx.lineWidth=1.6;ctx.stroke()}}
}
function reefPad(p,sel){
 if(p===sel)circle(p.x,p.y,22,'#fff6b8',2)
 if(!p.u){rect(p.x-6,p.y-1,12,2.7,'#ffec9e');rect(p.x-1.4,p.y-5.8,2.8,12,'#ffec9e')}
 else ally(p,sel)}
scenes16[24]=[28,'Lass den Zweig treiben. Einmal bis zur Brücke und wieder zurück.','Er schwimmt bergauf! Woher wusstest du das?','Meine Seekarten zeigen seit gestern alle zehn Sekunden eine andere Küste. Der Strudel atmet. Nutze die letzte Flut.']
Object.assign(replies16,{
20:[17,'Ein Brief für die Leuchtfeuerwache. Auf dem Siegel klebt Salz aus der Wüste.','Kennst du eine Abkürzung?','Drei sogar. Such die Höhle, die zuerst Luft holt.'],
21:[28,'Du hast meine Messbojen gerettet. Eine davon hat im Takt der Flut gegen die Pfeiler geschlagen.','Alle drei Höhlen münden in denselben Strudel?','Ja. Und seit gestern spuckt er Post aus. Mara braucht den Brief, bevor das Feuer erlischt.'],
22:[15,'Das Glas sitzt. Dreh dich um, dort fährt die Fähre.','Warum leuchtet ihr Kiel?','Weil ich ihr von unten leuchte. Im Hafen siehst du, was ich meine.'],
23:[15,'Als Kind wollte ich auf diesem Schiff anheuern. Es sank vor dreißig Jahren.','Und jetzt segelt es auf dem Grund.','Jorek hat es gebaut. Folge der Furt zu seiner Werft.'],
24:[28,'In den letzten zwei Sekunden kehrt sich der Strom um. Dann treibt der Riese von dir weg.','Und wenn ich einen Anker werfe?','Dann bleibt seine Krone am selben Ort wie er. Jorek hat noch einen.'],
25:[16,'Der Anker hält. Die Kette habe ich aus den Nägeln des Wracks geschmiedet.','Warum hast du einen Nagel aufgehoben?','Damit ich etwas habe, das ich eines Tages zurückbringen kann.'],
26:[-1,'Zwei Unterschriften auf dem Brief. Über der zweiten hat sich das Papier aufgeraut.','Im Gegenlicht lese ich einen Titel. „Schildträger der Sieben“.'],
27:[17,'Drei Spiegelungen, aber nur ein nasser Sattel. Merk dir das.','Und wie erkenne ich den echten Riesen?','Am Gold. Nebel kann glänzen, aber er trägt keine Krone.'],
28:[3,'Du hast meine Strömung gegen mich gewendet. Jetzt gehört der Anker dir.','Was geschieht mit den Spiegelbildern?','Sie zerfallen in Quallen. Lass hinter der letzten Biegung noch Platz für ein Elementar.']})
const tasks={}, badges=['','','Perlen','Runen','Federn','Zahnräder','Erinnerungen']
function region(c,rows){rows.forEach(([name,mode,tip],j)=>tasks[10*c+j]={name,mode,tip})}
region(2,[
['Schilfnetz',0,'Das Netz hält die Vorhut zwei Sekunden auf.'],
['Springflut',1,'Eine Flutwelle drängt alle drei Höhlenzüge zurück.'],
['Leuchtfeuer',2,'Entfernt Schilde und macht Ziele verwundbar.'],
['Hafenglocke',3,'Jeder getroffene Schatten gibt bis zu sechs Mal Mana.'],
['Gegenstrom',1,'Kehre die Flut um, wenn der erste Läufer die Brücke erreicht.'],
['Ankerkette',0,'Halte die Gruppe zusammen, bevor du Flächenschaden einsetzt.'],
['Salzlicht',2,'Reiße die Nebelschilde der Vorhut ein.'],
['Kronensog',4,'Die Turmglocken beschleunigen alle Verteidiger.'],
['Wellenritt',5,'Deine Angreifer erhalten vier Sekunden Schutz.'],
['Flutanker',6,'Halte die Krone im Blick. Während der letzten beiden Sekunden jeder Zehnerfolge läuft die Flut zurück.']])
const targets16=split('Mindestens 15 Leben behalten|Zwei verschiedene Fallenwege nutzen|Ohne Nova gewinnen|Drei Ortszauber einsetzen|Mit zwei Elementen siegen|Eine Einheit auf Stufe 4 bringen|Mindestens zwölf Leben behalten|Mit höchstens sechs Türmen siegen|Mit mindestens acht Leben gewinnen|Bosskonter einsetzen und ohne ausgelöstes Siegel siegen')
function earned16(){let a=g.team[0],ps=g.pads.filter(p=>p.u&&!p.s)
return [a.hp>=15,new Set(g.choices||[]).size>=2||!forks[g.i]&&a.hp>=15,!g.novaUsed,g.uses>=3,new Set(ps.map(p=>p.u.k)).size>=2,ps.some(p=>p.u.l>=4),a.hp>=12,(g.most||0)<=6,a.hp>=8,g.counterUsed&&!g.cursed][g.i%10]}
function goal16(i){return i%10===1&&!forks[i]?targets16[0]:targets16[i%10]}
function book16(c){popup(badges[c],Array.from({length:10},(_,k)=>{let i=c*10+k;return '<div class="rule">'+(save.medals?.[i]?'◆ ':'◇ ')+label(i)+'<br>'+goal16(i)+'</div>'}).join(''),btn('Zurück','dlg.close()','wide'))}
function chapter16(c){return tasks[10*c]?btn(badges[c]+' · '+Object.keys(save.medals||{}).filter(i=>Math.floor(i/10)===c).length+'/10','book16('+c+')','wide'):''}
function regionPanel(){
 let v=tasks[g.i];if(!v||g.phase)return ''
 if(!g.active)return '<div class="rule">'+v.name+' · '+v.tip+'<br>◇ '+goal16(g.i)+'</div>'
 if(v.mode===6)return ''
 let cd=Math.ceil((g.chargeAt||0)-g.t)
 return btn(v.name+(cd>0?' · '+cd+' s':''),'invoke16()','wide forestBtn',cd>0)}
function invoke16(){
 let v=tasks[g.i];if(!v||!g.active||g.phase||g.end||g.chargeAt>g.t||v.mode===6)return
 if(g.i===53&&g.clock>=3&&g.clock<6){g.team[0].mana+=25;say('Übergang gesichert · +25 Mana')}if(g.i===42&&g.clock>=4&&g.clock<8){g.team[0].mana+=25;say('Rückenwind · +25 Mana')}g.chargeAt=g.t+13;g.uses=(g.uses||0)+1;let hits=0
 if(v.mode===4)for(let p of g.pads)if(!p.s&&p.u){p.lock=0;p.bloom=g.t+6}
 for(let m of g.mon)if(m.hp>0&&m.s===(g.D?1:0)){
 if(v.mode===0){m.slow=g.t+2;m.factor=0;m.pin=g.t+2}
 if(v.mode===1)m.d=Math.max(0,m.d-78)
 if(v.mode===2){m.ward=0;m.mark=g.t+5;m.marker=-1}
 if(v.mode===3&&hits++<6)g.team[0].mana+=4
 if(v.mode===5)m.ward=g.t+4
 g.shot.push({x:200,y:40,b:m.x,e:m.y,col:colors[(g.c+1)%7],life:.28})}
 ping(734);ui()}
function siteStart(){if(!tasks[g.i])return;g.chargeAt=0;if(g.trap!=null)(g.choices??=[]).push(g.trap)}
function siteSpawn(m){
 let t=tasks[g.i];if(!t||g.phase)return
 if(g.c>=3&&g.w>=3&&g.spawn%5===1){m.ward=g.t+1.6+.4*g.c;m.speed*=1.08}if(g.spawn%4===2){if(t.mode===2)m.ward=g.t+5
 if(t.mode===0||t.mode===1)m.speed*=1.22
 if(t.mode===4||t.mode===3){m.hp*=1.25;m.max=m.hp;m.tank=true}}
 if(g.w===g.max&&g.spawn===g.amount-1){m.hp*=1.6;m.max=m.hp;m.champion=true;m.tank=true}}
scenes16[32]=[29,'Meine Lampe geht bei jedem Schlag aus. Beim fünften fliegt der Docht quer durch die Stube.','Wer zählt mit, wenn du schläfst?','Edda. Sie zieht die Kette in den Schnee. Erden, kurz bevor der fünfte kommt. Mach es ihr nach.']
Object.assign(replies16,{
30:[18,'Vater ist draußen. Er hat die Zange gerettet und die Schuhe vergessen.','Ich habe noch Wolle im Rucksack.','Die bringst du ihm selbst. Ich muss erst die Leute vom See holen.'],
31:[-1,'Jetzt stehen die Helme still. Keiner blickt zum Ufer.','Sie stehen im Kreis um ein einzelnes Loch im Eis. Unter mir pocht es fünfmal.'],
32:[29,'Beim letzten Schlag blieb die Lampe an. Siehst du den Schornstein in der Stadt?','Der mit dem roten Rauch?','Ja. Sag Bryn, dass sein Feuer wieder bis hierher reicht.'],
33:[19,'Die Esse war kalt, als ich ging. Jetzt liegt ein glühender Schild darin.','Der Rand passt genau zu meinem Fund aus dem Meer.','Leg beides zusammen. Wir nehmen es mit nach Frostgard.'],
34:[19,'Da. Der Riss im Eisen ist älter als das Eis auf dem Pass.','Dann stand der Ritter schon damals hier.','Als alle anderen den Berg verließen, ging er hinauf. Frag den Falken, was er dort tat.'],
35:[20,'Der Letzte ist durch. Hörst du noch etwas?','Ein Pfeifen. Irgendwo über uns.','Die Leine einer Himmelsinsel schneidet in den Grat. Bleib dicht hinter mir.'],
36:[-1,'Ein Stück silbernes Tau hängt an meinem Ärmel. Ich ziehe einmal daran.','Zweimal zieht jemand zurück. Oben wartet noch jemand auf ein Zeichen.'],
37:[4,'Den Funken habe ich in den Schild gesetzt. Fass ihn ruhig an.','Er ist warm. Auf der Rückseite steht etwas.','„Wenn es dunkel wird, heb mich hoch.“ Seine Handschrift.'],
38:[4,'Eine Pause. Genau zwischen dem Blitz und dem Schlag. Du hast sie gefunden.','Dann kann ich dem Koloss die Ladung nehmen.','Wenn die Runen am Gipfel aufleuchten, leg den Schild flach auf das Eis.']})
region(3,[
['Herdfeuer',4,'Die Wärme beschleunigt sechs Sekunden lang deine Verteidiger.'],
['Eisbruch',1,'Sprenge die Eisdecke auf und dränge beide Züge zurück.'],
['Wachtfeuer',2,'Das Licht bricht Schilde und markiert die Gruppe.'],
['Schmiedelohn',3,'Sammle für bis zu sechs getroffene Schatten je vier Mana.'],
['Schlagstahl',0,'Halte die Angreifer an den Engpässen fest.'],
['Höhlenecho',1,'Treibe beide Züge zum Höhleneingang zurück.'],
['Falkenruf',2,'Markiere gepanzerte Schatten vom Grat aus.'],
['Funkenflug',4,'Löse Betäubungen und beschleunige die Türme.'],
['Donnerschild',5,'Schütze deinen Trupp kurz vor der Entladung.'],
['Erdung',6,'Fünf Ladungen lösen einen Blitz auf den stärksten Verteidiger aus.']])
function runeGlow(){
 if(g.i!==39||!g.phase)return
 for(let j=0;j<5;j++){let col=j<g.leaks?'#ffd478':'#554577',x=18+j*19
 seal(x,15,6,col);if(j<g.leaks)aura(x,15,10,col)}
 let p=g.pads.filter(q=>q.u).sort((a,b)=>power(b.u)-power(a.u))[0]
 if(!p||g.leaks+(g.phase===3?2:1)<5||g.thunder-g.clock>2)return
 circle(p.x,p.y,29+3*Math.sin(g.t*10),'#ffc75e',2)
 textAt('⚡',p.x,p.y-31,'#fffa8c',18)}
scenes16[42]=[30,'Leg die Hand ans Mühlrad. Es drückt dich gegen den Wind, stimmt’s?','Die Insel sinkt, weil sich das Rad rückwärts dreht.','Genau. Ich steige in die Nabe. Wenn du meine rote Fahne siehst, öffne das Segel!']
Object.assign(replies16,{
40:[21,'Ich habe das Seil zweimal bewegt. Wieso hast du nicht geantwortet?','Ich hing gerade daran.','Dann weißt du jetzt, warum wir nie allein anlegen. Halt dich am Mast fest.'],
41:[22,'Da ist der Mast. Und da hinten segelt der Rest des Hafens davon.','Wenn wir ihn an der Mühle festmachen, hält die Leine?','Die Leine schon. Frag lieber Jun, ob die Mühle hält.'],
42:[30,'Das Rad läuft! Eine Schaufel fehlt, aber wir steigen.','An der Achse klebt eine silberne Feder.','Vom Leviathan. Er verliert sie, wenn er gegen den Wind ankämpft. Geh zum Wasserfall.'],
43:[-1,'Die Feder in meiner Hand richtet sich auf. Über mir zeichnet sich ein Flügel im Sprühnebel ab.','Der Leviathan lebt. Warum fliegt er immer wieder denselben Kreis?'],
44:[22,'Auf der Sternkarte fehlt ein ganzes Stück. Das hier war noch unter dem Rahmen.','Ein Zeiger. Er zeigt auf die Windkugel.','Dann lass uns gehen. Und sag dem Silbernen bitte nichts über die abgebissene Ecke.'],
45:[-1,'Ich habe meinen Namen in die Kugel gesprochen. Sie hat ihn zurückgegeben.','Dann sagte ich „Ritter“. Die Kugel schwieg. Erst als ich sie losließ, hörte ich das Ticken.'],
46:[21,'Eine Uhr aus Valdoria. Die steht seit dem Tag still, an dem die siebte Insel brach.','Sie tickt jetzt. Hörst du die Stimme dazwischen?','Ja. Halt sie gut fest. Ich brauche beide Hände fürs Steuer.'],
47:[5,'Ich habe den Wind aus den Segeln genommen. Hier oben kann uns jetzt jeder hören.','Auch der Gefangene?','Vor allem er. Ich möchte, dass er erfährt, dass wir es versucht haben.'],
48:[5,'Du hast losgelassen, als du am sichersten warst. Das hätte ich damals tun müssen.','Gib mir den Wind für den Tiefflug.','Er gehört dir. Wenn die Federn fallen, deck deine Podeste.']})
region(4,[
['Silberleine',0,'Binde die Vorhut am Anker fest.'],
['Hafenschub',1,'Eine Böe treibt die Gruppen zum Start zurück.'],
['Segel öffnen',4,'Die rote Fahne erscheint nach vier Sekunden. Öffne dann das Segel für 25 zusätzliches Mana.'],
['Sprühregen',2,'Das Wasser verrät die Umrisse der Geschützten.'],
['Sternenlese',3,'Sechs Sternpunkte liefern bis zu 24 Mana.'],
['Windstille',0,'Halte alle drei Angriffswege kurz an.'],
['Aufwind',1,'Wirf Angreifer von der Bruchkante zurück.'],
['Turmsegel',4,'Der Wind treibt die Angriffe deiner Elementare an.'],
['Windmantel',5,'Schütze deinen Trupp kurz vor dem Angriff der Gegenseite.'],
['Windschutz',6,'Fange fallende Federn vor der Landung ab. Der Leviathan ist im Tiefflug verwundbar.']])
function wingStep(){
 if(g.i===42&&g.w&&g.clock>=4&&g.clock<8)textAt('⚑ Segel öffnen!',200,33,'#fff0a6',17)
 if(g.i!==49||!g.phase)return
 let q=g.pads[Math.floor(g.event/6)%g.pads.length],left=g.event-g.clock
 if(left>0&&left<=2.5&&!(g.guard>g.t)){
 circle(q.x,q.y,24,'#fe9568',2)
 let y=q.y-65*left
 oval(q.x+Math.sin(g.t*5)*5,y,6,14,'#713e90')
 line({x:q.x,y:y+15},{x:q.x,y:y-14},'#f0a8ff',2)}
 if(!low()){let sec=Math.ceil(7-g.clock%7);rect(126,33,148,19,'#101735cd');textAt('Tiefflug in '+sec+' s',200,42,'#fff0ad',13)}}
scenes16[53]=[31,'Siehst du das Mädchen mit dem Apfel? Noch drei Schritte, dann hebt sich die Brücke.','Du weißt, was gleich geschieht?','Ich habe die Brücke gebaut. In jeder Wiederholung fehlt ihr dieselbe Sekunde. Leih mir die Uhr.']
Object.assign(replies16,{
50:[31,'Der Mann zählt richtig. Dreizehn. Ich habe das Schlagwerk selbst eingebaut.','Was passiert mit der zusätzlichen Stunde?','Der Goldene nimmt sie mit in den Turm. In der Taverne wartet jemand auf dich.'],
51:[21,'Der Schlüssel passt zum Hintertor der Werft. Das Luftschiff ist vollgetankt.','Und der Mann am Nebentisch?','Dem habe ich noch einen Krug bestellt. Bis er merkt, dass er leer ist, sind wir weg.'],
52:[21,'Das Glasdach ist hin. Dafür kann ich jetzt aus der Halle starten.','Flieg zur Brücke. Da sind noch Leute.','Ich sammle sie ein. Du kümmerst dich um das Uhrwerk.'],
53:[31,'Sie ist drüben. Sie hat sich sogar umgedreht und gewinkt.','Jetzt steht deine Uhr still.','Ein guter Preis für eine Sekunde. Zeig das Gehäuse im Archiv vor.'],
54:[23,'Im Deckel steht dieselbe Nummer wie auf dem Befehl. Die Uhr war ein Schlüssel.','Wozu?','Zur Tribüne. Von dort aus kannst du hinter die Banner schauen.'],
55:[23,'Das siebte Banner wurde nie verbrannt. Ila hat es in den Garten gebracht.','Wie versteckt man ein Banner vor einer ganzen Stadt?','Man näht sieben kleine Schürzen daraus.'],
56:[24,'Hier ist die letzte Schürze. Schau, was hinten auf den Saum gestickt ist.','„Ich halte euch den Weg frei.“','Das sagte er zu jedem Kind, das sich im Garten verlief. Und wir haben ihm den Rückweg genommen.'],
57:[6,'Ich habe jede Stunde einzeln geprüft. Immer wieder stimmte ich dafür, das Tor zu schließen.','Und wenn du dich der Stimme enthältst?','Dann stimmen die anderen fünf dafür. Ich hätte aufstehen müssen.'],
58:[6,'Jetzt hast du mich besiegt. Aber mein Schatten hat jeden deiner Angriffe gesehen.','Dann kennt er meine stärkste Beschwörung.','Du hast zwei Sekunden, bis sie gegen dich antritt. Zerschlage die drei Uhrwerke.']})
region(5,[
['Dreizehnter Schlag',0,'Halte die Gassen für zwei Sekunden an.'],
['Zeche',3,'Jeder Schatten bezahlt vier Mana, höchstens sechs pro Ruf.'],
['Startsignal',4,'Die Mannschaft legt nach und beschleunigt das Feuer.'],
['Geliehene Sekunde',0,'Stoppe die Zeit zwischen dem dritten und sechsten Schlag. Das rettet den Übergang und gibt 25 Mana.'],
['Leselampe',2,'Mache die Schatten auf beiden Wegen verwundbar.'],
['Parade wenden',1,'Schicke die drei Kolonnen zurück.'],
['Rückschnitt',2,'Entferne Schilde und markiere Ziele.'],
['Glockenspiel',4,'Beschleunige alle Verteidiger an der Schleife.'],
['Sanduhr',5,'Schütze deinen Trupp kurz vor dem Zeitstopp.'],
['Zeitspalt',6,'Zerstöre die drei Uhren und trenne die beiden Hälften.']])
function clock16(){
 if(g.i===53&&g.w&&g.clock>=3&&g.clock<6)textAt('Jetzt anhalten!',200,42,'#fffada',17)
 if(g.i!==59||!g.phase)return
 for(let m of g.mon)if(m.obj){
 let {x,y}=m;circle(x,y,16,'#302226');circle(x,y,14,'#ffd57b',2)
 for(let j=0;j<12;j++){let a=j*.524;circle(x+11*Math.cos(a),y+11*Math.sin(a),1,'#ffe7ac')}
 let a=g.clock*Math.PI/15;line(m,{x:x+10*Math.sin(a),y:y-10*Math.cos(a)},'#ffbd55',2)
 line(m,{x:x-6,y:y-3},'#fff8d2',2);rect(x-14,y-20,28*m.hp/m.max,3,'#fcaf38')}
 if(g.copyAt>g.t){let p=g.pads[g.copyFrom];if(p){circle(p.x,p.y,25+Math.sin(g.t*7)*2,'#ffb937',2);textAt('Kopie',p.x,p.y+29,'#ffeebc',12)}}}
function echoAttack(m){
 if(!m.echo||m.copied||m.d<g.paths[m.lane].len*.66)return
 m.copied=true
 let p=g.pads.filter(q=>q.u).sort((a,b)=>dist(a,m)-dist(b,m))[0]
 if(!p||g.guard>g.t)return
 if(m.k===0||m.k===3)p.lock=g.t+1.6
 if(m.k===1||m.k===5)m.hp=Math.min(m.max,m.hp+m.max*.32)
 if(m.k===2||m.k===4)for(let q of g.pads)if(dist(p,q)<105)q.lock=g.t+1.1
 if(m.k===6)m.ward=g.t+3
 g.shot.push({x:m.x,y:m.y,b:p.x,e:p.y,col:colors[m.k],life:.34})}
scenes16[61]=[32,'Lass deine Hand am Stein. Wenn ich sie wegnehme, vergisst das Tor, dass es eine andere Seite hat.','Ich spüre deinen Puls. Wie lange stehst du hier?','Seit der letzten Ablösung. Sie haben uns versprochen, dass bei Sonnenaufgang jemand kommt.']
Object.assign(replies16,{
60:[-1,'Liv hat den Motor abgestellt. Das Ticken aus Valdoria ist fort.','Im Schnee vor mir führt eine Spur zum Tor. Die Abdrücke sind alle vom selben Fuß. Jemand hat hier gewartet.'],
61:[32,'Jetzt geht es wieder von beiden Seiten auf. Ich kann die Hand wegnehmen.','Komm mit.','Erst muss ich die Wache austragen. Wenn du das Buch findest, lass eine Zeile für mich frei.'],
62:[25,'Er hat mich damals unter dem Mantel durch den Wald getragen. Ich war so klein wie sein Handschuh.','Wo ist der Mantel geblieben?','Am Wachturm. Die Vögel haben längst ein Nest daraus gemacht.'],
63:[32,'Das ist meine Schrift. Jeden Abend kam der Ritter und fragte, ob schon jemand da sei.','Was hast du ihm geantwortet?','Dass ich die erste Hälfte der Nacht übernehme. Mehr konnte ich nicht tun.'],
64:[-1,'Ich setze mich für einen Augenblick an den Tisch mit dem kleinen Teller.','Unter der Bank steckt ein Stück Kreide. Auf das Holz hat jemand sieben Menschen gemalt. Alle halten sich an den Händen.'],
65:[25,'Die Farben verschwimmen, wenn du den grauen Streifen herausziehst.','Er trennt sie und hält sie zugleich zusammen.','Der Ritter hat es als Erster verstanden. Er gab seinen Namen her, damit der Streifen blieb.'],
66:[-1,'Ich habe alle sechs Siegel auf dieselbe Stufe gelegt. Der Stein unter ihnen wurde warm.','Als ich den Anhänger dazulege, wird er federleicht. Von oben klirrt Metall.'],
67:[7,'Ich habe ihm gesagt, dass er gehen darf. Aber sein Eid ist älter als ich.','Dann muss jemand seine Wache übernehmen.','Oder sieben. Sag mir, was du gelernt hast. Auf dem Hof, mit deinen Elementaren.'],
68:[7,'Du hast mir einen Weg offengelassen. Warum?','Weil ich dich mit nach Hause nehmen will.','Dann sieh auf sein Schwert. Kurz bevor es fällt, kannst du parieren. Und lass Kristall an der letzten Biegung stehen.'],
69:[8,'Heute Morgen hat jemand meinen Namen in die Wachliste geschrieben. Ich kann ihn nicht mehr lesen.','Enno ist hier. Er sagt, du hast längst Feierabend.','Dann hör mir noch einmal zu. Was auch immer du wählst, lass nie wieder einen allein davor stehen.']})
region(6,[
['Signalfeuer',2,'Markiere die Schatten, bevor sie den Pass erreichen.'],
['Ablösung',4,'Löse Fesseln und beschleunige die Wache.'],
['Wildwechsel',0,'Halte beide Seiten im Wurzelgeflecht fest.'],
['Rückruf',1,'Rufe alle vier Marschrouten ein Stück zurück.'],
['Kreidekreis',2,'Schilde brechen. Alle markierten Ziele erleiden fünf Sekunden mehr Schaden.'],
['Graues Glas',3,'Wandle das Licht der vordersten sechs Schatten in Mana um.'],
['Sechs Siegel',4,'Beschleunige die letzte Verteidigung vor dem Thronsaal.'],
['Wachwechsel',1,'Dränge Schatten an beiden Gabelungen zurück.'],
['Letzter Eid',5,'Gib deinem Trupp einen Schild gegen die Leere.'],
['Parade',6,'Ein roter Strich zeigt den nächsten Schlag. Pariere, um den Ritter zu stoppen.']])
const pathsHome=[
[[7,'Ich kann alle sechs Farben sehen. Und zwischen ihnen bleibt noch Raum.'],[0,'Jeder Turm übernimmt eine Nacht. In der siebten ruhen wir alle.'],[7,'Dann will ich wissen, wie der Morgen in Veluna riecht.'],[9,'Am Hafen legt ein Boot an. Tamo zählt die Reisenden. Sieben Hände greifen nach dem Tau. Diesmal zählt er ebenso viele Schatten.']],
[[7,'Du löst den Eid? Dann ist das Tor ohne Wächter.'],[0,'Es hat jetzt auf beiden Seiten eine Klinke. Enno hat es ausprobiert.'],[7,'Ich hatte vergessen, dass eine Tür auch für Besucher da ist.'],[9,'Im Frühjahr wächst aus dem Zweig von Ixaluna ein Baum vor dem Tor. Unter seinen Ästen deckt Enno den Tisch. Kein Teller bleibt leer.']]]
function ending(n,replay=false){
 if(!replay){save.ending=n;persist()}
 conversation(69,true,false);scene.duo=pathsHome[n-1];scene.epilogue=true;scene.guest=7
 $('.actors').innerHTML='<div class="actor">'+bust(0)+'</div><div class="actor">'+bust(7)+'</div>'
 $('.stage').style.backgroundImage='linear-gradient(#04172520,#04172523 40%,#031524b0),url('+art[n===1?9:70]+')'
 $('.location').innerHTML='<small>Epilog</small><h2>'+(n===1?'Sieben Hände':'Die offene Tür')+'</h2>';speak(0)}
function finale(){
 let trophies=[save.leaves,save.lights,save.medals].reduce((n,t)=>n+Object.keys(t||{}).length,0)
 popup('Das Herz von Amedina','<div class="tag">'+(dev?'Testlauf':'Geschichte abgeschlossen')+'</div><p>'+ends[save.ending-1]+'</p><div class="rule">'+Object.keys(save.stars).length+' / 70 Orte · '+Object.values(save.stars).reduce((a,b)=>a+b,0)+' / 210 Sterne · '+trophies+' / 70 Funde</div>',btn('Reisetagebuch','journal(6,69)')+btn('Weltkarte','world()')+btn('Hauptmenü',dev?'leaveDev()':'home()','gold'))}

// Ortsdetails in Bildkoordinaten (240 × 300), unter Wegen und Einheiten.
function earlyScenery(){
  if(g.i<0 || g.i>=20)return
  const h=ctx,t=sceneTime(),{sin,cos,PI}=Math, tau=2*PI
  const sun='#ffbf4c', jade='#47ffbd', water='#80f6ff', violet='#cf78ff'
  h.save()
  h.scale(400/240,500/300)
  h.lineCap='round'
  h.globalAlpha*=g.active?.68:.94
  function stroke(col,w){
    h.strokeStyle=col;h.lineWidth=w;h.stroke()
  }
  function shine(x,y,r,col){
    const light=h.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,col+'ec');light.addColorStop(.33,col+'70');light.addColorStop(1,col+'00')
    h.fillStyle=light;h.fillRect(x-r,y-r,r*2,r*2)
  }
  function gem(x,y,r,col){
    const k=.58+.42*cos(2*t+x)
    shine(x,y,r*(1+k*.6),col)
    h.save();h.translate(x,y);h.rotate(.17*sin(t+x))
    const s=r*(.25+.4*k)
    h.beginPath();h.moveTo(0,-s);h.lineTo(.65,-.6);h.lineTo(.65*s,0)
    h.lineTo(.65,.6);h.lineTo(0,s);h.lineTo(-.65,.6);h.lineTo(-.65*s,0);h.lineTo(-.65,-.6)
    h.closePath();h.fillStyle='#fffee6dc';h.fill();h.restore()
  }
  function pool(x,y,w,d){
    for(let j=0;j<12;j++){
      const a=t*1.6+j*2.4, dy=(j-5.5)/6
      const u=x+w*(.59*sin(j*27)+.14*sin(a))*Math.sqrt(1-dy*dy),v=y+dy*d
      h.save();h.globalAlpha*=.38+.35*sin(a)
      h.beginPath();h.moveTo(u-3,v);h.quadraticCurveTo(u,v-1,u+4+2*cos(a),v)
      stroke('#dfffff',j%3?.55:1);h.restore()
    }
    for(let j=0;j<2;j++){
      const f=(t*.42+j*.5+x*.03)%1
      h.save();h.globalAlpha*=1-f;h.beginPath()
      h.ellipse(x,y,w*.76*f,d*.28*f,0,.2,5.9);stroke('#cfffff',.75);h.restore()
    }
  }
  function fall(x,y,l){
    for(let j=0;j<7;j++){
      const a=(t*1.3+j*.37)%1,u=x+sin(j*3.4)*3.2,v=y+l*a
      h.beginPath();h.moveTo(u,v);h.lineTo(u+.35,v+l*.17);stroke('#e6ffffa0',.7)
    }
    shine(x,y+l,8+sin(t*3),water)
    pool(x,y+l+2,10,4)
  }
  function torch(x,y){
    const f=sin(t*8+x)+.45*sin(t*11+y)
    shine(x,y,9+f,sun)
    h.beginPath();h.moveTo(x,y+1);h.quadraticCurveTo(x-3,y,x+.85*f,y-4-f)
    h.quadraticCurveTo(x+2,y-1,x,y+1);h.fillStyle='#fff4a8';h.fill()
    for(let j=0;j<3;j++){
      const a=(t*.62+j*.33+x*.17)%1
      h.fillStyle='#ffcf70';h.fillRect(x+sin(a*6+x)*a*3,y-3-a*10,1-a,1.3-a)
    }
  }
  function gust(x,y,w,col){
    for(let j=0;j<6;j++){
      const a=(t*.21+j*.367)%1,u=x+a*w,v=y+sin(j*17)*6-4*sin(PI*a)
      h.save();h.globalAlpha*=sin(a*PI)*.7
      h.beginPath();h.moveTo(u,v);h.quadraticCurveTo(u+5,v-1,u+10,v+sin(t+j));stroke(col,.65)
      h.restore()
    }
  }
  function leaves(x,y,col){
    for(let j=0;j<5;j++){
      const a=(t*.14+j*.218)%1
      h.save();h.translate(x+13*sin(8*a+j)+6*sin(j*6.5),y+52*a)
      h.rotate(5*a+sin(t+j));h.scale(.45+.4*sin(4*t+j),1)
      h.globalAlpha*=sin(a*PI)
      h.beginPath();h.moveTo(0,-3);h.quadraticCurveTo(3,0,0,3);h.quadraticCurveTo(-3,0,0,-3)
      h.fillStyle=col;h.fill();h.beginPath();h.moveTo(0,-2);h.lineTo(0,2);stroke('#fff3bc',.45)
      h.restore()
    }
  }
  function rays(x,y,r,col){
    h.save();h.translate(x,y);h.rotate(.12*t)
    for(let j=0;j<12;j++){
      h.rotate(PI/6);h.beginPath();h.moveTo(-.85,r*.42);h.lineTo(0,r*(1+.1*sin(t*2+j)));h.lineTo(.85,r*.42)
      h.fillStyle=col+'aa';h.fill()
    }
    h.restore();gem(x,y,r*.54,col)
  }
  switch(g.i){
    case 0: pool(45,236,21,10);pool(188,271,25,11);leaves(25,34,'#fab548');break
    case 1: pool(75,228,27,11);pool(184,52,16,12);torch(110,20);torch(145,20);break
    case 2: leaves(26,42,'#e7b448');leaves(209,152,'#b7d93d');gem(113,12,10,sun);break
    case 3: fall(66,93,26);fall(181,74,28);leaves(37,149,'#8dc94e');break
    case 4: fall(35,21,46);fall(209,37,44);fall(120,25,10);gem(120,14,9,jade);break
    case 5: torch(29,43);torch(44,23);torch(206,39);torch(47,271);torch(233,250);leaves(188,155,'#e9b64e');break
    case 6: rays(120,26,17,sun);gem(72,73,6,jade);gem(168,73,6,jade);leaves(19,163,'#9bca41');break
    case 7: rays(124,14,24,jade);gem(125,64,10,jade);fall(38,88,21);gem(225,153,7,jade);break
    case 8: pool(120,149,22,10);gem(120,128,13,jade);gem(115,40,7,jade);gem(129,40,7,jade);break
    case 9: gem(25,14,11,violet);gem(231,148,13,violet);gem(111,289,17,violet);gem(129,29,10,jade);break
    case 10: gust(10,95,43,'#ffe6b7');gust(135,144,74,'#ffdea3');gust(15,255,42,'#ffe4b2');break
    case 11: pool(120,147,16,25);fall(120,123,15);gem(49,10,6,sun);gem(22,231,7,sun);leaves(172,216,'#fc749f');break
    case 12: torch(59,221);torch(94,205);torch(162,248);torch(198,248);torch(147,131);torch(84,39);break
    case 13: fall(61,37,25);fall(181,32,28);fall(134,93,12);pool(124,152,34,32);leaves(71,112,'#fe94b7');break
    case 14: gem(145,20,12,sun);gust(12,104,43,'#ffc690');gust(136,241,61,'#ffc690');break
    case 15: gust(53,110,72,'#ffc18a');gust(8,216,47,'#ffd092');pool(202,160,9,13);pool(197,222,11,13);break
    case 16: pool(86,137,19,32);pool(150,124,19,31);gem(49,123,8,water);gem(167,82,8,water);gem(171,170,7,water);break
    case 17: rays(120,16,32,sun);fall(31,71,22);fall(210,71,22);fall(120,168,18);pool(120,199,15,12);break
    case 18: rays(120,150,22,sun);torch(92,111);torch(148,111);torch(92,231);torch(148,231);pool(120,202,5,21);break
    case 19: rays(159,12,18,violet);gem(123,19,7,violet);torch(97,64);torch(152,64);gem(47,277,11,violet);gem(228,202,10,violet);break
  }
  h.restore()
}

// Fixed scenery is baked once into the transparent board, beneath moving units.
function shoreBase(rand){
 const h=ctx,i=g.i,sea=[20,22,23,24,28,29,33,40,43,53,65].includes(i)
 const frost=g.c===3||i===49||i===68,rock=g.c===6
 h.save()
 h.lineJoin=h.lineCap='round'
 for(let path of g.paths){
  for(const [w,col] of [[54,'#03112018'],[45,'#0311202d'],[38,'#03112044']]){
   h.beginPath()
   for(let p of path.points)h.lineTo(p.x-2,p.y+(sea?12:5))
   h.strokeStyle=col;h.lineWidth=w;h.stroke()
  }
 }
 if(!sea&&[25,30,31,32,34,35,36,37,38,39,42,44,45,47,49,60,62,63,64,68].includes(i)){
  for(let k=0;k<155;k++){
   let x=rand()*400,y=64+rand()*432,p={x,y},d=dist(p,nearestPoint(p,g.paths))
   if(d<20||d>54||g.pads.some(q=>dist(q,p)<26))continue
   let size=2+rand()*4
   oval(x,y+1,size*1.6,size*.52,'#06101a52')
   if(frost||rock){
    let high=frost?'#f7ffff':'#ab8fb4',mid=frost?'#9dbeda':'#564767'
    for(let n=0;n<3;n++){
     let X=x+n*size*.7,Y=y+rand()*3,r=size*(1-n*.21)
     poly([X-r,Y,X-r*.6,Y-r,X+r*.2,Y-r*1.4,X+r,Y,X,Y+r*.28],mid)
     poly([X-r,Y,X-r*.6,Y-r,X+r*.2,Y-r*1.4,X+r*.6,Y-r*.7,X,Y-r*.46],high)
    }
   }else{
    for(let n=-3;n<=3;n++){
     let X=x+n*size*.52,Y=y-(.6+rand())*size
     poly([x-1,y,X,Y,x+1,y+1],n%2?'#405021':'#869739')
     if(rand()<.24)circle(X,Y,.7+rand(),g.c===5?'#ff9b72':g.c===4?'#ffe3ef':'#ffc856')
    }
   }
  }
 }
 const wet=(x,y)=>i===24?(y>144&&y<261):i===43?(y>158&&y<244):i===40?(x<95||x>266&&y<212):true
 if(sea){
  for(let path of g.paths)for(let d=0;d<path.len;d+=40){
   const {x,y}=pos(path,d)
   if(!wet(x,y))continue
   oval(x,y+24,21,6,'#01273881')
   for(let s of [-1,1]){
    let X=x+10*s
    rect(X-5,y,10,23,'#49464a');rect(X,y,4,22,'#ac8660');rect(X+3,y,1,21,'#ffe9b8')
    rect(X-6,y+20,12,3,'#696058')
    for(let n=0;n<12;n++)oval(X+rand()*17-8,y+22+rand()*3,rand()*3,.58,'#b3fffd9c')
   }
  }
 }
 for(const p of g.pads){
  let {x,y}=p
  oval(x-2,y+9,29,16,'#07142461')
  if(sea&&wet(x,y)){
   for(let n=-2;n<=2;n++){
    let X=x+n*9,Y=y+24-n*n*1.6
    rect(X-4,y,8,Y-y,'#494552');rect(X+1,y,3,Y-y,'#c7a77b')
    rect(X-4,Y,9,2,'#b58b54')
    for(let j=0;j<8;j++)oval(X+rand()*11-6,Y+rand()*3,rand()*4,.5,'#c3ffffb5')
   }
  }
 }
 h.restore()
}
function coastalLights(){
 const h=ctx,t=sceneTime(),i=g.i
 h.save()
 if(i===22){
  // The lens sits at (80,18) in the illustration. Keep the beam over the horizon.
  h.save();h.translate(80,18);h.rotate(.095+.084*Math.sin(t*.85))
  const beam=h.createLinearGradient(0,0,292,0)
  beam.addColorStop(0,'#fff8cbdc');beam.addColorStop(.38,'#ffcb6852');beam.addColorStop(1,'#ffbd5200')
  poly([0,-2,292,-28,292,27,0,2],beam);h.restore()
  aura(80,18,17+5*Math.sin(t*1.7),'#ffb62b');oval(80,18,5,2,'#fffde4')
 }
 if([20,21,22,23,28,29].includes(i)){
  for(const p of g.pads){
   let a=t*1.65+p.x
   h.beginPath();h.ellipse(p.x,p.y+(i===21?13:18),26+2*Math.cos(a),10,0,.24+.19*Math.sin(a),2.88)
   h.strokeStyle='#c1ffff83';h.lineWidth=.85;h.stroke()
  }
 }
 for(let path of g.paths){
  let p=path.points[0]
  for(let k=0;k<3;k++){
   let u=(t*.55+k/3)%1
   h.globalAlpha=.84*(1-u)
   h.beginPath();h.ellipse(p.x,p.y+6,15+u*18,9+u*11,0,0,Math.PI*2)
   h.strokeStyle='#97fcff';h.lineWidth=1.6;h.stroke()
  }
 }
 h.globalAlpha=1
 if(i===29){
  for(let j=0;j<5;j++){
   let a=j*Math.PI*.4-t*.36
   h.beginPath();h.arc(200,245,48+j*15,a,a+1.6);h.strokeStyle='#c8ffff55';h.lineWidth=1;h.stroke()
  }
 }
 if([24,25,26,27].includes(i)){
  for(let n=0;n<14;n++){
   let x=(n*89+t*8)%420-10,y=(n*113+Math.sin(t+n)*6)%494
   h.save();h.translate(x,y);h.rotate(n+t*.8);oval(0,0,2.4,1,i===27?'#8cefffc2':'#ffe6aabb');h.restore()
  }
 }
 h.restore()
}

// Light sources and accents in the 400 × 500 coordinate space of each painting.
// Positions stay fixed to the scenery even in the mirrored duels.
const lateAccents = [
 ['hearth',117,122,337,174], ['ice',73,118,338,372], ['hearth',162,100,248,99,201,29],
 ['sea',144,41,306,81], ['hearth',65,108,222,60], ['cave',47,77,215,59,358,67],
 ['aurora',161,24,237,19], ['storm',202,72,37,97,352,82], ['hearth',163,50,235,50,364,79],
 ['storm',201,37,61,83,345,82],
 ['breeze',47,43,99,15], ['breeze',335,62,199,26], ['breeze',96,54,362,145],
 ['falls',38,128,85,128,379,265], ['star',121,58,208,31],
 ['spiral',214,37], ['breeze',198,83,267,30], ['star',208,75,129,43,277,46],
 ['petal',195,54,30,192,370,196], ['ice',76,84,321,82],
 ['petal',46,74,158,30], ['river',190,78,324,74], ['star',82,42,159,61],
 ['sea',78,127,269,371], ['petal',36,93,145,30], ['star',203,32,58,45,335,48],
 ['petal',207,51,17,163,381,159], ['star',203,65,112,64,298,64],
 ['clock',202,39,54,38,344,38], ['clock',200,32,42,97,356,97],
 ['hearth',141,60,261,60,66,144,335,144], ['gate',208,76],
 ['mist',69,64,340,65], ['mist',40,108,282,37], ['hearth',56,87,162,94,320,322],
 ['pool',40,78,346,402], ['gate',137,30,271,31], ['gate',32,72,200,45,366,72],
 ['ice',72,78,206,43,341,78], ['ember',207,64,62,115,342,112]
]
function lateScenery(){
 const m=lateAccents[g.i-30]
 if(!m)return
 const h=ctx,t=sceneTime(),kind=m[0],tau=Math.PI*2,{sin,cos}=Math
 const tint=({hearth:'#ff9e38',ice:'#a6eeff',sea:'#75e7ec',cave:'#31baff',aurora:'#48ffd0',storm:'#ce86ff',
 breeze:'#fffbd0',mill:'#ffeb96',falls:'#a0faff',star:'#fff5bf',spiral:'#6dffff',petal:'#ffc1bc',
 river:'#ffce7b',clock:'#ffbc47',gate:'#dc6dff',mist:'#b878f2',pool:'#df60ff',ember:'#ff3818'})[kind]
 h.save()
 h.globalCompositeOperation='screen'
 h.lineCap='round'
 h.strokeStyle=tint
 function arc(x,y,rx,ry,a,b,width,alpha){
   h.globalAlpha=alpha
   h.lineWidth=width
   h.beginPath()
   h.ellipse(x,y,rx,ry,0,a,b)
   h.stroke()
 }
 for(let k=1;k<m.length;k+=2){
   const x=m[k],y=m[k+1],fire=kind==='hearth'||kind==='ember',p=k*3+t
   h.globalAlpha=fire?.55+.12*sin(7*p)+.09*sin(11*p):.34+.16*sin(1.7*p)
   aura(x,y,fire?23:33,tint)
   if(fire||kind==='gate'||kind==='falls'){
     const fall=kind==='falls'
     for(let j=0;j<7;j++){
       const q=(t*(fall?.57:.21)+j*.618+k*.21)%1
       h.globalAlpha=sin(q*Math.PI)*.74
       oval(x+sin(j*3.4+k)*10+q*4*sin(p+j),y+(fall?1:-1)*q*(fall?35:26),.8,fall?3.4:1.55,tint)
     }
   }
   if(kind==='star'||kind==='clock'||kind==='ice'||kind==='cave'){
     const z=Math.max(0,cos(p*1.35))**6
     h.globalAlpha=z*.9
     oval(x,y,8,.65,'#fffde6')
     oval(x,y,.8,10,'#fffde6')
   }
 }
 const x=m[1],y=m[2]
 if(kind==='pool'||kind==='sea'||kind==='river'||kind==='ice'){
   for(let j=0;j<18;j++){
     let u=kind==='river'?386-j%4*6-(j>10?20:0):kind==='pool'?122+j*9:56+(j*97)%290
     let v=kind==='pool'?143+j%7*35:kind==='river'?125+j*17:69+(j*57)%385
     arc(u+6*sin(t+j),v,9+4*sin(2*t+j),1.5,.4,2.9,1.05,.17+.16*sin(t*2+j))
   }
 }
 if(kind==='spiral'||kind==='clock'||kind==='mill'){
   let r=kind==='spiral'?29:kind==='mill'?21:13
   for(let j=0;j<4;j++){
     let a=j*tau/4+t*(kind==='mill'?-.67:kind==='clock'?.24:1.12)
     arc(x,y,r,r,a,a+.93,1.3,.46)
     h.globalAlpha=.87
     circle(x+r*cos(a),y+r*sin(a),1.3,'#fffdda')
   }
 }
 if(kind==='aurora'||kind==='storm'||kind==='mist'||kind==='cave'||kind==='ember'){
   h.save()
   h.scale(3.2,1)
   for(let j=0;j<7;j++){
     h.globalAlpha=.15+.06*sin(j+t)
     aura(9+j*18+sin(t*.38+j)*9,28+12*sin(t*.5+j)+(kind==='mist'?29:0),42,tint)
   }
   h.restore()
 }
 if(kind==='breeze'||kind==='mill'||kind==='falls'||kind==='star'||kind==='petal'){
   for(let j=0;j<12;j++){
     let u=(g.i*91+j*117+t*(9+j%4))%440-20
     let v=(j*173+t*(kind==='petal'?15:5))%530-15+8*sin(j+t)
     h.globalAlpha=.44+.24*sin(j+t)
     h.save()
     h.translate(u,v)
     h.rotate(.85*sin(j+t*1.4))
     oval(0,0,kind==='petal'?3:7,1+.65*cos(j+2*t),tint)
     h.restore()
   }
 }
 h.restore()
}

// Kleine ortsfeste Architekturdetails, hinter Wegen und Bauplätzen.
function firstFinish(){
  if(g.D || (g.i!==7 && g.i!==9 && g.i!==19))return
  const h=ctx,t=sceneTime()
  function path(a){
    h.beginPath();h.moveTo(a[0],a[1])
    for(let n=2;n<a.length;n+=2)h.lineTo(a[n],a[n+1])
  }
  function slab(a,c){path(a);h.closePath();h.fillStyle=c;h.fill()}
  function seam(a,c,w){path(a);h.strokeStyle=c;h.lineWidth=w;h.stroke()}
  h.save()
  h.lineJoin='round';h.lineCap='round'
  if(g.i===7){
    // Faceted emerald lantern and recessed drum between the roots.
    h.translate(206,0)
    oval(0,81,27,6,'#001d1ec9')
    for(let s of [-1,1]){
     h.save();h.scale(s,1)
     slab([0,31,16,34,21,76,0,80],s===1?'#195048':'#346451')
     slab([7,39,13,39,17,75,10,76],'#102f2d')
     seam([8,40,11,76],'#90a56a',1)
     slab([1,50,5,45,7,49,7,64,2,65],'#24bb8f')
     seam([4,49,5,62],'#aeffe1',1.8)
     h.restore()
    }
    for(let [y,w] of [[73,22],[78,26],[34,21],[29,24]]){
     slab([-w,y-2,0,y+1,w,y-2,w,y+2,0,y+6,-w,y+2],'#695230')
     seam([-w,y-2,0,y+1,w,y-2],'#ffe69c',1.4)
     seam([-w,y+2,0,y+6,w,y+2],'#1e3226',1)
    }
    aura(0,19,27,'#20dd97')
    slab([-11,17,0,3,11,17,0,30],'#00a87d')
    slab([-11,17,0,3,-2,18,0,30],'#8affc5')
    seam([-11,17,0,3,11,17,0,30,-11,17],'#e8ffbc',.9)
  }else if(g.i===9){
    // Die Spalte läuft von der Kristallwand bis an die Außenkante der Kurve.
    const fault=[400,242,391,249,386,244,381,247,379,234,374,235,370,224,364,223,362,216,355,212,350,202,343,200,337,193]
    const spur=[379,234,385,228,383,223,390,216,391,206]
    const tip=[362,216,365,208,358,201,359,195,353,188]
    seam(fault,'#160d2b',6)
    for(const a of [fault,spur,tip]){
      const w=a===fault?1:.52
      seam(a,'#9b37ff38',13*w);seam(a,'#ab36ff71',6*w)
      seam(a,'#f16bff',2.4*w)
      h.save();h.globalAlpha*=.74+.24*Math.cos(t*2.7)
      seam(a,'#fff2ff',1.35*w);h.restore()
    }
    for(let j=0;j<6;j++){
      const p=(t*.42+j*.31)%1,x=367+5*j+2*Math.sin(t+j),y=219+5*j-19*p
      h.save();h.globalAlpha*=Math.sin(p*Math.PI)
      slab([x-1,y,x,y-2,x+1,y,x,y+2],'#ffd1ff');h.restore()
    }
  }else{
    // Ockerfarbene Terrasse mit gebrochenen Ecken und eingelassener Fayence.
    const floor=[99,280,112,271,211,274,227,283,228,299,214,309,111,306,98,297]
    h.save();h.translate(3,8);slab(floor,'#3c202c6b');h.restore()
    slab([98,297,111,306,214,309,228,299,228,304,214,315,111,312,98,302],'#713a26')
    slab([111,306,214,309,214,314,111,311],'#b46c3d')
    for(let j=0;j<8;j++){
      const x=114+j*14,y=306+j*.41
      seam([x,y,x,y+5],'#56321d',1)
      seam([x+1,y+1,x+1,y+4],'#e9b46b',.85)
    }
    slab(floor,'#d79854')
    seam([...floor,99,280],'#70421f',1.6)
    seam([99,281,112,272,210,275,226,284],'#ffe5ac',1.2)
    seam([99,297,111,306,214,309,227,299],'#ffe1a3',1.1)
    h.translate(164,289);h.rotate(.029)
    for(let s of [-1,1]){
      seam([-33,14*s,33,14*s],'#845037',2)
      seam([-33,14*s,33,14*s],'#fee092',.85)
      seam([s*7,-13,s*7,13],'#a26436',.85)
    }
    slab([-11,0,0,-12,11,0,0,12],'#91512e')
    slab([-9,0,0,-10,9,0,0,10],'#ffe196')
    slab([-7,0,0,-8,7,0,0,8],'#155055')
    slab([-5,0,0,-6,0,0],'#369a8e')
    slab([5,0,0,6,0,0],'#287b7d')
    h.restore()
    return
  }
  h.restore()
}

// Fixed details are drawn once when the map is mounted.
function groundFinish(rand){
 const h=ctx,i=g.i,tau=Math.PI*2
 h.save()
 function crest(x,y,r,tone,n){
  h.save();h.translate(x,y);h.scale(1,.79)
  circle(0,0,r,'#08133180')
  for(const [w,c] of [[r,tone],[r-3,'#ffffff82'],[r-9,tone]])circle(0,0,w,c,1)
  for(let j=0;j<n;j++){
   h.rotate(tau/n)
   poly([-5,-r+10,0,-r+2,5,-r+10,0,-r*.46],tone,'#221e396b')
   poly([0,-r+3,4,-r+10,0,-r*.46],'#16213686')
   rect(-.6,-r+3,1.2,5,'#fffada')
  }
  h.restore()
 }
 if(i===51){
  for(const [x,y] of [[35,218],[70,218],[101,73],[212,75]]){
   oval(x+2,y+5,6,3,'#201929a0')
   rect(x-1.6,y-12,3.2,18,'#38241a')
   rect(x-4,y-15,8,8,'#31221c')
   rect(x-3,y-14,6,6,'#ffd57d')
   poly([x-6,y-15,x,y-20,x+6,y-15],'#714731','#3c2616')
   aura(x,y-11,13,'#ffaa30')
  }
 }
 if(i===36){
  for(let p of g.pads){
   let q=nearestPoint(p,g.paths)
   line({x:p.x,y:p.y+6},q,'#152637c4',19);line(p,q,'#5e7d91',16);line(p,q,'#b3cfe0',12)
   for(let j=0;j<7;j++){
    const x=p.x+(j-3)*6,y=p.y+13
    poly([x-4,y,x+4,y,x+2,y+9+(j*13%17)],j%2?'#baebff':'#72a2c6','#20345288')
   }
  }
 }
 if(i===52){
  h.save();h.translate(75,0);h.rotate(.055)
  for(let z=70;z<520;z+=12){
   rect(-15,z,30,5,'#493122');rect(-15,z,30,1,'#c59b63')
  }
  for(const s of [-1,1]){
   rect(s*10-2,70,4,448,'#453a30');rect(s*10,70,1.4,448,'#bcac87')
  }
  h.restore()
 }
 if(i===56||i===48){
  for(let x=61;x<375;x+=92)for(let y=101;y<445;y+=72){
   const p={x,y}
   if(dist(p,nearestPoint(p,g.paths))<52||g.pads.some(q=>dist(p,q)<54)||dist(p,{x:200,y:250})<45)continue
   oval(x,y+3,23,17,'#16280ea8');oval(x,y,22,17,'#677638');oval(x,y,20,15,'#293812')
   for(let n=0;n<40;n++){
    let a=rand()*6.28,r=rand()*16,u=x+r*Math.cos(a),v=y+r*.71*Math.sin(a)
    circle(u,v,3,n%3?'#466210':'#839b24')
    if(n%2)circle(u,v-1,1.7,n%5?'#ea6682':'#fff4cd')
   }
  }
 }
 if(i===22){
  // Landing stairs up to the lantern keeper's island.
  for(let j=0;j<12;j++){
   const x=82+j*.91,y=66+j*3
   rect(x-9,y,18,4,'#544039');rect(x-9,y,18,2,'#d9b786');rect(x-9,y,18,.8,'#fff2c9')
   for(let s of [-1,1])rect(x+s*9-1,y-2,2,5,'#bf9057')
  }
 }
 if(i===31||i===38||i===68||i===36){
  for(const p of g.pads)for(let k=0;k<4;k++){
   let a=k*tau/4+rand(),x=p.x,y=p.y
   for(let j=0;j<7;j++){
    const q={x:x+Math.cos(a)*(5+rand()*5),y:y+Math.sin(a)*(4+rand()*4)}
    line({x,y},q,'#10314a86',1.8-j*.2)
    line({x:x-.7,y:y-1},{x:q.x-.7,y:q.y-1},'#e2ffffbd',.85)
    x=q.x;y=q.y;a+=rand()*1.5-.75
   }
  }
 }
 if(i===38||i===68)crest(200,250,51,i===38?'#cdf8ff':'#c5c6e2',i===38?12:7)
 if(i===39)crest(196,243,54,'#deb3ff',12)
 if(i===45)crest(200,248,53,'#e4f8e299',8)
 if([25,30,32,34,37,42,44,47,48,50,51,52,54,55,56,57,60,61,64,66,67].includes(i)){
  for(const p of g.pads){
   let q=nearestPoint(p,g.paths),len=dist(p,q)
   h.save();h.translate(p.x,p.y);h.rotate(Math.atan2(q.y-p.y,q.x-p.x))
   const sky=g.c===4,gold=g.c===5,night=g.c===6
   for(let d=20;d<len-13;d+=6){
    rect(d,-7,5.7,14,'#110f1db3');rect(d,-6,5,12,sky?'#dccdb4':night?'#5c5263':gold?'#b68c63':'#94a3b4')
    rect(d,-6,.8,11,night?'#9990a3':'#ffebc5')
   }
   h.restore()
  }
 }
 if(i===20||i===60||i===37||i===47){
  for(let j=0;j<g.pads.length;j++){
   let {x,y}=g.pads[j]
   for(let s of [-1,1]){
    let u=x+s*20,v=y+9
    if(i===20){
     for(let k=0;k<14;k++){
      let a=u+rand()*11-5,b=a+rand()*12-6,c=v-rand()*19
      poly([a-1,v,b,c,a+1,v],k%2?'#8f9d43':'#5c712e')
      if(k%4===0)oval(b,c,1.1,3,'#bc8648')
     }
    }else{
     let color=i===37?'#b484ee':i===47?'#e4eeee':'#676075'
     for(let n=0;n<3;n++){
      let a=u+s*(n*5+1),b=v-rand()*11-5
      poly([a-4,v,a-3,b+2,a,b-3,a+3,b+1,a+4,v-2,a,v+1],color,'#272441')
      poly([a,v,a,b-3,a+3,b+1,a+4,v-2],'#24203f88')
      line({x:a-3,y:b+2},{x:a,y:b-3},'#fff7de',.9)
     }
    }
   }
  }
 }
 if([26,41,46].includes(i)){
  for(const p of g.pads){
   if(i!==41){
    const x=p.x,y=p.y
    for(const s of [-1,1]){
     const a={x:x+s*14,y:y+8},b={x:x+s*7,y:y+31}
     line(a,b,'#25151c',6);line(a,b,'#80512f',4)
     line({x:x-s*17,y:y+8},b,'#2b1d1b',4)
     line({x:x-s*17,y:y+8},b,'#d7a864',1.6)
     circle(b.x,b.y,2.1,'#eed699')
    }
   }
   let q=nearestPoint(p,g.paths)
   line(p,q,'#22131d',14);line(p,q,'#bd8e56',11)
   let r=Math.atan2(q.y-p.y,q.x-p.x)
   h.save();h.translate(p.x,p.y);h.rotate(r)
   for(let d=0;d<dist(p,q);d+=5){rect(d,-5,1,10,'#573822');rect(d+1,-5,.75,10,'#e3bf78')}
   h.restore()
  }
 }
 h.restore()
}
function placeMotion(){
 const h=ctx,i=g.i,t=sceneTime()
 h.save()
 if(i===42){
  for(let n=0;n<16;n++){
   const u=(t*.24+n*.618)%1,x=19+u*317,y=135+n*87%240+Math.sin(7*u+n)*6
   h.globalAlpha=.77*Math.sin(Math.PI*u)
   h.save();h.translate(x,y);h.rotate(u*5+n)
   oval(0,0,2.4,.94,n%3?'#fff0ad':'#ffb74c');h.restore()
  }
 }
 if(i===45||i===39||i===68){
  h.translate(i===39?196:200,i===39?243:249);h.scale(1,.79)
  for(let j=0;j<4;j++){
   let a=t*.65+j*Math.PI/2
   h.beginPath();h.arc(0,0,49,a,a+.53);h.strokeStyle='#e2faff9f';h.lineWidth=1.5;h.stroke()
  }
 }
 if([24,26,40,43,65].includes(i)){
  for(let k=0;k<21;k++){
   let x=40+k*109%320,y=182+k*127%45
   if(i===40){x=k%2?30+k%7*9:315+k%8*8;y=k%2?280+k%5*11:100+k%5*12}
   if(i===43)y=183+k*127%19+x*.11
   if(i===26)x=190+Math.sin(k*7)*35
   h.globalAlpha=.35+.26*Math.sin(t*2.8+k)
   oval(x+Math.sin(t+k)*6,y,3+Math.sin(k+t)*2,.66,i===65?'#ebb6ff':'#edffff')
  }
 }
 h.restore()
}

// The apparent crossings are shared nodes. Keep the centre of each merge open.
function crossingFinish(){
 const {i,paths}=g
 if(![23,24,27,44,63,67].includes(i))return
 const h=ctx
 h.save()
 h.lineJoin=h.lineCap='round'
 function at(p,d,w=0,dy=0){
   const a=pos(p,d-5),b=pos(p,d+5),q=pos(p,d),r=Math.hypot(b.x-a.x,b.y-a.y)||1
   return {x:q.x-w*(b.y-a.y)/r,y:q.y+w*(b.x-a.x)/r+dy}
 }
 function band(p,a,b,w,dy,size,color){
   h.beginPath()
   for(let j=0,n=Math.ceil((b-a)/2);j<=n;j++){
     let u=at(p,a+(b-a)*j/n,w,dy)
     h.lineTo(u.x,u.y)
   }
   h.lineWidth=size;h.strokeStyle=color;h.stroke()
 }
 function rail(p,a,b,side,wood){
   const deep=wood?'#28170e':'#171225',edge=wood?'#ab6030':'#665979',gold=wood?'#ffe5ac':'#dfbb88'
   const w=side*14
   band(p,a,b,w,6,6,'#04031388')
   band(p,a,b,w,3,4,deep)
   band(p,a,b,w,1,3,edge)
   const steps=Math.ceil((b-a)/17)
   for(let j=0;j<=steps;j++){
     let d=a+(b-a)*j/steps,u=at(p,d,w,3),v=at(p,d,w,-6)
     line(u,v,deep,5);line(u,v,edge,2.7)
   }
   band(p,a,b,w,-4,3.8,deep)
   band(p,a,b,w,-4.8,1.4,gold)
   for(let j=0;j<=steps;j++){
     let v=at(p,a+(b-a)*j/steps,w,-6)
     circle(v.x,v.y,2.8,deep);circle(v.x,v.y-.6,1.9,gold);circle(v.x,v.y-.4,1,edge)
   }
 }
 if(i===23||i===24){
   for(let p of paths){
     const {to,ch}=p.legs[1]
     // Outer edges continue around the join. The inner rails stop before it.
     rail(p,to-68,to-29,ch?1:-1,true)
     rail(p,to-64,to-45,ch?-1:1,true)
   }
   const p=paths[0],d=p.legs[1].to
   for(let s of [-1,1])rail(p,d+17,d+61,s,true)
 }else if(i===27||i===44){
   const star=i===44,p=paths[star?2:1],leg=p.legs[1],a=leg.from+21,b=leg.to-21
   for(let s of [-1,1]){
     let w=s*8
     band(p,a,b,w,0,4.2,star?'#523561':'#12375b')
     band(p,a,b,w,0,2.5,star?'#9168b3':'#1c95d4')
     for(let d=a+4;d<b;d+=star?18:10){
       let v=at(p,d,w)
       if(star){
         h.save();h.translate(v.x,v.y)
         h.beginPath()
         for(let j=0;j<8;j++){
           let r=j%2?1.3:4.2
           h.lineTo(r*Math.cos(j*Math.PI/4),r*Math.sin(j*Math.PI/4))
         }
         h.closePath();h.fillStyle='#ffefb3';h.fill();h.restore()
       }else{
         band(p,d-3,d+3,w,0,1.4,'#a5efff')
         circle(v.x,v.y,1.3,'#ecffff')
       }
     }
   }
 }else{
   const p=paths[0],a=p.legs[1].to,b=p.legs[2].from
   // The two stages can be combined freely. Mark each arm independently.
   for(let n of [1,2])for(let ch of [0,1]){
     const route=paths.find(r=>r.legs[n].ch===ch),leg=route.legs[n]
     let d=n===1?leg.to-36:leg.from+32
     for(let s of [-1,1]){
       band(route,d-10,d+10,11*s,0,4,'#121222')
       band(route,d-9,d+9,11*s,0,1.8,tints[ch])
       let v=at(route,d,11*s)
       circle(v.x,v.y,2.7,'#141429');circle(v.x,v.y,1.7,tints[ch])
     }
   }
   if(i===63){
     for(let s of [-1,1])rail(p,a+10,b-11,s,false)
   }
   // A narrow masonry vault across the shared section. Keep its opening transparent.
   const q=at(p,(a+b)/2),u=at(p,a),v=at(p,b)
   h.translate(q.x,q.y)
   h.rotate(Math.atan2(v.y-u.y,v.x-u.x)+Math.PI/2)
   for(let j=0;j<4;j++)rect(-17,-6+j*2,34,14,'#03031639')
   for(let s of [-1,1]){
     rect(s*16-4,-10,8,21,'#100d1c')
     rect(s*16-3,-9,6,16,'#685775')
     for(let y of [-8,-1,6]){
       rect(s*16-5,y,10,3,'#291e38')
       rect(s*16-5,y,10,1,'#c7af91')
     }
   }
   h.scale(1,.64)
   function arch(r,c,w,a=Math.PI,b=2*Math.PI){
     h.beginPath();h.arc(0,0,r,a,b);h.strokeStyle=c;h.lineWidth=w;h.stroke()
   }
   h.lineCap='butt'
   arch(16,'#0e0b1c',10)
   for(let j=0;j<11;j++){
     const a=Math.PI+j*Math.PI/11,b=a+Math.PI/11-.034
     arch(16,j===5?'#bc9163':j%2?'#766580':'#534964',7,a,b)
     arch(19,'#ebd1af',1.25,a,b)
   }
   h.scale(1,1/.64)
   circle(0,-10,3.4,'#22182d');circle(0,-10,2.4,'#ffe8ae');circle(0,-10,1.65,'#bf87fa')
 }
 h.restore()
}

// Optional local DEV session. A result is evidence of input, never a visual approval.
let inputProbe=null
const inputResults=[]
function probeScreen(i=0){
 if(!dev)return
 inputProbe=null
 const done=new Set(inputResults.filter(r=>r.complete).map(r=>r.level))
 page(1,'<section class="pane" style="max-width:680px;margin:auto"><div class="tag">DEV · Alpha 0.18.4</div><h1>Gerätetest</h1><p>Wähle eine Mission und tippe nacheinander alle eigenen Bauplätze an. Beschwöre auf dem letzten Platz ein Elementar, starte die Welle und schalte „Weg“ ein und aus. Drücke Pause und anschließend Weiter. Öffne DEV für das Ergebnis.</p><p>Die Eingaben und Bildschirmmaße bleiben bis zum Schließen in diesem Tab. Die Messung ersetzt keine Sichtprüfung.</p><div class="chips">'+realms.map((name,n)=>btn(name,'probeScreen('+10*n+')',n===Math.floor(i/10)?'on':'')).join('')+'</div><p>'+done.size+' / 70 mit vollständiger Eingabefolge</p><div class="list">'+places.map((name,n)=>Math.floor(n/10)===Math.floor(i/10)?btn((done.has(n)?'✓ ':'')+label(n),'probeStart('+n+')'):'').join('')+'</div><div class="row">'+btn('Protokoll sichern','exportProbe()','gold',!inputResults.length)+btn('Zurück','enterDev('+Math.floor(i/10)+')')+'</div></section>')
}
function probeStart(i){
 if(!dev||!Number.isInteger(i)||i<0||i>69)return
 inputProbe=null
 let storage=null
 try{storage=localStorage.amedina3??''}catch{}
 start(i,i%10===8,0,Math.floor(i/10)+1)
 inputProbe={board:g,storage,regular:JSON.stringify(regular),seen:new Set(),types:new Set(),steps:new Set(),paused:null,continued:null,width:innerWidth,height:innerHeight,layout:true}
 probeLayout()
}
function probeLayout(){
 const r=inputProbe
 if(!r||!dev||r.board!==g)return
 for(const el of [$('.battle>canvas'),$('.tools'),$('#panel')]){
  const b=el.getBoundingClientRect()
  if(b.left< -1||b.right>innerWidth+1||b.top< -1||b.bottom>innerHeight+1||b.width<1||b.height<1||el.scrollWidth>el.clientWidth+2)r.layout=false
 }
}
function probeClick(e){
 const r=inputProbe
 if(!r||!dev||r.board!==g||!e.isTrusted)return
 if(e.target===$('.battle>canvas')){
  if(g.sel>=0&&g.pads[g.sel]?.s===0){
   const kind=e.pointerType||(e.sourceCapabilities?.firesTouchEvents?'touch':'unbekannt')
   r.types.add(kind);r.seen.add(g.sel)
  }
  probeLayout()
  return
 }
 const a=e.target.closest?.('button')?.getAttribute('onclick')||''
 if(a==='act(0)'&&g.pads[g.sel]?.u?.l===1)r.steps.add('Bau')
 if(a==='wave()'&&g.active)r.steps.add('Start')
 if(a.startsWith('g.guide='))r.steps.add(g.guide?'Weg an':'Weg aus')
 if(a==='pause()'&&dlg.open&&g.active)r.paused=g.t
 if(a==='dlg.close()'&&!dlg.open&&r.paused===g.t){
  r.continued=g.t;r.paused=null
 }
 if(!dlg.open)probeLayout()
}
function probeResult(){
 const r=inputProbe
 if(!r||!dev||r.board!==g)return
 let protectedSave=null
 try{if(r.storage!==null)protectedSave=r.storage===(localStorage.amedina3??'')&&r.regular===JSON.stringify(regular)}catch{}
 const total=g.pads.filter(p=>!p.s).length,resumed=r.continued!==null&&g.t>r.continued
 const missing=['Bau','Start','Weg an','Weg aus'].filter(s=>!r.steps.has(s))
 if(!resumed)missing.push('Pause und Weiter')
 if(!r.layout)missing.push('Bildschirmgrenzen prüfen')
 if(protectedSave!==true)missing.push('Speicherstand prüfen')
 if(r.seen.size!==total)missing.push('weitere Bauplätze')
 if(r.types.size!==1||!['mouse','touch'].includes([...r.types][0]))missing.push('eindeutige Maus- oder Touch-Eingabe')
 return {level:g.i,mission:label(g.i),date:new Date().toISOString(),viewport:[r.width,r.height],input:[...r.types],pads:[r.seen.size,total],actions:[...r.steps],resumed,protectedSave,layout:r.layout,missing,complete:!missing.length}
}
function probeSummary(){
 const out=probeResult()
 if(!out)return
 inputResults.push(out)
 dlg.close()
 popup('Gerätetest · '+label(out.level),out.pads.join(' / ')+' Bauplätze · '+out.viewport.join(' × ')+' px<br>'+(out.complete?'Eingabefolge vollständig. Die visuelle Freigabe bleibt separat.':'Noch offen sind '+out.missing.join(', ')+'.'),btn('Weiter','dlg.close()')+btn('Missionsliste','probeScreen('+out.level+')')+btn('Protokoll sichern','exportProbe()','gold'))
}
function exportProbe(){
 const url=URL.createObjectURL(new Blob([JSON.stringify({version:'0.18.4',measurements:inputResults},null,2)],{type:'application/json'}))
 let a=document.createElement('a');a.href=url;a.download='Amedina-Geraetetest-0.18.4.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
document.addEventListener('click',probeClick)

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
