// Native pivots and contact footprints in metres; soft goods and foliage overhang.
import {livingRoom} from './living-room.js'

export const rooms={
  'Living room':{
    bed:'Double bed',wardrobe:'Corner wardrobe',wardrobeExtension:'Wardrobe extension',
    tank:'Aquarium & stand',nightstand:'Bedside table',
    bedLamp:'Bedside lamp',wardrobePlant:'Wardrobe plant',sofa:'Sofa',table:'Coffee table',rug:'Deep-pile rug',
    binA:'Canvas bin · center',binB:'Canvas bin · left',knitsA:'Folded knits · center',
    knitsB:'Folded knits · left',wardrobeBooks:'Wardrobe books',makeup:'Makeup table',
    pouffe:'Makeup pouffe',
    tableBooks:'Coffee table books',tablePlant:'Tiny fern',tableCup:'Coffee cup',console:'Media console',
    tv:'Television',consoleBooks:'Console books',opal:'Opal lamp',fern:'Floor fern',pendant:'Rattan pendant',
    desk:'Window desk',deskChair:'Window chair',deskBooks:'Desk books',deskLaptop:'Laptop',deskPlant:'Desk plant',
    deskLamp:'Reading light',deskCup:'Desk cup',board:'Pinboard',palm:'Tall palm',sprout:'Small palm',
    curtains:'Curtains & rail',botanical:'Botanical print',poster:'Abstract poster',shelf:'Media shelf',
    ivy:'Trailing ivy',shelfBooks:'Shelf books',shelfPlant:'Shelf plant',spines:'Standing books',
    sill:'Window shelf',vine:'Hanging vine',sillBooks:'Window books',pothos:'Golden pothos',
    painting1:'Forest lake painting',painting2:'Abstract portrait',
    painting4:'Colorful park painting'
  },
  Bedroom:{
    single:'Single bed',study:'Writing desk',studyChair:'Writing chair',studyLaptop:'Study laptop',
    studyBooks:'Study books',studyPlant:'Study plant',plant:'Rubber tree',print:'Leaf print',
    bedShelf:'Floating shelves',builtIn:'Fitted wardrobe',
    painting3:'Gold neutral abstract',painting5:'Subdued horizon',
    painting6:'Warm abstract pair',painting7:'Blue textured abstract'
  },
  Kitchen:{
    dining:'Dining table',leftChair:'Left café chair',rightChair:'Right café chair',diningCup:'Breakfast cup',
    diningPlant:'Breakfast plant',shade:'Café pendant',fridge:'Fridge',freezer:'Freezer',
    chopping:'Cutting board',kitchenCup:'Kitchen cup',herbs:'Kitchen herbs',jar1:'Tea jar',jar2:'Coffee jar',
    jar3:'Sugar jar',cabinets:'Base cabinets',upper:'Upper cabinets',oven:'Oven',sink:'Sink',cooktop:'Hob'
  },
  Hall:{runner:'Entry runner',mirror:'Round mirror',ledge:'Key shelf',hallPlant:'Hall plant',dish:'Key dish'},
  Bathroom:{washer:'Washing machine',vanity:'Vanity',bathMirror:'Mirror cabinet',toilet:'Toilet',shower:'Shower'},
  Walls:{
    studioNorth:'Living room · north',eastWall:'Living room · window',studioSouth:'Living room · south',privacy:'Living room · partition',
    smallNorth:'Bedroom · north',smallWest:'Bedroom · window',smallSouth:'Bedroom · south',
    bathNorth:'Bath · north',bathWest:'Bath · west',bathDoor:'Bath · entrance',
    kitchenWest:'Kitchen · window',kitchenNorth:'Kitchen · north',kitchenEast:'Kitchen · return',
    entry:'Entrance wall',hallEast:'Hall · east',hallWest:'Hall · west',cupboard:'Storage return'
  }
}
export const labels=Object.assign({},...Object.values(rooms))
export const fixed=new Set(['dining','builtIn','cabinets','upper','oven','sink','cooktop','vanity','bathMirror','toilet','shower',...Object.keys(rooms.Walls)])
export const sizes={
  makeup:[12.8,1,1,.42],
  pouffe:[12.8,1.55,.52,.52],
  studioNorth:[8.146,6.115,5,.12],eastWall:[10.645,3.91,.12,4.41],studioSouth:[7.684,1.704,5.92,.12],
  privacy:[5.646,3.94,.1,4.35],smallNorth:[2.148,6.115,4.296,.12],smallWest:[0,4.506,.12,3.218],
  smallSouth:[2.178,2.897,4.236,.1],bathNorth:[4.971,6.115,1.35,.12],bathWest:[4.296,4.506,.1,3.218],
  bathDoor:[4.971,2.897,1.35,.1],kitchenWest:[0,1.449,.12,2.898],kitchenNorth:[1.788,2.791,3.456,.1],
  kitchenEast:[2.521,2.4,.1,.78],entry:[2.361,0,4.722,.12],hallEast:[4.723,.852,.12,1.704],
  hallWest:[3.515,1.44,.1,2.68],cupboard:[3.018,2.01,.994,.1],
  bed:[8.846,4.89,1.6,2],wardrobe:[7.71,2.255,1.52,.97],
  wardrobeExtension:[12.8,3,.7,.6],tank:[8.59,3.47,.95,.40],
  sofa:[6.496,3.98,1.41,.76],table:[6.48,4.965,.59,.59],rug:[6.74,4.65,2,2.45],
  single:[2.34,4.99,1.28,2.07],study:[.734,3.238,1.05,.52],desk:[10.037,2.034,1.05,.52],
  deskChair:[10.037,2.565,.48,.46],studyChair:[.734,3.769,.48,.46],
  dining:[.917,.755,.78,1.39],leftChair:[.322,.754,.4,.4],rightChair:[1.514,.754,.4,.4],
  runner:[4.114,1.268,.722,2.166],nightstand:[7.76,5.78,.33,.33],console:[6.496,5.89,1.1,.29],
  plant:[.517,5.588,.4,.4],fern:[7.335,5.805,.28,.28],palm:[10.104,5.67,.44,.44],sprout:[10.02,5.25,.2,.2],
  fridge:[2.688,.37,.498,.62],freezer:[3.206,.37,.498,.62],washer:[5.3795,5.3515,.433,.689],
  // Wall and ceiling fittings retain their original installation heights.
  pendant:[6.5,4.94,.52,.52,1.86],shade:[.917,.755,.37,.37,1.63],
  curtains:[10.42,3.95,.14,3.32,.043],poster:[5.734,4.57,.05,.556,1.06],
  botanical:[8.846,6.012,.57,.05,1.4],print:[2.34,6.012,.564,.05,1.16],
  bedShelf:[2.34,5.94,1.20,.22,1.25],
  shelf:[6.52,5.94,1.33,.207,1.621],sill:[9.936,5.94,.766,.207,1.84],
  board:[10.02,1.80,.785,.06,1.158],mirror:[4.628,1.084,.05,.56,1.31],ledge:[4.579,1.085,.16,.703,.96],
  painting1:[8.146,6.012,.72,.06,1.50],painting2:[6.05,6.012,.68,.06,1.50],
  painting3:[2.34,5.95,.72,.06,1.48],  painting4:[8.55,6.012,1.15,.06,1.24],
  painting5:[2.82,2.897,1.05,.06,1.36],painting6:[2.82,5.95,1.12,.06,1.50],
  painting7:[.18,4.506,.76,.06,1.46],
  cabinets:[1.29,2.45,2.42,.58],upper:[1.29,2.56,2.42,.34,1.57],builtIn:[4.03,4.74,.52,2.32],
  oven:[1.61,2.43,.58,.6],sink:[.99,2.47,.52,.44,.9],cooktop:[1.6,2.45,.58,.48,.9],
  vanity:[4.54,4.21,.39,.56],bathMirror:[4.42,4.21,.16,.58,1.17],
  toilet:[4.64,3.37,.59,.33],shower:[4.74,5.65,.78,.81]
}
// Surface height, in the same coordinate system as the export.
export const surfaces={desk:.775,study:.775,dining:.766,table:.369,console:.475,nightstand:.67,
  shelf:1.661,sill:1.88,ledge:.996,cabinets:.9,wardrobe:1.691}
