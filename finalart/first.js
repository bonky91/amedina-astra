// Kleine ortsfeste Architekturdetails, hinter Wegen und Bauplätzen.
function firstFinish(){
  if(g.D || (g.i!==7 && g.i!==9 && g.i!==19))return
  const h=ctx,t=g.t
  function path(a){
    h.beginPath();h.moveTo(a[0],a[1])
    for(let n=2;n<a.length;n+=2)h.lineTo(a[n],a[n+1])
  }
  function slab(a,c){path(a);h.closePath();h.fillStyle=c;h.fill()}
  function seam(a,c,w){path(a);h.strokeStyle=c;h.lineWidth=w;h.stroke()}
  h.save()
  h.lineJoin='round';h.lineCap='round'
  if(g.i===7){
    // Zwei gestufte Strebepfeiler flankieren die freiliegende Kristallspitze.
    h.translate(206,0)
    for(const s of [-1,1]){
      h.save();h.scale(s,1)
      slab([6,-1,30,-1,28,21,23,26,17,21,17,11],'#122e28')
      slab([8,-1,24,-1,23,20,19,21,18,10],'#1f6750')
      slab([9,-1,17,-1,17,8],'#55a272')
      slab([19,0,24,0,23,19,19,19],s===1?'#208762':'#105442')
      seam([6,0,17,10,17,20,23,24,29,20],'#c9b576',1.25)
      seam([19,0,19,18,23,21,27,17,28,0],'#806242',1.4)
      for(let y of [2,10,18]){
        slab([17,y,24,y+2,31,y-1,31,y+2,24,y+6,17,y+3],'#473e2b')
        seam([17,y,24,y+2,31,y-1],'#efd38a',1)
        seam([18,y+1.5,24,y+3.5,30,y+.7],'#9c8851',1)
      }
      seam([21,7,21,11],'#a2ffe0',1.35)
      slab([24,13,26,16,24,19,22,16],'#50e7af')
      seam([24,13,24,16,22,16],'#c8ffcc',.7)
      h.restore()
    }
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
