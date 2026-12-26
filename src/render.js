'use strict'

function drawEncounter(){
 if(shrine){
  const {x,y,charge}=shrine
  aura(x,y,48,'#ffd34e62')
  circle(x,y,34,'#976637',2)
  arc(x,y,34,-1.57,-1.57+tau*charge/2.2,'#fff3ae',4)
  for(let i=0;i<8;i++){
   const a=i*tau/8+t*.6
   rect(x+29*Math.cos(a)-1,y+29*Math.sin(a)-1,3,3,'#ffd06f')
  }
  sprite('chest',x,y-9+Math.sin(t*5)*2)

  if(Math.abs(x-p.x)>205||Math.abs(y-p.y)>110){
   const angle=Math.atan2(y-p.y,x-p.x)
   c.save();c.translate(p.x,p.y);c.rotate(angle)
   for(let j=0;j<6;j++)rect(46+j,-5+j,1,11-2*j,'#ffdd75')
   c.restore()
  }
 }
 if(raid){
  c.save();c.translate(raid.x,raid.y);c.rotate(raid.a)
  c.globalAlpha=.38+.22*Math.sin(20*t)
  for(let j=-4;j<=4;j++){
   rect(-200,j*24,420,1,'#ff5555')
   for(let k=0;k<8;k++){
    const x=-200+k*52+(t*100)%52
    for(let n=0;n<4;n++)rect(x+n,j*24-3+n,1,7-2*n,'#ffac71')
   }
  }
  c.restore()
 }
}
function clockText(){return [Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':')}
function draw(){
 if(mode==='ready')return titleScene()
 const left=Math.round(p.x+shake*Math.sin(t*199))-240,top=Math.round(p.y+shake*Math.cos(t*232))-144
 c.save();c.translate(-left,-top);terrain(left,top)
 const season=Math.floor(t/60)%3
 if(season)for(let i=0;i<110;i++){
  const x=left+(i*139+t*18+Math.sin(t+i)*5)%480,y=top+(i*73+t*31)%288
  rect(x,season===1?top+288-(y-top):y,2,season===1?1:2,season===1?'#ff914b':'#c4eaff')
 }
 drawEncounter()
 for(const g of drops){
  if(Math.abs(g.x-p.x)>250||Math.abs(g.y-p.y)>155)continue
  const y=g.y+Math.sin(t*5+g.x)*1.6
  circle(g.x,y-3,g.chest?10:5,g.chest?'#ffd764':'#70ffc638')
  sprite(g.chest?'chest':g.heal?'flask':g.value>1?'crystal':'gem',g.x,y)
 }
 for(const f of particles){
  if(f.kind==='curse')continue
  const q=(f.end-t)/f.duration
  c.globalAlpha=Math.min(1,q*3)
  if(f.kind==='echo'){
   c.save();c.globalAlpha=.45*q;c.translate(f.x,f.y);c.scale(f.face,1)
   sprite('stride1',0,6,1,true);c.restore()
  }
  if(f.kind==='ice')circle(f.x,f.y,(1-q)*f.radius,f.color,3)
  if(f.kind==='spark')rect(f.x+f.vx*(1-q),f.y+f.vy*(1-q),2,2,f.color)
  if(f.kind==='scythe'){
   for(let j=0;j<3;j++){
    const a=t*8+j*tau/3
    sprite('blade',f.x+42*Math.cos(a),f.y+42*Math.sin(a)+3)
   }
   circle(f.x,f.y,45,'#ff532f',2);circle(f.x,f.y,45*q,'#ff9062')}
  if(f.kind==='meteor'){
   circle(f.x,f.y,f.radius,'#e7bb50')
   rect(f.x-2+45*q,f.y-130*q,5,30,'#fc673d')
   sprite('cinder',f.x+45*q,f.y-100*q+5,2)
  }
  if(f.kind==='warning'){circle(f.x,f.y,32,f.color,2);circle(f.x,f.y,32*q,f.color)}
  if(f.kind==='flame'){
   rect(f.x-5,f.y-3,10,7,'#d44121');rect(f.x-3,f.y-6+Math.sin(t*20)*3,6,9,'#ffac39');rect(f.x-1,f.y-2,3,5,'#fff3a1')
  }
  if(f.kind==='bolt'){
   c.beginPath();c.moveTo(f.x,f.y)
   for(let i=1;i<16;i++)c.lineTo(f.x+Math.sin(i*7.9)*7,f.y-i*22)
   c.strokeStyle=f.color;c.lineWidth=3;c.stroke()
  }
 }
 c.globalAlpha=1
 for(const u of mobs)if(Math.abs(u.x-p.x)<260&&Math.abs(u.y-p.y)<170)actor(u)
 for(let i=0;i<60;i++)rect(left+(i*71+Math.sin(t+i)*5)%480,top+288-(i*17+t*8)%288,1,1,Math.sin(t*3+i)>.2?'#e2df9b':'#7ac7b1')
 if(blessing>t)aura(p.x,p.y,35,'#ffc335aa')
 actor(p)
 if(gear[9]){
  const bird=raven()
  sprite('raven',bird.x,bird.y)
  for(const side of [-1,1])rect(bird.x+side*5-2,bird.y-6+Math.sin(17*t)*3,4,2,'#73ead9')
 }
 if(gear[10]&&t>=p.ward)circle(p.x,p.y-2,16,'#80ffef',1)
 for(const f of particles)if(f.kind==='curse'){
  circle(f.x,f.y,5,'#300d27',3);circle(f.x,f.y,4,f.color,3)
  rect(f.x-2,f.y-2,4,4,'#fff1ae')
 }
 blades((b,a)=>{c.save();c.translate(Math.round(b.x),Math.round(b.y));c.rotate(a+1.57);sprite('blade',0,5,2);c.restore()})
 for(const b of shots){
  if(!b.color)aura(b.x,b.y,10,'#ffad4266')
  if(b.color){sprite(b.color==='#76ffe5'?'feather':'star',b.x,b.y+4);continue}
  for(let i=4;i>=0;i--)rect(b.x-i*b.vx*.012-2,b.y-i*b.vy*.012-2,4,4,['#ffffbb','#ffbe42','#ff7138','#e14124','#9e3925'][i])
 }
 rect(p.x-11,p.y+12,22,3,'#121524');rect(p.x-10,p.y+13,20*p.hp/p.max,1,'#84f28d')
 rect(p.x-10,p.y+16,20*Math.min(1,1-(p.ready-t)/2.25),1,'#68faff')
 c.restore()
 const mist=c.createRadialGradient(240,144,95,240,144,285)
 mist.addColorStop(0,'#080a2400');mist.addColorStop(1,'#09041ab0')
 rect(0,0,480,288,mist)
 if(stick){circle(stick.x,stick.y,18,'#ffffff88');circle(stick.x+stick.dx*15,stick.y+stick.dy*15,7,'#ffe7ab')}
 if(shrine){
  const x=Math.round(shrine.x-left),y=Math.round(shrine.y-top)
  if(x>48&&x<432&&y>0&&y<288){
   const labelY=y<85?y+48:y-40
   rect(x-51,labelY-9,102,13,'#100d1ce0')
   c.font='bold 9px monospace';c.textAlign='center';c.fillStyle='#ffe498'
   c.fillText('HOLD '+(2.2-shrine.charge).toFixed(1)+'s • '+Math.ceil(shrine.end-t)+'s LEFT',x,labelY)
  }
 }
 if(t<until){
  c.font='bold 11px monospace';c.textAlign='center';rect(101,9,278,19,'#08111bc9');c.fillStyle='#ffdf99';c.fillText(toast,240,22)
 }
 const king=mobs.find(u=>u.type==='king'&&u.hp>0)
 if(king){
  rect(151,265,178,17,'#120f20d9')
  rect(155,277,170*king.hp/king.max,3,king.enraged?'#ff6134':'#dd285b')
  c.font='bold 9px monospace';c.fillStyle='#ffda99';c.textAlign='center'
  c.fillText(king.enraged?'HOLLOW KING • ENRAGED':'HOLLOW KING',240,274)
 }
 const cooldown=p.ready-t
 $('dash').textContent=cooldown>0?'Dash '+cooldown.toFixed(1)+'s':'Space · Dash'
 $('dash').disabled=cooldown>0||mode!=='run'
 if($('zone').dataset.second!==String(Math.floor(t))){
  $('zone').dataset.second=String(Math.floor(t))
  $('zone').innerHTML='<small>WAVE '+(1+Math.floor(t/30))+'</small>'+clockText()
 }
 $('health').style.width=100*p.hp/p.max+'%'
 $('life').textContent='♥ '+Math.ceil(p.hp)+' / '+p.max
 $('stats').textContent='LV '+level+' · '+Math.floor(xp)+' / '+need+' XP'
 $('goal').textContent=kills+' slain'
 $('xp').style.width=Math.min(100,xp*100/need)+'%'
 const items=gear.map((n,i)=>n?'<span>'+relicIcon(i)+relics[i][0]+' '+n+'</span>':'').join('')
 if($('gear').dataset.items!==items){$('gear').innerHTML=items;$('gear').dataset.items=items}
}
