import {sizes,labels,rect,overlaps,footprint,preview,placementError,solid,rad,obstacles,transfer,fitLivingRug,preset} from './layout.js'
import {livingRoom} from './living-room.js'

// Metres, with the back of each bed and TV pointing north at zero degrees.
const home=key=>sizes[key].slice(0,2)
function studio(name,bed,tank,nightstand,sofa,table,console,desk,palm,sprout,fern,wardrobe=home('wardrobe')){
  function fit(key,pose){
    const [x,y,a=0]=pose
    const [,,w,d]=sizes[key],c=Math.abs(Math.cos(rad(a))),s=Math.abs(Math.sin(rad(a)))
    const halfX=(w*c+d*s)/2,halfY=(d*c+w*s)/2
    return [x===null?null:Math.max(livingRoom.west+halfX+.005,Math.min(livingRoom.east-halfX-.005,x)),
      Math.max(livingRoom.south+halfY+.005,Math.min(livingRoom.north-halfY-.005,y)),a]
  }
  bed=fit('bed',bed);tank=fit('tank',tank);nightstand=fit('nightstand',nightstand)
  sofa=fit('sofa',sofa);table=fit('table',table);console=fit('console',console)
  desk=fit('desk',desk);palm=fit('palm',palm);sprout=fit('sprout',sprout);fern=fit('fern',fern)
  wardrobe=fit('wardrobe',wardrobe)
  const [x,y,a=0]=desk
  const deskChair=[x-.67*Math.sin(rad(a)),y+.67*Math.cos(rad(a)),a]
  const rug=[(sofa[0]+console[0])/2,(sofa[1]+console[1])/2,sofa[2]||0]
  return {name,poses:{bed,tank,nightstand,sofa,table,console,desk,deskChair,palm,sprout,fern,wardrobe,rug,pendant:table}}
}
function bedroom(name,single,study,plant){
  const [x,y,a=0]=study
  return {name,poses:{single,study,studyChair:[x-.531*Math.sin(rad(a)),y+.531*Math.cos(rad(a)),a],plant}}
}
const right=[home('bed'),home('tank'),home('nightstand')]
const left=[[6.66,4.89],[6.45,3.46],[7.78,5.8]]
const east=[[9.42,5.08,270],[7.9,5,90],[10.31,3.93]]
const west=[[6.87,5.08,90],[8.28,5.03,90],[5.94,3.94]]
const south=[[9.61,2.94,180],[9.66,4.36,180],[8.35,2.02]]
const northTV=[[6.5,3.98],[6.48,4.97],[6.5,5.89]]
const westTV=[[7.34,4.61,90],[6.61,4.61],[5.86,4.61,90]]
const eastTV=[[8.94,4.53,270],[9.69,4.53],[10.41,4.53,270]]
const corner=[home('desk'),home('palm'),home('sprout'),home('fern')]
export const ideas=[
  [
    studio('Garden lounge',...right,...northTV,...corner),
    studio('Cinema wall',...right,...westTV,...corner),
    studio('Sofa by the print',...right,[6.55,5.59,180],[6.55,4.58],[6.55,3.68,180],...corner.slice(0,3),[7.41,4.68]),
    studio('Window pillow',...east,...northTV,[10.17,2.98,90],[8.76,3.39],[9.16,3.53],[7.4,5.81]),
    studio('Reading corner',...east,[7.3,4.61,90],...westTV.slice(1),home('desk'),[10.29,3.41],[9.75,3.48],[6.05,5.72]),
    studio('Quiet alcove',...left,...eastTV,home('desk'),[10.2,5.73],[9.84,5.79],[7.72,3.69]),
    studio('Window lounge',...left,[9.39,3.65],[9.4,4.71],[9.3,5.89],[9.95,2.17],[10.29,5.63],[10.21,5.21],[8.29,5.84]),
    studio('Library nook',...west,...eastTV,home('desk'),[10.23,5.74],[9.75,5.76],[7.43,3.61]),
    studio('Sunrise desk',...south,...northTV,[9.94,5.64,180],[7.9,2.22],[7.5,2.13],[6.1,3.29],[8.1,5.60,180]),
    studio('Open center',...south,...westTV,[7.35,2.17],[10.24,5.68],[10.02,5.32],[6.03,5.81],[8.80,5.60,180]),
    studio('Bath wall · side',[null,4.89],[6.45,3.46],[7.78,5.8],[9.22,5.59,180],[9.25,4.58],[9.25,3.54,180],[9.95,2.17],[10.29,5.63],[10.21,5.21],[8.19,5.84]),
    studio('Bath wall · head',[null,4.95,90],[8.28,5.03,90],[5.94,3.74],...eastTV,home('desk'),[10.23,5.74],[9.75,5.76],[7.43,3.61])
  ],
  [
    bedroom('Garden study',[.78,4.16],[2.84,4.79,90],[.48,5.7]),
    bedroom('Bed by the window',[.79,4.96],[2.36,3.24],[2.86,5.7]),
    bedroom('North study',[.77,4.16],[2.45,5.75,180],[.52,5.74]),
    bedroom('Window desk',[2.37,4.97],[.36,4.46,270],[.56,5.72]),
    bedroom('Twin corners',[2.25,4.03,180],[.65,5.75,180],[2.81,5.7]),
    bedroom('Long gallery',[1.18,5.35,90],[1.26,3.24],[2.89,5.7]),
    bedroom('Reading bay',[1.94,5.35,270],[.36,3.86,270],[.38,5.59]),
    bedroom('South daybed',[1.23,3.64,90],[2.48,5.75,180],[.5,5.66]),
    bedroom('Study alcove',[1.91,3.65,270],[.36,5.21,270],[2.89,5.69]),
    bedroom('Soft divider',[1.91,4.52,180],[.36,4.36,270],[2.89,5.7])
  ]
]
const defaultLivingRoom=ideas[0].find(idea=>idea.name==='Window lounge')
const baseFurnishings={
  makeup:{x:8.54,y:5.74},pouffe:{x:8.53,y:5.64},
  privacy:{colors:{'Wall paint':'#c2adb2'}},
  bed:{x:6.73,y:4.36,a:90,i:25,colors:{'Bed blanket':'#f4e3c4','Bed throw':'#8a6547',
    'Bed stand':'#8a6547','Olive cord':'#8a6547','Bed pillow':'#f4e3c4'}},
  wardrobe:{x:6.78,y:5.62,a:180},tank:{x:7.93,y:4.42,a:90},
  sofa:{x:9.37,y:4.02,a:180,colors:{'Couch blanket':'#91693b','Olive cord':'#452f16',
    'Couch pillow 1':'#f2eade','Couch pillow 2':'#f2eade'}},
  table:{x:9.43,y:2.95},rug:{x:9.38,y:3.09},
  single:{i:1,colors:{'Bed blanket':'#dfeaec','Olive cord':'#b7b7a9','Bed linen':'#f2eade',
    'Bed throw':'#dfeaec','Bed pillow':'#f2eade','Bed stand':'#b7b7a9'}},
  study:{x:.61,y:3.23},desk:{x:9.77,y:5.65,a:180},
  deskChair:{x:9.71,y:5,a:180,colors:{'Olive cord':'#f2eade'}},
  studyChair:{x:.64,y:3.75,i:1,colors:{'Olive cord':'#9c8d73'}},
  leftChair:{i:1,colors:{'American walnut':'#181744','Olive cord':'#181744'}},
  rightChair:{i:1,colors:{'American walnut':'#181744','Olive cord':'#181744'}},
  runner:{colors:{Clay:'#e1d4bc'}},nightstand:{x:10.17,y:2},console:{x:9.42,y:1.98,a:180},
  plant:{x:1.58,y:3.19},fern:{x:10.24,y:4.04},palm:{x:.4,y:5.68},sprout:{x:8.72,y:1.95},
  botanical:{x:8.53,y:6.01},print:{x:.98,y:5.9,colors:{'American walnut':'#f2eade'}},
  bedShelf:{x:2.31,y:5.86,colors:{Details:'#f2eade'}},
  shelf:{x:8.17,y:1.98,a:180},sill:{x:9.67,y:5.93},board:{stored:true},
  painting1:{x:8.146,y:6.012,a:0},painting2:{x:6.05,y:6.012,a:0},
  painting3:{x:2.34,y:5.95,a:0},  painting4:{x:8.55,y:6.012,a:0},
  painting5:{x:2.82,y:2.897,a:180},painting6:{x:2.82,y:5.95,a:0},
  painting7:{x:.18,y:4.506,a:90},
  cabinets:{colors:{'Lichen plaster':'#fffef5'}},cooktop:{colors:{'Apartment - cooktop glass':'#2f3032'}}
}
export const bounds=[[livingRoom.west,livingRoom.south,livingRoom.east,livingRoom.north],[.06,2.947,4.246,6.055]]

