'use strict'

function tick(dt){
 const wave=Math.floor(t/30)
 t+=dt
 if(Math.floor(t/30)>wave&&t>=until)announce('Wave '+(wave+2)+' • The wilds grow stronger')
 let dx=stick?stick.dx:+keys.has('d')-keys.has('a'),dy=stick?stick.dy:+keys.has('s')-keys.has('w')
 const len=Math.hypot(dx,dy),speed=84+p.haste+gear[4]*6,rate=1-.08*gear[7]
 travel(dt,dx,dy,len,speed)
 encounters(dt)
 if(len){
  if(dx)p.face=Math.sign(dx)
  if(gear[4]&&t>=p.fire){effect('flame',p,'#ff823e',2);p.fire=t+.19}
 }
 p.hp=Math.min(p.max,p.hp+gear[6]*dt*.55)
 spawn-=dt
 if(spawn<=0){
  if(mobs.length<260)summon()
  spawn=Math.max(.048,.68/(1+t/25))
 }
 if(t>=bossAt){summon(true,220);bossAt+=60;announce(['Wilds','Emberwood','Frostvale'][Math.floor(t/60)%3]+' • The Hollow King')}
 // Local separation keeps the horde from collapsing into one point.
 const cells=new Map()
 for(const u of mobs){
  const x=Math.floor(u.x/20),y=Math.floor(u.y/20)
  for(let i=x-1;i<=x+1;i++)for(let j=y-1;j<=y+1;j++){
   const group=cells.get(i+','+j)
   if(!group)continue
   for(const v of group){
    const d=dist(u,v),gap=(u.size+v.size)*.86-d
    if(gap<=0||!d)continue
    const shift=gap*Math.min(.5,dt*10)/d,dx=(u.x-v.x)*shift,dy=(u.y-v.y)*shift
    u.x+=dx;u.y+=dy;v.x-=dx;v.y-=dy
   }
  }
  const id=x+','+y
  if(!cells.has(id))cells.set(id,[])
  cells.get(id).push(u)
 }
 let nearest=null,best=250
 for(const u of mobs){
  let d=dist(p,u)
  if(d>440&&u.type!=='king'){
   const a=Math.random()*tau;u.x=p.x+300*Math.cos(a);u.y=p.y+300*Math.sin(a);continue
  }
  if(u.hp<=0)continue
  if(d<best){nearest=u;best=d}
  advance(u,d,dt)
  if(dist(u,p)<u.size+5)hurt(u.type==='king'?25:u.elite?16:u.type==='spider'?6:10)
  if(u.hp>0&&t>=u.cut)blades(b=>{if(t>=u.cut&&dist(b,u)<u.size+7){damage(u,6+gear[1]*3);u.cut=t+.22}})
 }
 swordplay(nearest,best)
 if(nearest)castRelics(nearest,rate)
 if(nearest&&p.bolt<=t){
  sound(550,145,.09,.014,'triangle')
  const n=gear[0],count=Math.ceil(n/2)
  for(let i=0;i<count;i++){
   const a=Math.atan2(nearest.y-p.y,nearest.x-p.x)+(i===0?0:i===1?.14:-.14)
   shots.push({x:p.x,y:p.y,vx:Math.cos(a)*245,vy:Math.sin(a)*245,end:t+1.3,hit:new Set()})
  }
  p.bolt=t+(.51-n*.05)*rate
 }
 for(const b of shots){
  b.x+=b.vx*dt;b.y+=b.vy*dt
  for(const u of mobs)if(u.hp>0&&!b.hit.has(u)&&dist(b,u)<u.size+4){
   damage(u,b.power??(7+gear[0]*4));b.hit.add(u)
   if(b.hit.size>=(b.pierce??(1+Math.floor(gear[0]/2)))){b.end=0;break}
  }
 }
 shots=shots.filter(b=>b.end>t)
 if(gear[2]&&best<48+gear[2]*10&&t>=p.ice){
  const radius=55+gear[2]*10
  effect('ice',p,'#92edff',.45,{radius})
  for(const u of mobs)if(dist(u,p)<radius){damage(u,6+gear[2]*5);u.slow=t+1.6}
  p.ice=t+2.8*rate
 }
 if(gear[3]&&nearest&&t>=p.zap){
  const targets=mobs.filter(u=>u.hp>0&&dist(u,p)<210).sort((a,b)=>dist(a,p)-dist(b,p))
  for(const u of targets.slice(0,gear[3]+1)){damage(u,10+gear[3]*6);effect('bolt',u,'#d5bcff',.24)}
  p.zap=t+1.55*rate
 }
 for(const f of particles){
  if(f.kind==='curse'&&f.end>t){
   f.x+=f.vx*dt;f.y+=f.vy*dt
   if(dist(f,p)<9){hurt(12);f.end=0}
  }
  if(f.kind==='scythe'&&t>=f.end&&dist(f,p)<45)hurt(18)
  if(f.kind==='meteor'&&t>=f.end){
   for(const u of mobs)if(dist(f,u)<f.radius)damage(u,18+gear[12]*14)
   effect('ice',f,'#ff9d44',.38,{radius:f.radius})
  }
  if(f.kind==='flame')for(const u of mobs)if(t>=u.burn&&dist(f,u)<u.size+9){damage(u,4+gear[4]*3);u.burn=t+.32}
  if(f.kind==='warning'&&t>=f.end&&dist(f,p)<32)hurt(24)
 }
 particles=particles.filter(f=>f.end>t)
 mobs=mobs.filter(u=>u.hp>0)
 if(!p.hp)return menu('dead','The wilds reclaim you',clockText()+' survived · Level '+level+' · '+kills+' slain',[['Rise again',start]])
 let chest=false
 for(const g of drops){
  const d=dist(g,p)
  if(d<12){
   if(g.chest){if(chest)continue;chest=true}
   else if(g.heal)p.hp=Math.min(p.max,p.hp+25)
   else xp+=g.value*(1+gear[5]*.1)
   g.used=true
  }else if(!g.chest&&!g.heal&&d<41+gear[5]*19){
   const s=Math.min(1,dt*210/d);g.x+=(p.x-g.x)*s;g.y+=(p.y-g.y)*s
  }
 }
 drops=drops.filter(g=>!g.used&&(g.chest||dist(g,p)<1350))
 if(chest||xp>=need)upgrade(chest)
}