export function canOverlapFurniture(a,b){
  return (a==='pouffe'&&b==='makeup')||(b==='pouffe'&&a==='makeup')||
    (a==='deskChair'&&b==='desk')||(b==='deskChair'&&a==='desk')
}
const attachments={
  deskLamp:['desk',9.625,1.856,.05,.05],deskCup:['desk',10.32,2.158,.1,.1],
  tableCup:['table',6.614,4.81,.1,.1],tableBooks:['table',6.39,4.94,.19,.125],
  tablePlant:['table',6.6,5.02,.085,.085],bedLamp:['nightstand',7.76,5.78,.18,.18],
  tv:['console',6.496,5.974,.98,.06,.61],consoleBooks:['console',6.19,5.886,.19,.125],
  opal:['consoleBooks',6.169,5.841,.06,.06,.584],wardrobePlant:['wardrobe',7.72,1.95,.12,.12],
  binA:['wardrobe',7.72,1.974,.414,.285,.9515],binB:['wardrobe',8.22,1.974,.414,.285,.9515],
  knitsA:['wardrobe',7.72,1.98,.356,.274,1.321],knitsB:['wardrobe',8.22,1.98,.356,.274,1.691],
  wardrobeBooks:['wardrobe',8.22,2.005,.19,.125,1.321],
  ivy:['shelf',6.094,5.92,.12,.12],shelfBooks:['shelf',6.577,5.927,.19,.125],
  spines:['shelf',6.386,5.918,.19,.14],shelfPlant:['shelf',6.932,5.92,.104,.104],
  vine:['sill',9.691,5.92,.12,.12],sillBooks:['sill',9.993,5.927,.19,.125],
  pothos:['sill',10.173,5.92,.104,.104],diningPlant:['dining',.862,.673,.13,.13],
  diningCup:['dining',1.115,.889,.1,.1],herbs:['cabinets',.421,2.448,.19,.19],
  chopping:['cabinets',2.202,2.48,.38,.29],kitchenCup:['chopping',2.154,2.42,.1,.1,.934],
  hallPlant:['ledge',4.578,1.263,.11,.11],dish:['ledge',4.576,.918,.133,.133]
}
for(let i=0;i<3;i++) attachments['jar'+(i+1)]=['cabinets',.674,2.59-i*.122,.104,.104]
for(const key of ['study','desk']){
  const [x,y]=sizes[key]
  attachments[key+'Laptop']=[key,x,y,.31,.25]
  attachments[key+'Books']=[key,x-.317,y,.19,.125]
  attachments[key+'Plant']=[key,x+.378,y-.08,.11,.11]
}
for(const [key,[parent,x,y,w,d,z=surfaces[parent]]] of Object.entries(attachments)) sizes[key]=[x,y,w,d,z]
// Mesh origins in the original export stay fixed when measured furniture replaces it.
export const nativeSizes={...sizes}
const wardrobeHeight=z=>.012+(z-.012)*2/2.1
surfaces.wardrobe=wardrobeHeight(surfaces.wardrobe)
sizes.wardrobe=[7.85,2.27,2.10,.85]
sizes.desk=[9.75,2.24,1.20,.80]
sizes.deskChair=[9.75,2.91,.48,.46]
sizes.curtains=[livingRoom.east-.165,(livingRoom.windowSouth+livingRoom.windowNorth)/2,.14,3.32,.043]
sizes.board=[9.98,livingRoom.south+.036,.785,.06,1.158]
for(const [key,[parent]] of Object.entries(attachments)){
  const [x,y,...rest]=sizes[key]
  if(parent==='wardrobe') sizes[key]=[x>8?7.05:7.55,2.02,rest[0],rest[1],wardrobeHeight(rest[2])]
  if(parent==='desk') sizes[key]=[9.75+(x-10.037)*1.2/1.05,2.24+(y-2.034)*.8/.52,...rest]
}
export const limits={
  bed:[120,220,180,250],single:[80,155,170,230],wardrobe:[110,225,70,120],
  wardrobeExtension:[70,70,60,60],
  sofa:[90,230,55,110],table:[40,115,40,100],rug:[60,320,60,400],runner:[45,145,90,350],
  desk:[85,190,45,85],study:[85,190,45,85],console:[100,195,25,60],
  nightstand:[26,65,26,65],shelf:[110,190,18,35],bedShelf:[60,180,18,30],sill:[65,125,18,35],
  pouffe:[40,70,40,70],
  painting1:[45,150,5,10],painting2:[45,110,5,10],painting3:[45,120,5,10],
  painting4:[70,180,5,10],painting5:[70,170,5,10],painting6:[70,160,5,10],painting7:[45,130,5,10]
}
export const flat=k=>k==='rug'||k==='runner'
export const overhead=k=>k==='shade'||k==='pendant'
export const mounted=k=>['bedShelf','shelf','sill','poster','botanical','print','board','ledge','mirror','curtains',
  'painting1','painting2','painting3','painting4','painting5','painting6','painting7'].includes(k)