// Flood from the bedroom door using the same 34 cm footprint as Walk.
function blockedRoute(room,items,blocks,area){
  const remaining=new Set(room?['studyChair','single','builtIn']:['deskChair','bed','wardrobe','sofa','tank'])
  const barriers=[...blocks,...obstacles(items)].filter(t=>overlaps(t,area))
  const queue=room?[[3.91,3.16]]:[[livingRoom.west+.204,(livingRoom.doorSouth+livingRoom.doorNorth)/2]]
  const seen=new Set()
  for(const [x,y] of queue){
    const id=Math.round(x*10)*100+Math.round(y*10)
    if(seen.has(id)) continue
    seen.add(id)
    if(Math.abs(x-area.x)>area.w/2-.17||Math.abs(y-area.y)>area.d/2-.17) continue
    const player={x,y,a:0,w:.34,d:.34}
    if(barriers.some(t=>overlaps(player,t))) continue
    const reach={...player,w:.58,d:.58}
    for(const k of remaining) if(footprint(k,items[k]).some(t=>overlaps(reach,t))) remaining.delete(k)
    if(!remaining.size) return ''
    queue.push([x+.1,y],[x-.1,y],[x,y+.1],[x,y-.1])
  }
  return `No clear path to ${labels[remaining.values().next().value]}`
}

