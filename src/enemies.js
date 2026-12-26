'use strict'

// Difficulty increases continuously, with new enemy families joining over time.
const kinds={
 // health, speed, collision radius, XP
 slime:[7,24,6,1],bat:[5,56,6,1],wisp:[13,39,7,2],golem:[32,21,11,4],
 hound:[14,36,7,2],hexer:[19,30,7,3],brood:[37,23,9,4],
 spider:[4,65,4,1],reaper:[36,44,8,4],king:[225,32,15,18]
}
function pack(){
 const pool=['slime','slime','slime']
 if(t>=10)pool.push('bat','bat')
 if(t>=20)pool.push('wisp','hound')
 if(t>=34)pool.push('golem','hexer')
 if(t>=50)pool.push('brood','hound')
 if(t>=78)pool.push('reaper','reaper')
 if(t>=120)pool.push('hexer','golem','reaper')
 return pool
}
function summon(boss=false,r=296,type=boss?'king':pick(pack()),origin=p){
 const a=Math.random()*tau
 const [health,speed,size]=kinds[type]
 const elite=!boss&&type!=='spider'&&t>=90&&Math.random()<Math.min(.32,(t-60)/700)
 const hp=Math.ceil(health*(1+t/125+(t/235)**2)*(elite?2.2:1))
 mobs.push({x:origin.x+r*Math.cos(a),y:origin.y+r*Math.sin(a),type,hp,max:hp,elite,
  speed:speed+Math.min(39,t/8)+(elite?10:0),size,phase:a,slow:0,flash:0,cut:0,burn:0,cast:t+1+Math.random()*2})
}
function advance(u,d,dt){
 if(u.kx||u.ky){u.x+=u.kx*dt;u.y+=u.ky*dt;u.kx*=.8;u.ky*=.8}
 if(u.until>t){u.x+=Math.cos(u.rush)*180*dt;u.y+=Math.sin(u.rush)*180*dt;return}
 const a=Math.atan2(p.y-u.y,p.x-u.x)
 let speed=(u.speed+(u.type==='king'&&d>160?90:0))*(u.slow>t?.4:1)
 if(u.type==='hound'){
  if(u.aim){
   if(t<u.launch)return
   if(t<u.launch+.42){
    u.x+=u.aim.x*dt*235;u.y+=u.aim.y*dt*235
    return
   }
   u.aim=null
  }
  if(t>=u.cast&&d<112){
   u.aim={x:Math.cos(a),y:Math.sin(a)};u.launch=t+.68;u.cast=t+3.6
   return
  }
 }
 if(u.type==='hexer'){
  if(d<107)speed=d<65?-speed*.48:0
  if(t>=u.cast&&d<168){
   effect('curse',u,'#ff498f',2.7,{vx:Math.cos(a)*88,vy:Math.sin(a)*88})
   u.cast=t+Math.max(1.7,3.6-t/180)
  }
 }
 if(u.type==='reaper'&&t>=u.cast&&d<70){
  effect('scythe',u,'#ff744d',.94)
  u.cast=t+2.7
 }
 if(u.type==='king'&&u.hp<u.max/2&&!u.enraged){
  u.enraged=true;u.speed+=17;u.cast=t+.9
  announce('The King unleashes his guard!')
  for(let i=0;i<5;i++)summon(false,68,'hound',u)
  effect('ice',u,'#ff6543',.65,{radius:95})
 }
 if(u.type==='king'&&t>=u.cast){
  effect('warning',p,'#ff5449',1.15)
  const count=4+Math.min(12,Math.floor(t/60)*2)
  for(let i=0;i<count;i++){
   const angle=t+i*tau/count
   effect('curse',u,'#ff6554',3,{vx:Math.cos(angle)*70,vy:Math.sin(angle)*70})
  }
  u.cast=t+Math.max(1.5,3.3-t/240-(u.enraged?.55:0))
 }
 u.x+=Math.cos(a)*speed*dt;u.y+=Math.sin(a)*speed*dt
}