export const decor=k=>!!attachments[k]
export const solid=(k,t)=>k==='dining'||(!t.stored&&!fixed.has(k)&&!flat(k)&&!mounted(k)&&!overhead(k)&&!t.parent)
export function storedBy(k,items){
  while(k){
    if(items[k].stored) return k
    k=items[k].parent
  }
  return ''
}
export const variants=k=>['bed','sofa','table','single','desk','study','plant','bedShelf'].includes(k)||k.endsWith('Chair')
export const rad=a=>a*Math.PI/180
export function preset(style,night=false){
  const items={}
  for(const [key,[x,y,w,d,z=0]] of Object.entries(sizes)){
    items[key]={x,y,w,d,z,a:key==='painting7'?90:key==='painting5'?180:0,
      i:variants(key)?style:0,parent:attachments[key]?.[0]||'',colors:{},stored:false}
  }
  return {version:6,style,finish:0,palette:style%4,night,time:night?1260:720,items}
}
function rotate(x,y,a){
  const c=Math.cos(rad(a)),s=Math.sin(rad(a))
  return [x*c-y*s,x*s+y*c]
}
export function local(p,base){
  return rotate(p.x-base.x,p.y-base.y,-base.a)
}
// Transform child positions but keep the physical size of cups, books and lamps.
export function preview(items,key,next){
  const result={...items}
  function move(k,t){
    const original=items[k]
    result[k]=t
    for(const [id,obj] of Object.entries(items)) if(obj.parent===k){
      const [u,v]=local(obj,original)
      const [dx,dy]=rotate(u*t.w/original.w,v*t.d/original.d,t.a)
      move(id,{...obj,x:t.x+dx,y:t.y+dy,z:obj.z+t.z-original.z,a:(obj.a+t.a-original.a+360)%360})
    }
  }
  move(key,next)
  return result
}
export function rect([x,y,X,Y]){
  return {x:(x+X)/2,y:(y+Y)/2,w:X-x,d:Y-y,a:0}
}
export function corners(t){
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{
    const [x,y]=rotate(u*t.w/2,v*t.d/2,t.a)
    return {x:x+t.x,y:y+t.y}
  })
}
export function footprint(k,t){
  if(k==='dining'){
    // Bound the semicircular end with narrow strips for both walking and placement.
    const r=t.w/2,step=r/12
    const parts=[{...t,y:t.y-r/2,d:t.d-r}]
    for(let i=0;i<12;i++) parts.push({...t,y:t.y+t.d/2-r+(i+.5)*step,
      w:2*Math.sqrt(r*r-(i*step)**2),d:step})
    return parts
  }
  if(k!=='wardrobe') return [t]
  return [[0,-.25/.85,1,.35/.85],[.75/2.1,.175/.85,.60/2.1,.50/.85]].map(([u,v,w,d])=>{
    const [x,y]=rotate(u*t.w,v*t.d,t.a)
    return {...t,x:t.x+x,y:t.y+y,w:t.w*w,d:t.d*d}
  })
}
// Separating axis test: test both local axes of each oriented footprint.
export function overlaps(p,q,gap=.002){
  function separates(a,b){
    const [x,y]=local(b,a)
    const c=Math.abs(Math.cos(rad(a.a-b.a))),s=Math.abs(Math.sin(rad(a.a-b.a)))
    return Math.abs(x)+gap>=(a.w+b.w*c+b.d*s)/2 || Math.abs(y)+gap>=(a.d+b.w*s+b.d*c)/2
  }
  return !separates(p,q)&&!separates(q,p)
}
export const staging=rect([11,0,14.6,6.1])
export const staged=t=>t.x>=staging.x-staging.w/2
export function inside(t){
  return corners(t).every(({x,y})=>x>=.059&&y>=.059&&x<=10.586&&y<=6.056)&&
    !overlaps(t,rect([4.663,0,10.71,1.764]))&&
    corners(t).every(({x,y})=>x<livingRoom.west||(x<=livingRoom.east&&y>=livingRoom.south))
}
export const clearances=[[livingRoom.west-.016,livingRoom.doorSouth,livingRoom.west+.894,livingRoom.doorNorth],
  [3.63,2.94,4.24,3.54],[3.43,.74,3.7,1.36],
  [3.65,.06,4.54,2.94],[4.54,1.87,5.69,2.78],[4.7,2.78,5.44,3.19]].map(rect)
