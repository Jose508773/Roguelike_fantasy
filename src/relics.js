'use strict'

const relics=[
 ['Sunbolt','Faster bolts, more damage and extra shots at ranks 3 and 5.'],
 ['Moonsteel','Add an orbiting sword and sharpen every blade.'],
 ['Frostbell','Pulse a wider ring of chilling ice.'],
 ['Stormglass','Lightning strikes another enemy for increased damage.'],
 ['Ember boots','Move faster and leave burning footprints.'],
 ['Lodestone','Pull gems from farther away and gain 10% more XP.'],
 ['Briar heart','Gain 20 max HP, heal 35 and regenerate health.'],
 ['Hourglass','Shorten weapon cooldowns by 8%.'],
 ['Dusk prism'],
 ['Rune raven'],
 ['Aegis seal'],
 ['Thorn mantle'],
 ['Falling star'],
 ['Blood chalice'],
 ['Doom mark']
]
function relicText(id,n){
 switch(id){
  case 8:return 'Fire '+(5+2*n)+' piercing shards in a ring for '+(6+4*n)+' damage each.'
  case 9:return 'Summon a raven that fires for '+(9+5*n)+' damage every '+(.85-.07*n).toFixed(2)+'s before cooldown bonuses.'
  case 10:return 'Block one hit every '+(13-1.6*n).toFixed(1)+' seconds.'
  case 11:return 'When hurt, release a burst of thorns for '+(10+12*n)+' damage within '+(42+7*n)+' pixels.'
  case 12:return 'Call down a meteor for '+(18+14*n)+' damage in a '+(34+n*6)+' pixel radius.'
  case 13:return 'Recover '+n+' HP every 12 kills.'
  case 14:return 'Finish foes below '+(6*n)+'% HP. Deal '+(8*n)+'% bonus damage to bosses.'
  default:return relics[id][1]
 }
}
function upgrade(chest=false){
 sound(420,1400,.36,.045)
 if(!chest){xp-=need;level++;need=5+Math.floor(level*1.6+level*level*.12)}
 const ids=gear.map((_,i)=>i).filter(i=>gear[i]<6),opts=[]
 while(ids.length&&opts.length<3){
  // Keep one upgrade path available as the relic pool expands.
  const owned=ids.filter(i=>gear[i])
  const n=opts.length===0&&owned.length?pick(owned):pick(ids)
  ids.splice(ids.indexOf(n),1)
  opts.push([relics[n][0]+' · '+(gear[n]+1)+'/6</b>'+relicText(n,gear[n]+1)+'<b>',()=>{
   gear[n]++
   if(n===6){p.max+=20;p.hp=Math.min(p.max,p.hp+35)}
   resume()
  }])
 }
 if(opts.length<3)opts.push(['Bloodfruit</b>Heal 40 HP and gain 10 maximum HP.<b>',()=>{p.max+=10;p.hp=Math.min(p.max,p.hp+40);resume()}])
 if(opts.length<3)opts.push(['War rune</b>Increase all weapon damage by 10%.<b>',()=>{p.bonus+=.1;resume()}])
 if(opts.length<3)opts.push(['Wind rune</b>Gain 5 movement speed.<b>',()=>{p.haste+=5;resume()}])
 menu('loot',chest?'Royal treasure':'Level '+level,'Choose a relic • Combat is frozen',opts)
}
function raven(){
 return {x:p.x+Math.cos(t*2)*26,y:p.y-18+Math.sin(t*4)*6}
}
function volley(origin,angle,power,color,pierce){
 shots.push({x:origin.x,y:origin.y,vx:Math.cos(angle)*205,vy:Math.sin(angle)*205,
  end:t+1.1,hit:new Set(),power,color,pierce})
}
function castRelics(target,rate){
 if(gear[8]&&t>=p.prism){
  const count=5+gear[8]*2
  for(let i=0;i<count;i++)volley(p,t+tau*i/count,6+gear[8]*4,'#c993ff',2)
  p.prism=t+2.2*rate
 }
 if(gear[9]&&t>=p.raven){
  const bird=raven()
  volley(bird,Math.atan2(target.y-bird.y,target.x-bird.x),9+gear[9]*5,'#76ffe5',1+Math.floor(gear[9]/2))
  p.raven=t+(.85-gear[9]*.07)*rate
 }
 if(gear[12]&&t>=p.star){
  effect('meteor',target,'#ffbc55',.58,{radius:34+gear[12]*6})
  p.star=t+2.6*rate
 }
}
