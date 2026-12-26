'use strict'

const $=id=>document.getElementById(id), board=document.querySelector('canvas'), c=board.getContext('2d')
const rand=n=>Math.floor(Math.random()*n), pick=a=>a[rand(a.length)]
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const tau=Math.PI*2,keys=new Set()
let p,mobs,drops,shots,particles,t,mode,spawn,bossAt,kills,level,xp,need,gear,stick,choices,toast,until,walk