export function obstacles(items){
  return Object.entries(items).flatMap(([k,t])=>solid(k,t)?footprint(k,t):[])
}

export function surfaceOptions(k){
  const home=attachments[k][0]
  return [...new Set([home,'desk','study','table','dining','console','nightstand','shelf','sill','ledge','cabinets',''])]
}
export function transfer(key,t,parent,items){
  const base=items[parent]
  const home=attachments[key]
  const z=parent===home[0]?sizes[key][4]+base.z-(sizes[parent][4]||0):
    parent?surfaces[parent]:.013
  const next={...t,parent,z}
  if(base){
    const [u,v]=parent===home[0]?[sizes[key][0]-sizes[parent][0],sizes[key][1]-sizes[parent][1]]:[0,0]
    const [x,y]=rotate(u,v,base.a)
    Object.assign(next,{x:base.x+x,y:base.y+y,a:base.a})
  }
  return next
}

export function placementError(key,items,blocks,walls){
  const t=items[key]
  if(fixed.has(key)||t.stored) return ''
  if(t.parent){
    if(storedBy(t.parent,items)) return 'Bring back the supporting piece first'
    const base=items[t.parent]
    const [u,v]=local(t,base)
    const margin=Math.min(t.w,t.d)*.33
    if(t.parent==='dining'&&Math.hypot(u,Math.max(0,v-base.d/2+base.w/2))+margin>base.w/2)
      return 'Keep on the rounded tabletop'
    if(Math.abs(u)+margin>base.w/2+.01||Math.abs(v)+margin>base.d/2+.01)
      return `Keep on ${labels[t.parent]} or change “Place on”`
    if(t.parent==='cabinets' && ['sink','cooktop'].some(k=>overlaps(t,items[k])))
      return 'Keep the sink and hob clear'
    if(t.parent==='wardrobe' && (v+margin>-.075*base.d/.85||u+margin>.45*base.w/2.1))
      return 'Keep on the open wardrobe shelf'
    for(const [k,other] of Object.entries(items)){
      if(k!==key&&!other.stored&&other.parent===t.parent&&Math.abs(t.z-other.z)<.05&&overlaps(t,other,.012))
        return `Overlaps ${labels[k]}`
    }
    return ''
  }

  if(staged(t)){
    if(!corners(t).every(p=>Math.abs(p.x-staging.x)<=staging.w/2+.001&&Math.abs(p.y-staging.y)<=staging.d/2+.001))
      return 'Fit the whole piece on the staging mat'
    for(const [k,other] of Object.entries(items)){
      if(k!==key&&!other.stored&&!other.parent&&staged(other)&&overlaps(t,other)&&!canOverlapFurniture(key,k))
        return `Overlaps ${labels[k]}`
    }
    return ''
  }
  if(!inside(t)) return 'Place inside the apartment or on the staging mat'
  const shape=footprint(key,t)
  if(!mounted(key)&&shape.some(p=>walls.some(b=>overlaps(p,b)))) return 'Too close to a wall'
  if(mounted(key)){
    if(!walls.some(b=>overlaps({...t,w:t.w+.36,d:t.d+.36},b))) return 'Place next to a wall'
    return ''
  }
  if(flat(key)||overhead(key)) return ''
  if(shape.some(p=>blocks.some(b=>overlaps(p,b)))) return 'Blocked by a fixed fixture'
  if(shape.some(p=>clearances.some(b=>overlaps(p,b)))) return 'Leave the doorway and hall clear'
  for(const [k,other] of Object.entries(items)){
    if(k===key||!solid(k,other)||canOverlapFurniture(key,k)) continue
    // Seats can slide slightly beneath the dining top.
    const tuck=[k,key].includes('dining')&&[k,key].some(id=>id.endsWith('Chair'))
    if(shape.some(p=>footprint(k,other).some(b=>overlaps(p,b,tuck?.04:.002)))) return `Overlaps ${labels[k]}`
  }
  return ''
}

