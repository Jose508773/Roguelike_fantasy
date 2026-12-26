'use strict'

function effect(kind,u,color,duration,extra={}){
 particles.push({kind,x:u.x,y:u.y,color,end:t+duration,duration,...extra})
}
function damage(u,d){
 if(u.hp<=0)return
 u.hp-=d*p.bonus*(t<blessing?2:1)*(u.type==='king'?1+.08*gear[14]:1)
 if(u.type!=='king'&&u.hp<u.max*.06*gear[14])u.hp=0
 u.flash=t+.075
 if(u.hp<=0){
  kills++
  if(t>lastSound){sound(165,42,.08,.022,'triangle');lastSound=t+.075}
  if(u.type==='king'){impact(4);sound(180,28,.65,.09,'triangle')}
  if(kills%12===0&&gear[13]&&p.hp>0)p.hp=Math.min(p.max,p.hp+gear[13])
  if(u.type==='brood'&&mobs.length<277)for(let j=0;j<3;j++)summon(false,10,'spider',u)
  const boss=u.type==='king'
  drops.push({x:u.x,y:u.y,value:kinds[u.type][3]*(u.elite?2:1)})
  if(boss||rand(85)===0)drops.push({x:u.x+10,y:u.y,chest:true})
  if(rand(55)===0)drops.push({x:u.x-9,y:u.y,heal:true})
  for(let j=0;j<5;j++)effect('spark',u,pick(['#ffc177','#da6384','#ffefe1']),.32,{vx:rand(32)-16,vy:rand(32)-16})
 }
}
function hurt(d){
 if(t<p.inv)return
 p.inv=t+.62
 if(gear[10]&&t>=p.ward){
  p.ward=t+13-1.6*gear[10];effect('ice',p,'#76fffc',.32,{radius:28});return
 }
 impact(2.3);sound(125,36,.23,.06,'sawtooth')
 p.hp=Math.max(0,p.hp-Math.round(d*(1+t/310)))
 if(gear[11]){
  const radius=42+gear[11]*7
  effect('ice',p,'#c4ff73',.3,{radius})
  for(const u of mobs)if(dist(p,u)<radius)damage(u,10+12*gear[11])
 }
}
function blades(fn){
 for(let i=0;i<gear[1];i++){
  const a=t*4+i*tau/gear[1]
  fn({x:p.x+Math.cos(a)*32,y:p.y+Math.sin(a)*32},a)
 }
}
let shrine,nextShrine,nextRaid,raid,shake,freeze,queued,blessing
function impact(amount){
 shake=Math.max(shake,amount)
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)freeze=Math.max(freeze,.025)
 else shake=0
}
function dash(){
 if(mode==='run'&&t>=p.ready)queued=true
}
$('dash').onpointerdown=e=>{e.preventDefault();dash()}
$('dash').onclick=e=>{if(e.detail===0)dash()}
function travel(dt,dx,dy,len,speed){
 if(queued){
  queued=false
  const a=len?Math.atan2(dy,dx):p.direction
  p.vx=Math.cos(a);p.vy=Math.sin(a);p.dash=t+.18;p.ready=t+2.25
  p.cut=t+.28;p.inv=Math.max(p.inv,t+.32);p.echo=0;p.slashed=new Set()
  p.arc=a;p.swing=t;p.spin=true
  sound(1100,65,.25,.055,'triangle')
 }
 if(len){p.direction=Math.atan2(dy,dx);if(dx)p.face=Math.sign(dx)}
 p.running=!!len
 if(t<p.dash){
  const d=dt*(280+200*(p.dash-t)/.18)
  p.x+=p.vx*d;p.y+=p.vy*d
  if(t>=p.echo){
   effect('echo',p,'#56ffee',.24,{face:p.face})
   p.echo=t+.028
  }
  for(const u of mobs)if(!p.slashed.has(u)&&dist(u,p)<u.size+22){
   p.slashed.add(u);damage(u,18+level*2)
   impact(1.5)
  }
  for(const f of particles)if(f.kind==='curse'&&dist(f,p)<24)f.end=0
 }else if(len){
  p.x+=dx/len*speed*dt;p.y+=dy/len*speed*dt
  walk+=dt*speed*.19
  if(t>=p.dust){
   p.dust=t+.105
   effect('spark',{x:p.x,y:p.y+7},'#c1b396',.21,{vx:-dx/len*9,vy:-dy/len*9-4})
  }
 }
}
// Two cuts and a full-circle finisher. The facing angle locks at the start of a swing.
function swordplay(target,distance){
 if(!target||distance>35||t<p.cut||t<p.dash)return
 p.cut=t+.63;p.swing=t;p.combo=(p.combo+1)%3;p.spin=p.combo===0
 p.arc=Math.atan2(target.y-p.y,target.x-p.x)
 sound(p.spin?980:590,80,.18,.038,'triangle')
 for(const u of mobs){
  const d=dist(p,u),a=Math.atan2(u.y-p.y,u.x-p.x)
  if(d>u.size+(p.spin?46:33)||(!p.spin&&Math.cos(a-p.arc)<.12))continue
  damage(u,(p.spin?13:6)+level*.65)
  if(u.type!=='king'){u.kx=Math.cos(a)*95;u.ky=Math.sin(a)*95}
 }
 if(p.spin)impact(1.8)
}
function encounters(dt){
 shake=Math.max(0,shake-dt*21)
 if(t>=nextShrine){
  const a=Math.random()*tau
  shrine={x:p.x+Math.cos(a)*134,y:p.y+Math.sin(a)*90,end:t+16,charge:0}
  nextShrine+=36;announce('Hold the gold circle for a relic')
  sound(280,810,.42)
 }
 if(shrine){
  if(dist(p,shrine)<34)shrine.charge+=dt
  if(shrine.charge>=2.2){
   effect('ice',shrine,'#ffe695',.6,{radius:155})
   drops.push({x:p.x,y:p.y,chest:true})
   blessing=t+8;shrine=null;announce('Sunfire • Double damage for 8s')
   sound(340,1200,.5);impact(2)
  }else if(t>shrine.end)shrine=null
 }
 if(t>=nextRaid){
  const phase=Math.floor((t-19)/30)%3
  nextRaid+=30
  if(phase===0){
   raid={a:Math.random()*tau,end:t+1.6,x:p.x,y:p.y}
   announce('Bat rush • Dodge the red lanes')
  }else if(phase===1){
   announce('Encircled • Dash through the pack')
   for(let j=0;j<16&&mobs.length<275;j++){
    summon(false,0,j%4?'slime':'hound')
    const u=mobs.at(-1);u.x+=123*Math.cos(j*tau/16);u.y+=123*Math.sin(j*tau/16)
   }
  }else{
   announce('Blood rain • Keep moving')
   for(let j=0;j<9;j++){
    const a=j*2.4,r=37*Math.sqrt(j)
    effect('warning',{x:p.x+r*Math.cos(a),y:p.y+r*Math.sin(a)},'#ff526b',1+j*.19)
   }
  }
 }
 if(raid&&t>=raid.end){
  const {x,y,a}=raid
  for(let j=-4;j<=4;j++){
   summon(false,0,'bat')
   const u=mobs.at(-1)
   u.x=x-200*Math.cos(a)-j*24*Math.sin(a)
   u.y=y-200*Math.sin(a)+j*24*Math.cos(a)
   u.rush=a;u.until=t+2.5
  }
  raid=null
 }
}