export function arrange(room,idea,items,blocks,walls){
  const area=rect(bounds[room])
  const keys=Object.keys(idea.poses)
  const recall=[]
  for(const key of keys){
    const t=items[key]
    if(t.stored||!overlaps(area,t)) recall.push(labels[key])
    const [x,y,a=0]=idea.poses[key]
    // A null X anchors the bed to the shared bathroom wall, even after resizing.
    const next={...t,x:x??bounds[0][0]+(a===90?t.d:t.w)/2,y,a,stored:false}
    items=preview(items,key,key==='rug'?fitLivingRug(next):next)
  }
  if(!room&&(items.tv.parent!=='console'||items.tv.stored)){
    recall.push(labels.tv)
    items=preview(items,'tv',transfer('tv',{...items.tv,stored:false},'console',items))
    keys.push('tv')
  }
  for(const key of keys){
    const error=placementError(key,items,blocks,walls)
    if(error) return {items,error:`${labels[key]}: ${error}`}
  }
  const access=room?rect([3.12,3.02,3.76,5.89]):rect([
    livingRoom.west+.004,livingRoom.doorSouth+.17,livingRoom.west+1.034,livingRoom.doorNorth-.17])
  for(const [key,t] of Object.entries(items)){
    if(solid(key,t)&&footprint(key,t).some(p=>overlaps(p,access))) return {items,error:`${labels[key]} blocks access`}
  }
  return {items,recall,error:blockedRoute(room,items,blocks,area)}
}

export function startingDesign(style,blocks,walls,night=false){
  const design=preset(style,night)
  if(!defaultLivingRoom) throw new Error('Missing default living-room layout')
  const layout=arrange(0,defaultLivingRoom,design.items,blocks,walls)
  if(layout.error) throw new Error(`Default main-room layout: ${layout.error}`)
  let items=layout.items
  for(const [key,changes] of Object.entries(baseFurnishings)){
    const {i,colors,...pose}=changes
    const next={...items[key],...pose,...(i!==undefined&&style===0?{i}:{}),
      ...(colors?{colors:{...colors}}:{})}
    items=preview(items,key,next)
  }
  return {...design,items}
}
