'use strict'

// All sheets are separate editable PNGs. Each frame has a bottom-center pivot.
const regions = new Map()
const sheets = {
 hero: [24, 24, 4, ["knight","windup","lunge","sword","stride0","stride1","stride2","stride3"]],
 foes: [24, 24, 5, ["slime","land","hop","wisp","brood","batUp","bat","batDown","spider","reaper","hound","houndLeap","golem","golemStep","king","hexer","hexCast","kingRage","raven","feather"]],
 loot: [16, 16, 4, ["chest","flask","gem","crystal","blade","shroom","star","cinder"]],
 relics: [16, 16, 5, ["sun","moon","frost","storm","boot","magnet","heart","hour","prism","bird","shield","thorn","meteor","cup","skull"]],
 forest: [32, 48, 5, ['pine','lilac','ember','frostpine','obelisk']]
}
async function loadArt(){
 await Promise.all(Object.entries(sheets).map(async ([name,[w,h,columns,frames]])=>{
  const sheet=new Image()
  sheet.src='assets/'+name+'.png'
  await sheet.decode()
  if(sheet.naturalWidth!==columns*w||sheet.naturalHeight!==Math.ceil(frames.length/columns)*h)
   throw Error('Unexpected dimensions for '+name)
  const white=document.createElement('canvas')
  white.width=sheet.width;white.height=sheet.height
  const brush=white.getContext('2d')
  brush.drawImage(sheet,0,0)
  brush.globalCompositeOperation='source-in'
  brush.fillStyle='white'
  brush.fillRect(0,0,white.width,white.height)
  frames.forEach((key,i)=>regions.set(key,{sheet,white,w,h,x:i%columns*w,y:Math.floor(i/columns)*h}))
 }))
 c.imageSmoothingEnabled=false
}
function sprite(name,x,y,z=1,flash=false){
 const f=regions.get(name)
 c.drawImage(flash?f.white:f.sheet,f.x,f.y,f.w,f.h,
  Math.round(x-f.w*z/2),Math.round(y-(f.h-1)*z),f.w*z,f.h*z)
}
function relicIcon(n){
 if(n<0)return '✦'
 return '<i class="relic" style="background-position:'+n%5*25+'% '+Math.floor(n/5)*50+'%"></i>'
}