// Search outward in 5 cm increments, only when the user requests a correction.
export function nearby(key,items,blocks,walls){
  const item=items[key]
  for(let r=1;r<=16;r++){
    let best,dist=Infinity
    for(let i=-r;i<=r;i++) for(let j=-r;j<=r;j++){
      if(Math.max(Math.abs(i),Math.abs(j))!==r||i*i+j*j>=dist) continue
      const t={...item,x:item.x+i*.05,y:item.y+j*.05}
      const candidate={...items,[key]:t}
      if(!placementError(key,candidate,blocks,walls)){
        best=t
        dist=i*i+j*j
      }
    }
    if(best) return best
  }
}

export function fitLivingRug(t){
  const c=Math.abs(Math.cos(rad(t.a))),s=Math.abs(Math.sin(rad(t.a)))
  const x=(t.w*c+t.d*s)/2,y=(t.d*c+t.w*s)/2
  return {...t,x:Math.max(livingRoom.west+.034+x,Math.min(livingRoom.east-.035-x,t.x)),
    y:Math.max(livingRoom.south+.036+y,Math.min(livingRoom.north-.035-y,t.y))}
}
function upgradeRug(t){
  const color=t.colors.Clay??Object.values(t.colors)[0]
  const rug={...t,i:0,colors:color?{Pile:color}:{}}
  if(t.w!==1.56||t.d!==1.98) return rug
  const enlarged={...rug,w:sizes.rug[2],d:sizes.rug[3]}
  if(t.x>5.696&&t.x<10.586) return fitLivingRug(enlarged)
  return inside(enlarged)?enlarged:rug
}
export function restoreDesign(saved){
    const validIndex=n=>Number.isInteger(n)&&n>=0&&n<24
    const validItemIndex=(key,n)=>validIndex(n)||(['bed','single'].includes(key)&&Number.isInteger(n)&&n>=24&&n<=27)
    if(!validIndex(saved.style)||typeof saved.night!=='boolean') throw Error('Unknown design')
    const result=preset(saved.style,saved.night)
    if(saved.time!==undefined){
      if(!Number.isInteger(saved.time)||saved.time<0||saved.time>=1440) throw Error('Invalid time')
      result.time=saved.time
    }
    if(saved.finish!==undefined){
      if(!validIndex(saved.finish)) throw Error('Invalid finish')
      result.finish=saved.finish
    }
    if(saved.version===undefined){
      // v1 stored quarter turns about a shared desk/chair or dining-set pivot.
      for(const key of ['sofa','table','rug','single','desk','study','dining','plant']){
        const {x,y,i,r}=saved.items[key]
        if(![0,1,2,3].includes(r)||!validIndex(i)||!Number.isFinite(x)||!Number.isFinite(y)) throw Error('Invalid legacy item')
        const base=result.items[key]
        const cy=key==='desk'?2.284:key==='study'?3.49:base.y
        const linked=key==='dining'?['leftChair','rightChair']:['desk','study'].includes(key)?[key+'Chair']:[]
        for(const id of key==='dining'?linked:[key,...linked]){
          const item=result.items[id]
          const [dx,dy]=rotate(item.x-base.x,item.y-cy,r*90)
          const next={...item,x:x+dx,y:y+dy,a:r*90,i}
          result.items=preview(result.items,id,id==='rug'?upgradeRug({...next,w:1.56,d:1.98}):next)
        }
      }
      return result
    }
    if(![2,3,4,5,6].includes(saved.version)) throw Error('Unknown version')
    if(saved.palette!==undefined){
      if(![0,1,2,3].includes(saved.palette)) throw Error('Unknown palette')
      result.palette=saved.palette
    }
    // Recreate newly separated shelf objects at the saved wardrobe transform.
    const wardrobe=saved.items.wardrobe
    if(!saved.items.binA&&wardrobe) result.items=preview(result.items,'wardrobe',wardrobe)
    for(const [key,base] of Object.entries(result.items)){
      if(key==='dining') continue
      const previous=saved.items[key]
      let t=key==='rug'&&saved.version<5?upgradeRug(previous):
        key==='tank'&&previous?.d===.48?{...previous,d:base.d}:previous
      if(saved.version<6&&key==='bed'&&t?.w===1.8&&t.d===2.26) t={...t,w:base.w,d:base.d}
      if(saved.version<6&&t?.parent==='wardrobe'&&attachments[key]?.[0]==='wardrobe'&&wardrobe){
        const height=t.z-wardrobe.z
        if([.9515,1.321,1.691].some(z=>Math.abs(height-z)<.001))
          t={...t,z:wardrobe.z+wardrobeHeight(height)}
      }
      if(!t&&(rooms.Walls[key]||['makeup','pouffe','binA','binB','knitsA','knitsB',
        'wardrobeBooks','wardrobeExtension','bedShelf'].includes(key))) continue
      if(![t.x,t.y,t.z,t.a,t.w,t.d].every(Number.isFinite)||!validItemIndex(key,t.i)||(!variants(key)&&t.i!==0)||
         !(decor(key)?surfaceOptions(key).includes(t.parent):t.parent==='')||
         !Object.values(t.colors).every(c=>/^#[0-9a-f]{6}$/i.test(c))) throw Error(`Invalid ${key}`)
      const [minW,maxW,minD,maxD]=limits[key]||[base.w*100,base.w*100,base.d*100,base.d*100]
      if(t.w*100<minW-.001||t.w*100>maxW+.001||t.d*100<minD-.001||t.d*100>maxD+.001) throw Error(`Invalid size: ${key}`)
      const colors={...t.colors}
      const aliases=key==='bed'?[['Bedroom - walnut bed frame','Bed stand'],['American walnut','Bed stand'],
        ['Flax','Bed linen'],['Bedroom - ivory mattress','Bed linen'],['Olive cord','Bed pillow'],['Fired brick waffle','Bed blanket']]:
        key==='single'?[['American walnut','Bed stand'],['Flax','Bed linen'],['Lichen plaster','Bed blanket']]:
          key==='sofa'?[['Fired brick waffle','Couch pillow 1'],['Flax','Couch pillow 2']]:[]
      for(const [oldLabel,newLabel] of aliases) if(colors[oldLabel]){
        if(!colors[newLabel]) colors[newLabel]=colors[oldLabel]
        delete colors[oldLabel]
      }
      result.items[key]=fixed.has(key)?{...base,colors}: {...t,colors}
    }
    if(saved.version<4){
      for(const k of ['desk','wardrobe','deskChair']){
        const t=result.items[k]
        const [ox,oy]=nativeSizes[k]
        const [x,y,w,d]=sizes[k]
        const atHome=Math.hypot(t.x-ox,t.y-oy)<.01
        result.items=preview(result.items,k,{...t,w,d,...(atHome?{x,y}:{})})
      }
      for(const [key,t] of Object.entries(result.items)){
        if(t.parent==='wardrobe'&&attachments[key][0]==='wardrobe'){
          result.items[key]={...transfer(key,t,t.parent,result.items),a:t.a}
        }
      }
    }
    const old=saved.items.dining
    const table=result.items.dining
    if(old&&['x','y','a','w','d'].some(k=>old[k]!==table[k])){
      if(![old.x,old.y,old.a,old.w,old.d].every(Number.isFinite)||old.w<=0||old.d<=0)
        throw Error('Invalid previous table')
      for(const [key,t] of Object.entries(result.items)){
        if(t.parent!=='dining') continue
        const [u,v]=local(t,old)
        result.items[key]={...t,x:table.x+u*table.w/old.w,y:table.y+v*.84/old.d,a:(t.a-old.a+360)%360}
      }
    }
    return result
}
