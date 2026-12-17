import * as T from 'three'
import {styles, palette, names, furniture, fixedTable, doll, makeupTable, makeupPouffe, aquariumStand,
  shoal, treatment, cornerWardrobe, wardrobeExtension, plushRug, sofaBlanket, wallPainting} from './art.js'
import {rooms, labels, sizes, nativeSizes, fixed, limits, variants, mounted, overhead, decor, solid,
  preview, placementError, rect, obstacles, inside, overlaps, rad, transfer, staging, staged,
  surfaceOptions, surfaces, restoreDesign, storedBy, footprint, corners, nearby} from './layout.js'
import {ideas,bounds,arrange,startingDesign} from './ideas.js'
import {harbor} from './harbor.js'
import {livingRoom,livingShell,roomCollision,clipLivingFloor} from './living-room.js'

const $=s=>document.querySelector(s)
const canvas=$('#view'), notice=$('#notice'), panel=$('aside')
const chooser=$('dialog[aria-label="Room layouts"]')
const grip=$('#grip')
let proposal,previousView,bedroom=0
const V=T.Vector3, pi=Math.PI
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
const scene=new T.Scene(), house=new T.Group()
scene.add(house)
const outside=harbor()
scene.add(outside)
const top=new T.OrthographicCamera(-6,6,4,-4,.1,60)
const follow=new T.PerspectiveCamera(59,1,.1,40)
for(const c of [top,follow]) c.up.set(0,0,1)
const sky=new T.HemisphereLight(0xfff7e6,0xffcab2,1.74)
sky.position.set(0,0,5)
const sun=new T.DirectionalLight(0xffe1b5,2.05)
sun.position.set(10,1,9)
sun.target.position.set(5,3,0)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-6.5,right:6.5,top:5,bottom:-5,near:.1,far:21})
sun.shadow.mapSize.set(2048,2048)
sun.shadow.normalBias=.009
sun.shadow.bias=-.00017
scene.add(sky,sun,sun.target)
const lights=[[7.76,5.73,1.12],[6.19,5.73,.83],[8.58,3.43,.91],[9.75,2.16,1.19],
  [1.4,1.6,1.68],[2.3,4.6,1.92],[4.22,1.72,1.93],[5,4.32,1.98]]
  .map(([x,y,z],i)=>{
    const light=new T.PointLight(i===2?0xbffff8:0xffad5a,1, i<4?2:4)
    light.position.set(x,y,z)
    scene.add(light)
    return light
  })
const floor=new T.Mesh(new T.PlaneGeometry(50,50),new T.ShadowMaterial({opacity:.08,color:0x85451f}))
floor.receiveShadow=true
floor.position.z=-.17
scene.add(floor)
function stagingMat(){
 const cloth=document.createElement('canvas')
 cloth.width=360
 cloth.height=610
 const ctx=cloth.getContext('2d')
 ctx.fillStyle='#d2e1c9'
 ctx.roundRect(0,0,360,610,26)
 ctx.fill()
 ctx.beginPath()
 ctx.strokeStyle='#658873'
 ctx.setLineDash([9,7])
 ctx.roundRect(9,9,342,592,19)
 ctx.stroke()
 ctx.fillStyle='#476856'
 ctx.textAlign='center'
 ctx.font='bold 18px system-ui'
 ctx.fillText('TEMPORARY STAGING',180,40)
 const map=new T.CanvasTexture(cloth)
 map.colorSpace=T.SRGBColorSpace
 return new T.Mesh(new T.PlaneGeometry(staging.w,staging.d),new T.MeshBasicMaterial({map,transparent:true}))
}
const mat=stagingMat()
mat.position.set(staging.x,staging.y,-.005)
scene.add(mat)
let stagingView=true,swim
const avatar=doll()
const player=avatar.root
player.position.set(7.61,3.19,.012)
player.rotation.z=pi+.03
scene.add(player)
const groups={}, materials=[], pieces={}
let displayed, solids=[], finishes=[], dirty=true
const past=[],future=[]
const tints=['American walnut','Lichen plaster','Olive cord','Fired brick waffle','Clay','Flax']
const bedChoices=[0,1,2,3,24,25,26,27]
const wallKeys=Object.keys(rooms.Walls)
let blocks, walls, design, draft, selected, mode='Dollhouse', portrait=false
let seated=null,eyeView=false
const walkDistance=2.2
let azimuth=0, pitch=1.02, zoom=1, yaw=pi+.03, tilt=.17, distance=walkDistance
const target=new V(5.32,3.07,.46)
const storage='playground.003.v1'
const swatchStorage='playground.finish-swatches.v1'
const defaultSwatches={Clay:'#c66048',Rose:'#e3a398',Honey:'#e7ad45',Fern:'#679675',Lagoon:'#306673',Plum:'#80537b',Linen:'#f4e3c4'}
let swatches=Object.values(defaultSwatches), pendingSwatches=new Map(),swatchStorageError=false
const keys=new Set()
function surface(wood){
  const n=512, data=new Uint8Array(n*n*4)
  let seed=171
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    seed=(seed*16807)%2147483647
    const u=x*pi/256,v=y*pi/256
    const f=wood?24*Math.sin(u*83+2*Math.sin(7*u+v)+.6*Math.sin(3*v))+
      12*Math.cos(26*u+Math.sin(3*v)):18*Math.cos(100*u)+13*Math.cos(100*v)
    const c=Math.min(255,230+f+46*(seed/2147483647-.5))
    data.set([c,c,c,255],4*(x+y*n))
  }
  const map=new T.DataTexture(data,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
const woodGrain=surface(true),weave=surface(false)
function texture(geo,mat,label){
  const plank=label.startsWith('Sawn')
  const wood=plank||['American walnut','Honey oak','Apartment - built-in wood'].includes(label)
  if(!wood&&!['Olive cord','Clay','Fired brick waffle','Flax'].includes(label)) return
  const {position:p,normal}=geo.attributes,uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    const a=Math.abs(normal.getX(i))>.65?p.getY(i):p.getX(i)
    const b=Math.abs(normal.getZ(i))>.65?p.getY(i):p.getZ(i)
    uv[i*2]=plank?a*1.2:b*1.8
    uv[i*2+1]=plank?b*.48:a*(wood?.68:1.8)
  }
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  mat.map=wood?woodGrain:weave
  mat.bumpMap=mat.map
  mat.bumpScale=wood?.003:.008
}
let timer
function message(text){
  clearTimeout(timer)
  notice.textContent=text
  notice.hidden=false
  timer=setTimeout(()=>notice.hidden=true,2400)
}
function shadow(w,d){
  const c=document.createElement('canvas')
  c.width=c.height=128
  const ctx=c.getContext('2d'), g=ctx.createRadialGradient(64,64,15,64,64,64)
  g.addColorStop(0,'#401b0b99')
  g.addColorStop(1,'#401b0b00')
  ctx.fillStyle=g
  ctx.fillRect(0,0,128,128)
  const mesh=new T.Mesh(new T.PlaneGeometry(w*1.65,d*1.65),
    new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}))
  mesh.position.z=.041
  mesh.raycast=()=>{}
  return mesh
}
async function load(){
  const [meta,data]=await Promise.all([fetch('./home.json').then(r=>r.json()),fetch('./home.bin').then(r=>r.arrayBuffer())])
  const collision=roomCollision(meta)
  blocks=collision.blocks.map(rect)
  walls=collision.walls.map(rect)
  let offset=0
  const tankBounds=new T.Box3()
  for(const [key,label,rgb,count] of meta.parts){
    const parent=groups[key]??=new T.Group()
    const geo=new T.BufferGeometry()
    const src=new Int16Array(data,offset,count*6)
    offset+=count*12
    if(key==='dining'||key==='wardrobe'||key==='rug'||key==='bed'||key==='single'||label==='Copper tetra') continue
    if(['studioNorth','studioSouth','eastWall'].includes(key)||
      (key==='privacy'&&!label.startsWith('Bathroom'))) continue
    let pos=new Float32Array(count*3), normal=new Float32Array(count*3)
    for(let j=0;j<count*3;j++){
      const k=Math.floor(j/3)*6+j%3
      pos[j]=src[k]/4000+(j%3===0?5:0)
      normal[j]=src[k+3]/32000
    }
    if(key==='fixed'&&(label.startsWith('Sawn')||label==='Apartment - oak floor joints'))
      [pos,normal]=clipLivingFloor(pos,normal)
    geo.setAttribute('position',new T.BufferAttribute(pos,3))
    if(key==='desk') geo.translate(-10.037,-2.034,0).scale(1.2/1.05,.8/.52,1).translate(sizes.desk[0],sizes.desk[1],0)
    geo.setAttribute('normal',new T.BufferAttribute(normal,3))
    if(key==='tank'){
      geo.computeBoundingBox()
      tankBounds.union(geo.boundingBox)
      if(label==='Brushed brass') continue
      if(label==='American walnut'){
        // The original cabinet ends at .412 m; keep the wood inside the water.
        const keep=[]
        for(let j=0;j<pos.length/3;j+=3)
          if(Math.max(pos[j*3+2],pos[j*3+5],pos[j*3+8])>.413) keep.push(j,j+1,j+2)
        const filtered=new Float32Array(keep.length*3), filteredNormals=new Float32Array(keep.length*3)
        keep.forEach((v,i)=>{
          filtered.set(pos.subarray(v*3,v*3+3),i*3)
          filteredNormals.set(normal.subarray(v*3,v*3+3),i*3)
        })
        pos=filtered
        normal=filteredNormals
        geo.setAttribute('position',new T.BufferAttribute(pos,3))
        geo.setAttribute('normal',new T.BufferAttribute(normal,3))
        geo.boundingBox=null
      }
    }
    const n=pos.length/3
    if(key==='tank'&&label==='Ink'){
      // Omit the original eye triangles, but retain the rim and LED hood.
      const keep=[]
      for(let j=0;j<n;j+=3) if(pos[j*3+2]<.6||pos[j*3+2]>.85) keep.push(j,j+1,j+2)
      geo.setIndex(keep)
    }
    const glass=label==='Low iron'||label.includes('glazing')
    const color=new T.Color().setRGB(...rgb.map(v=>v/255),T.SRGBColorSpace)
    const mat=new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.8,
      transparent:glass,opacity:glass?.18:1,depthWrite:!glass})
    if(glass) mat.color.set('#79dcd8')
    if(label==='Rice paper') mat.emissive.set(0xffab40)
    if(label.includes('Mirror')||label.includes('mirror')) mat.color.set('#9db3b0')
    if(label.startsWith('Sawn')) mat.color.multiplyScalar(label.endsWith('1')?.67:label.endsWith('2')?.76:.71)
    texture(geo,mat,label)
    if(rooms.Walls[key]){
      const colors=new Float32Array(n*3).fill(1)
      for(let j=0;j<n;j++) if(normal[j*3+2]>.95) colors.set([.45,.52,.45],j*3)
      geo.setAttribute('color',new T.BufferAttribute(colors,3))
      mat.vertexColors=true
    }
    const paint=rooms.Walls[key]&&/walls|plaster|Chalk|wall tile|backsplash/.test(label)
    if(paint){
      const uv=new Float32Array(n*2)
      for(let j=0;j<n;j++){
        uv[j*2]=pos[j*3+(Math.abs(normal[j*3])>.6?1:0)]
        uv[j*2+1]=pos[j*3+2]
      }
      geo.setAttribute('uv',new T.BufferAttribute(uv,2))
    }
    const mesh=new T.Mesh(geo,mat)
    mesh.castShadow=!glass && !overhead(key) && !['ceiling','finish','shell'].includes(key)
    mesh.receiveShadow=true
    parent.add(mesh)
    const fabric=key==='sofa'&&label==='Fired brick waffle'?'Couch pillow 1':
      key==='sofa'&&label==='Flax'?'Couch pillow 2':label
    materials.push({mat,key,index:tints.indexOf(label),label:paint?'Wall paint':fabric,base:mat.color.clone()})
  }
  measuredLivingRoom()
  groups.dining=fixedTable(sizes.dining,surfaces.dining,woodGrain)
  groups.rug=plushRug(sizes.rug)
  for(const {material:mat} of groups.rug.children){
    materials.push({mat,key:'rug',index:5,label:'Pile',base:mat.color.clone()})
  }
  const tank=groups.tank
  const stand=aquariumStand(tankBounds)
  tank.add(stand)
  stand.traverse(o=>{
    if(!o.material) return
    const mat=o.material
    materials.push({mat,key:'tank',index:-1,label:mat.name,base:mat.color.clone()})
  })
  const bounds=tankBounds
  const extent=bounds.getSize(new V()),center=bounds.getCenter(new V())
  const [tx,ty,tw,td]=sizes.tank
  swim=shoal(tank)
  swim(0)
  // Fit the complete shell, including the handles. Keep fish in glass-local space.
  tank.scale.set(tw/extent.x,td/extent.y,.98/extent.z)
  tank.position.set(tx-center.x*tank.scale.x,ty-center.y*tank.scale.y,.012-bounds.min.z*tank.scale.z)
  groups.tank=new T.Group().add(tank)
  groups.makeup=makeupTable(sizes.makeup)
  groups.pouffe=makeupPouffe(sizes.pouffe)
  groups.wardrobe=cornerWardrobe(sizes.wardrobe)
  groups.wardrobeExtension=wardrobeExtension(sizes.wardrobeExtension)
  for(let i=1;i<=7;i++) groups['painting'+i]=wallPainting(i)
  groups.bed=furniture('bed',0)
  groups.single=furniture('single',0)
  const sofaCover=sofaBlanket(sizes.sofa[0],sizes.sofa[1])
  groups.sofa.add(sofaCover)
  sofaCover.traverse(o=>{
    if(!o.material) return
    const mat=o.material,base=mat.color.clone()
    materials.push({mat,key:'sofa',index:1,label:'Couch blanket',base})
  })
  for(const key of ['bed','single']) groups[key].traverse(o=>{
    if(!o.material) return
    const base=o.material.color.clone()
    const index=palette[0].findIndex(c=>base.equals(new T.Color(c)))
    materials.push({mat:o.material,key,index,label:o.material.name||tints[index]||'Metal',base})
  })
  groups.bedShelf=furniture('bedShelf',0)
  for(const key of ['makeup','pouffe','wardrobe','wardrobeExtension','bedShelf']) groups[key].traverse(o=>{
    if(!o.material) return
    const mat=o.material
    materials.push({mat,key,index:-1,label:mat.name||(mat.color.getHexString()==='282528'?'Frame':'Details'),base:mat.color.clone()})
  })
  for(const [key,obj] of Object.entries(groups)){
    if(!sizes[key]) {house.add(obj);continue}
    const [x,y,,,z=0]=['desk','wardrobe'].includes(key)?sizes[key]:nativeSizes[key]
    const [,,w,d]=sizes[key]
    const pivot=new T.Group()
    if(!['bed','single','bedShelf'].includes(key)) obj.position.set(-x,-y,-z)
    const choices=[obj]
    pivot.add(...choices)
    const contact=shadow(w,d)
    if(!rooms.Walls[key]) pivot.add(contact)
    house.add(pivot)
    pieces[key]={pivot,choices,contact}
    for(const model of choices) model.traverse(o=>{o.userData.key=key})
  }
  for(const k of Object.keys(labels)) if(!pieces[k]) throw Error(`Missing exported object: ${k}`)
  for(const [i,k] of ['bedLamp','opal','tank','deskLamp'].entries()){
    const [x,y,,,z=0]=nativeSizes[k]
    lights[i].position.sub(new V(x,y,z))
    pieces[k].pivot.add(lights[i])
  }
  const contact=shadow(.5,.38)
  contact.position.z=.004
  player.add(contact)
  player.traverse(o=>{o.castShadow=false})
  for(const [x,y,X,Y] of collision.walls){
    const w=X-x,d=Y-y
    const s=shadow(Math.max(.26,w*.63),Math.max(.26,d*.63))
    s.position.set((x+X)/2,(y+Y)/2,.015)
    s.material.opacity=.53
    house.add(s)
  }
  function measuredLivingRoom(){
    function box(key,label,color,x1,y1,z1,x2,y2,z2,glass=false){
      if(x2<=x1||y2<=y1||z2<=z1) throw Error(`Invalid living-room geometry: ${key}`)
      const mat=new T.MeshStandardMaterial({color,roughness:.8,side:T.DoubleSide,
        transparent:glass,opacity:glass?.18:1,depthWrite:!glass})
      const mesh=new T.Mesh(new T.BoxGeometry(x2-x1,y2-y1,z2-z1),mat)
      mesh.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2)
      mesh.castShadow=!glass
      mesh.receiveShadow=true
      groups[key].add(mesh)
      materials.push({mat,key,index:-1,label,base:mat.color.clone()})
    }
    for(const dimensions of livingShell()) box(...dimensions)
  }
}
const mark=new T.Group()
const edge=new T.MeshBasicMaterial({color:0xef7046,depthTest:false,transparent:true})
for(let i=0;i<4;i++){
  const line=new T.Mesh(new T.BoxGeometry(),edge)
  const dot=new T.Mesh(new T.SphereGeometry(.035,12,8),edge)
  line.renderOrder=dot.renderOrder=10
  mark.add(line,dot)
}
scene.add(mark)
function outline(t,invalid){
  const w=t.w+.036,d=t.d+.036
  const unit=Math.min(.018,.023/zoom)
  mark.position.set(t.x,t.y,t.z+.045)
  mark.rotation.z=rad(t.a)
  edge.color.set(invalid?0xc72c3a:0xff9c29)
  for(let i=0;i<4;i++){
    const line=mark.children[i*2],dot=mark.children[i*2+1]
    const s=i<2?1:-1
    line.scale.set(i%2?unit:w,i%2?d:unit,.012)
    dot.scale.setScalar(unit/.018)
    line.position.set(i%2?s*w/2:0,i%2?0:s*d/2,0)
    dot.position.set(s*w/2,(i%2?-s:s)*d/2,0)
  }
}
const cm=v=>Math.round(v*1000)/10
function updateInputs(){
  for(const [id,value] of Object.entries({x:cm(draft.x),y:cm(draft.y),angle:draft.a,width:cm(draft.w),depth:cm(draft.d)})){
    const field=$('#'+id)
    if(document.activeElement!==field) field.value=value
  }
}
function variant(key,i){
  const {choices,pivot}=pieces[key]
  if(!choices[i]){
    const model=furniture(key,i)
    model.traverse(o=>{
      o.userData.key=key
      if(!o.material) return
      const base=o.material.color.clone()
      const index=palette[i%4].findIndex(c=>base.equals(new T.Color(c)))
      const label=o.material.name||tints[index]||'Metal'
      materials.push({mat:o.material,key,index,label,base})
    })
    choices[i]=model
    model.visible=false
    pivot.add(model)
  }
  return choices[i]
}
function choiceName(key,i){
  const bedIndex=['bed','single'].includes(key)?bedChoices.indexOf(i):-1
  return bedIndex>=0?names[key][bedIndex]:names[key]?.[i]||styles[i]||''
}
const finishesMaps=styles.map((_,i)=>i?treatment(i):null)
function lighting(minutes){
  const h=minutes/60
  const elevation=Math.cos((h-12.5)*pi/12)
  const dark=1-T.MathUtils.smoothstep(elevation,-.46,.32)
  const warm=Math.exp(-((elevation/.25)**2))
  $('#clock').textContent=[Math.floor(h),minutes%60].map(n=>String(n).padStart(2,'0')).join(':')
  $('#light').value=minutes
  const tint=(a,b)=>new T.Color(a).lerp(new T.Color(b),dark)
  sky.intensity=1.55-.71*dark
  sky.color.copy(tint(0xfff9ee,0x92a8ee))
  sun.intensity=2.12-1.74*dark
  sun.color.copy(tint(0xffe1bd,0xb8ccff)).lerp(new T.Color('#ff8845'),warm)
  sun.position.set(5+5*Math.sin((h-6)*pi/12),1+4*Math.sin((h-12)*pi/12),9-4*warm)
  lights.forEach((l,i)=>l.intensity=i===2?.32:i<4?.41+.99*dark:1.25+4.75*dark)
  document.body.style.background=`radial-gradient(ellipse,#${tint(0xfff5db,0xb99b93).getHexString()},#${tint(0xf6ccb2,0x37415b).getHexString()})`
  if(scene.background) scene.background.copy(tint(0xffebc2,0x243455))
  if(mode==='Walk') outside.light(dark,warm)
  renderer.shadowMap.needsUpdate=dirty=true
}
function repaint(){
  dirty=true
  const {style,time,items}=design
  displayed=proposal?.items??(selected?preview(items,selected,draft):items)
  for(const [k,t] of Object.entries(displayed)) variant(k,t.i)
  solids=obstacles(displayed).filter(t=>!staged(t))
  lighting(time)
  for(const {mat,key,index,label,base} of materials){
    if(key==='wardrobe'){
      const inspect=draft?.parent==='wardrobe'
      mat.transparent=inspect
      mat.depthWrite=!inspect
      mat.opacity=inspect?.15:1
    }
    const custom=displayed[key]?.colors[label]
    if(label==='Wall paint'){
      const map=custom?null:finishesMaps[design.finish]
      if(mat.map!==map){
        mat.map=mat.bumpMap=map
        mat.bumpScale=.013
        mat.needsUpdate=true
      }
    }
    if(custom) mat.color.set(custom)
    else if(design.finish&&label==='Wall paint') mat.color.set('#fffaf1')
    else if(design.finish&&label.startsWith('Sawn')) mat.color.copy(base).lerp(new T.Color(['#774f39','#e0c3a3','#443633','#d8cbb9','#846450'][design.finish%5]),.58)
    else if(index!==-1) mat.color.set(palette[design.palette][index])
    else mat.color.copy(base)
  }
  const walk=mode==='Walk', plan=mode==='Plan'
  outside.visible=walk
  const count=Object.values(design.items).filter(t=>!t.stored&&!t.parent&&staged(t)).length
  mat.visible=!walk&&!chooser.open&&(stagingView||count>0||!!draft&&staged(draft))
  $('#stage').hidden=walk||chooser.open||!!selected
  $('#stage').textContent=stagingView?'Fit apartment':count?`Show staging · ${count}`:'Show staging'
  $('#stage').setAttribute('aria-pressed',stagingView)
  for(const [key,{pivot,choices,contact}] of Object.entries(pieces)){
    const item=displayed[key]
    const low=(key==='wardrobe'||item.parent==='wardrobe')&&!walk&&selected!=='wardrobe'&&draft?.parent!=='wardrobe'
    const h=low?(plan?.12:.44):1
    pivot.position.set(item.x,item.y,item.z*h)
    const artSize=key.startsWith('painting')?item.w/sizes[key][2]:h
    pivot.scale.set(item.w/sizes[key][2],item.d/sizes[key][3],artSize)
    pivot.rotation.z=rad(item.a)
    const hidden=overhead(key)||key==='upper'||key==='board'||(plan&&(mounted(key)||mounted(item.parent)))
    pivot.visible=!storedBy(key,displayed)&&(staged(item)?!walk&&!chooser.open:walk||!hidden||selected===key||draft?.parent===key||item.parent===selected)
    contact.visible=solid(key,item)
    contact.position.z=.042-item.z
    choices.forEach((o,i)=>o.visible=i===item.i)
  }
  mark.visible=!!selected&&selected!=='dining'
  if(selected){
    updateInputs()
    const invalid=$('#move input:invalid')
    const error=invalid?(invalid.min?`Enter ${invalid.min}–${invalid.max} cm`:'Enter a valid number'):
      placementError(selected,displayed,blocks,walls)
    outline(draft,!!error)
    $('#apply').disabled=!!error
    $('#fitPiece').hidden=!error||!!invalid||!solid(selected,draft)
    $('h3').textContent=variants(selected)?choiceName(selected,draft.i):''
    $('small').textContent=error||(selected==='dining'?'Fixed oak table · Chairs and decor move independently':rooms.Walls[selected]?'Wall finish · Click away to apply':design.items[selected].stored?'Choose a position, then Apply to bring back':fixed.has(selected)?'Fixed installation · finishes only':
      selected==='tank'?'95 × 40 × 98 cm · including stand':staged(draft)?'On staging mat · Click away to apply':`≈ ${cm(draft.w)} × ${cm(draft.d)} cm · ${mounted(selected)?'Wall mounted':'Click away to apply'}`)
    $('small').classList.toggle('invalid',!!error)
    if(selected!=='dining'){
      const color='#'+finishes[$('#finish').value].mat.color.getHexString()
      $('#custom').value=color
      for(const b of $('#swatches').children) b.classList.toggle('on',b.dataset.hex===color)
    }
    $('#choices').childNodes.forEach((b,i)=>b.classList.toggle('on',i===draft.i))
  }
  $('#undo').disabled=!past.length
  $('#redo').disabled=!future.length
  $('#styles').childNodes.forEach((b,i)=>{
    b.classList.toggle('on',i===style)
    b.setAttribute('aria-pressed',i===style)
  })
  Array.from($('#palettes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===design.palette))
  Array.from($('#finishes').children).forEach((b,i)=>b.classList.toggle('on',i===design.finish))
  renderer.shadowMap.needsUpdate=true
}

const thumbCache={}
function thumbnail(key,i){
  const id=key+i
  if(thumbCache[id]) return thumbCache[id]
  const stage=new T.Scene(), cam=new T.OrthographicCamera(-1,1,.7,-.7,.01,30)
  const lamp=new T.DirectionalLight(0xffedde,2.54)
  lamp.position.set(-3,-3,5)
  stage.add(lamp,new T.HemisphereLight(0xfff8ed,0xffd2c0,1.7))
  stage.background=new T.Color(['#dce1bd','#ffdaa2','#eee0cd','#efbcbc'][i%4])
  const model=variant(key,i).clone()
  model.visible=true
  stage.add(model)
  const bounds=new T.Box3().setFromObject(model)
  const size=bounds.getSize(new V()),center=bounds.getCenter(new V())
  cam.up.set(0,0,1)
  cam.position.copy(center).add(new V(2.4,key==='sofa'?5:-5,key==='rug'?9:2.8))
  cam.lookAt(center)
  cam.zoom=1.24/Math.max(size.x,size.y,size.z*1.46)
  cam.updateProjectionMatrix()
  renderer.setSize(256,176,false)
  renderer.localClippingEnabled=false
  renderer.render(stage,cam)
  const url=canvas.toDataURL()
  resize()
  return thumbCache[id]=url
}
function buttons(id,key,click){
  const holder=$(id)
  holder.replaceChildren()
  const options=id==='#choices'&&['bed','single'].includes(key)
    ?bedChoices.map((i,n)=>({i,label:names[key][n]}))
    :styles.map((style,i)=>({i,label:names[key]?.[i]||style}))
  options.forEach(({i,label})=>{
    const button=document.createElement('button')
    const image=new Image()
    image.src=thumbnail(key,i)
    image.alt=''
    button.title=label
    if(id==='#choices') button.setAttribute('aria-label',button.title)
    button.append(image,id==='#styles'?styles[i]:'')
    button.onclick=()=>click(i)
    holder.append(button)
  })
}
function finishOptions(){
  const active=new Set()
  variant(selected,draft.i).traverse(o=>{if(o.material) active.add(o.material)})
  const unique=new Map()
  for(const entry of materials) if(active.has(entry.mat)) unique.set(entry.label,entry)
  finishes=[...unique.values()]
  const preferred={bed:'Bed blanket',single:'Bed blanket',sofa:'Couch blanket',wardrobe:'Wardrobe - Warm White',
    tv:'Black glass',cabinets:'Lichen plaster',deskChair:'Olive cord',studyChair:'Olive cord',pouffe:'Pouffe - Boucle'}
  const primary=finishes.findIndex(o=>o.label===(rooms.Walls[selected]?'Wall paint':preferred[selected]))
  if(primary>0) finishes.unshift(...finishes.splice(primary,1))
  const fabric={'Fired brick waffle':'Throw','Olive cord':'Upholstery','Flax':'Linen','Lichen plaster':'Cover'}
  $('#finish').replaceChildren(...finishes.map(({label},i)=>new Option(fabric[label]||label.replace(/^.* - /,''),i)))
}
function paint(color){
  const {label}=finishes[$('#finish').value]
  pendingSwatches.delete(label)
  if(color){
    draft.colors[label]=color
    pendingSwatches.set(label,color)
  }else delete draft.colors[label]
  repaint()
}
function drawSwatches(){
  const holder=$('#swatches')
  holder.replaceChildren()
  for(const hex of swatches){
    const button=document.createElement('button')
    const name=Object.keys(defaultSwatches).find(key=>defaultSwatches[key]===hex)||`Custom color ${hex}`
    button.title=name
    button.setAttribute('aria-label',name)
    button.style.background=button.dataset.hex=hex
    button.onclick=()=>paint(hex)
    holder.append(button)
  }
}
function rememberSwatches(){
  const colors=[...pendingSwatches].filter(([label,color])=>draft.colors[label]===color).map(([,color])=>color)
  if(!colors.length) return
  for(const color of colors) swatches=[...swatches.filter(hex=>hex!==color),color].slice(-7)
  drawSwatches()
  try{
    localStorage.setItem(swatchStorage,JSON.stringify(swatches))
  }catch(error){
    console.warn('Could not save finish colors',error)
    swatchStorageError=true
    message('Changes applied · finish colors could not be saved in this browser')
  }
}
function edit(key,defer=false){
  pendingSwatches.clear()
  selected=key
  draft=key?structuredClone(design.items[key]):null
  panel.hidden=!key||defer
  $('#camera').hidden=!!key
  $('footer').hidden=!!key
  $('.tools').hidden=!!key
  $('.categories').hidden=!!key
  $('#inventory').value=''
  if(key){
    draft.stored=false
    $('#store').hidden=!!design.items[key].stored
    $('#room').textContent=Object.keys(rooms).find(r=>rooms[r][key])
    $('h2').textContent=labels[key]
    $('#choices').replaceChildren()
    if(variants(key)) buttons('#choices',key,i=>{draft.i=i;finishOptions();repaint()})
    $('#move').hidden=fixed.has(key)
    $('#paint').hidden=$('#finish').parentElement.hidden=$('#apply').hidden=key==='dining'
    $('#cancel').textContent=key==='dining'?'Close':'Cancel'
    $('#surfaceRow').hidden=!decor(key)
    if(decor(key)){
      $('#surface').replaceChildren(...surfaceOptions(key).map(k=>new Option(labels[k]||'Floor',k)))
      $('#surface').value=draft.parent
    }
    $('#size').hidden=!limits[key]
    for(const [i,id] of ['width','depth'].entries()){
      const input=$('#'+id)
      input.disabled=!limits[key]
      if(limits[key]){
        input.min=limits[key][i*2]
        input.max=limits[key][i*2+1]
        input.title=`${input.min}–${input.max} cm`
      }
    }
    finishOptions()
    $('.scroll').scrollTop=0
  }
  if(!key) updateInventory()
  if(!defer) resize()
  repaint()
}
function resize(){
  dirty=true
  const w=innerWidth,h=innerHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
  renderer.setSize(w,h,false)
  const narrow=w<=760
  const side=chooser.open?(narrow?0:390):selected&&!narrow&&!panel.hidden?340:0
  const bottom=chooser.open?(narrow?chooser.offsetHeight+10:0):selected&&!panel.hidden?narrow?panel.offsetHeight+16:20:Math.min(210,h*.08+122)
  const bar=chooser.open?0:w<480?121:mode==='Dollhouse'?114:90
  const area=rect(bounds[bedroom])
  const span=chooser.open?Math.max((area.w+.68)/(w-side),(area.d+.68)/(h-bottom)):
    Math.max(11.36/(w-side),7.05/Math.max(200,h-bottom-bar))/zoom
  top.left=-(w-side)*span/2
  top.right=(w+side)*span/2
  top.top=(h+bar-bottom)*span/2
  top.bottom=top.top-h*span
  top.updateProjectionMatrix()
  follow.aspect=w/h
  follow.updateProjectionMatrix()
  renderer.localClippingEnabled=mode!=='Walk'
}
function view(next){
  if(seated) stand()
  mode=next
  portrait=eyeView=false
  player.visible=true
  const walk=mode==='Walk',plan=mode==='Plan'
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',mode===b.textContent))
  $('#walk').hidden=!walk
  $('#map').hidden=!walk
  $('#face').textContent='See face'
  for(const button of document.querySelectorAll('.categories button')){
    button.hidden=walk&&!['views','lighting','saves'].includes(button.dataset.menu)
  }
  canvas.title=walk?'Drag to look':`Drag furniture to move · Drag floor to ${plan?'pan':'orbit'}`
  groups.ceiling.visible=walk
  floor.visible=!walk
  scene.background=walk?new T.Color(design.night?0x243455:0xffebc2):null
  edit(null)
  if(walk) walkControls()
}
function reset(withStage=false){
  stagingView=withStage===true
  zoom=1;azimuth=0;pitch=1.02;distance=walkDistance;tilt=.17;yaw=pi+.03
  if(mode==='Walk'){
    portrait=false
    eyeView=!!seated
    if(seated){yaw=player.rotation.z;tilt=seated.lying?-.56:.04}
    walkControls()
  }
  target.set(5.32,3.07,.46)
  if(stagingView){
    target.x=7.3
    zoom=.71
  }
  resize()
  repaint()
}
function magnify(factor){
  if(mode==='Walk') distance=T.MathUtils.clamp(distance/factor,1.36,3)
  else zoom=T.MathUtils.clamp(zoom*factor,.65,4.5)
  resize()
}
function camera(){
  if(mode!=='Walk'){
    const a=mode==='Plan'?0:azimuth,p=mode==='Plan'?pi/2-.00001:pitch
    top.position.copy(target).add(new V(Math.sin(a)*Math.cos(p),-Math.cos(a)*Math.cos(p),Math.sin(p)).multiplyScalar(18))
    top.lookAt(target)
    return top
  }
  const {x,y,z}=player.position
  if(eyeView&&!portrait){
    const eye=z+(seated?.lying?.39:seated?.65:1.1)
    const back=seated?.lying?.6:0
    follow.position.set(x-back*Math.sin(player.rotation.z),y+back*Math.cos(player.rotation.z),eye)
    follow.lookAt(follow.position.x+Math.sin(yaw),follow.position.y-Math.cos(yaw),eye-Math.tan(tilt))
    follow.near=.035
    follow.fov=70
    follow.updateProjectionMatrix()
    return follow
  }
  const a=portrait?portraitAngle:yaw
  const r=seated?-1.62:portrait?-1.12:distance
  follow.position.set(x-r*Math.sin(a),y+r*Math.cos(a),seated?.lying?z+1.28:seated?z+.86:portrait?1.22:1.02+r*Math.tan(tilt))
  follow.lookAt(x,y,seated?z+.3:portrait?1.045:.94)
  // Leave room for the whole head as the doll turns and bobs toward the camera.
  follow.near=seated?.lying?1.12:Math.abs(r)-(seated?.59:.32)
  follow.fov=seated?63:portrait?54:61
  follow.updateProjectionMatrix()
  return follow
}
function free(x,y){
  const b={x,y,w:.34,d:.34,a:0}
  return inside(b)&&!blocks.some(o=>overlaps(b,o))&&!solids.some(o=>overlaps(b,o))
}
const seats={sofa:180,deskChair:0,studyChair:0,leftChair:90,rightChair:-90,bed:0,single:0,toilet:90}
const isBed=k=>k==='bed'||k==='single'
function availableSeats(){
  return Object.keys(seats).filter(k=>!design.items[k].stored&&!staged(design.items[k]))
}
function walkControls(){
  const list=$('#seat'),choice=list.value
  const available=availableSeats()
  list.replaceChildren(new Option('Nearest seat',''),...available.map(k=>new Option(isBed(k)?`Lie · ${labels[k]}`:labels[k],k)))
  list.value=seated?.key||(available.includes(choice)?choice:'')
  list.disabled=!!seated
  $('#sit').disabled=!seated&&!available.length
  $('#sit').textContent=seated?seated.lying?'Get up · E':'Stand · E':isBed(list.value)?'Lie down · E':'Sit · E'
  $('#face').textContent=portrait?(seated?'Eye level':'Back to walk'):seated?'See pose':'See face'
  $('#steps').hidden=!!seated
  $('#walkTip').textContent=seated?'Drag to look around':'W A S D · Drag to look'
  $('#window').textContent=eyeView&&!seated?'Follow':'Window'
  $('#map').hidden=portrait||mode!=='Walk'
  player.visible=portrait||!eyeView
}
function stand(){
  const {origin,heading,pitch,choice}=seated
  const p=player.position
  const a=player.rotation.z
  const other=obstacles({...design.items,[seated.key]:{...design.items[seated.key],stored:true}})
  let exit
  for(const angle of seated.lying?[pi/2,-pi/2]:[0,pi/2,-pi/2,pi]){
    const step=seated.lying?design.items[seated.key].w/2+.26:.49
    const x=p.x+step*Math.sin(a+angle),y=p.y-step*Math.cos(a+angle)
    const mid={x:(x+p.x)/2,y:(y+p.y)/2,w:.34,d:.34,a:0}
    if(free(x,y)&&![...blocks,...other].some(t=>overlaps(mid,t))){exit=new V(x,y,.012);break}
  }
  p.copy(exit||origin)
  if(!free(p.x,p.y)) p.set(4.1,2.42,.012)
  seated=null
  $('#seat').value=choice
  portrait=eyeView=false
  yaw=heading
  tilt=pitch
  player.rotation.z=yaw
  walkControls()
}
function sit(){
  if(seated) return stand()
  const p=player.position
  const distance=k=>Math.hypot(design.items[k].x-p.x,design.items[k].y-p.y)
  const key=$('#seat').value||availableSeats().filter(k=>!isBed(k)).sort((a,b)=>distance(a)-distance(b))[0]
  if(!key) return message('Bring a chair or sofa back first')
  const t=design.items[key],sofa=key==='sofa'
  const angle=rad(t.a+seats[key])
  const lying=isBed(key)
  const offset=lying?.61-t.d*(key==='bed'?.29:.33):sofa?t.d*.18:key==='toilet'?.08:.025
  seated={key,lying,origin:p.clone(),heading:yaw,pitch:tilt,choice:$('#seat').value}
  const chairTop=['deskChair','studyChair'].includes(key)?.524:.51
  const height=lying?(key==='bed'?.755:t.i===2?.59:.69):key==='toilet'?.446:sofa?([.483,.535,.435][t.i]??.535):t.i?.505:chairTop
  p.set(t.x+offset*Math.sin(angle),t.y-offset*Math.cos(angle),height)
  yaw=player.rotation.z=angle
  tilt=lying?-.56:.04
  portrait=false
  eyeView=true
  speed=0
  keys.clear()
  walkControls()
}
function lookOutside(){
  portrait=false
  eyeView=!!seated||!eyeView
  const {x,y}=player.position
  const east=x>5.6
  const windowCenter=(livingRoom.windowSouth+livingRoom.windowNorth)/2
  yaw=eyeView?Math.atan2((east?livingRoom.east:0)-x,y-(east?windowCenter:y>2.9?4.17:1.19)):player.rotation.z
  tilt=eyeView?.025:.17
  walkControls()
}
function showDesign(next,key=null){
  if(seated&&next.items!==design.items) stand()
  design=next
  edit(key)
  if(!seated&&!free(player.position.x,player.position.y)) player.position.set(4.1,2.42,.012)
  if(mode==='Walk') walkControls()
}
function commit(next,key){
  past.push(design)
  if(past.length>80) past.shift()
  future.length=0
  showDesign(next,key)
}
function selectPiece(key){
  if(selected===key) return true
  if(!selected) {edit(key,true);return true}
  if($('#apply').disabled){
    message($('small').textContent)
    return false
  }
  swatchStorageError=false
  rememberSwatches()
  if(JSON.stringify(draft)===JSON.stringify(design.items[selected])) edit(key)
  else commit({...design,items:displayed},key)
  return true
}
function historyStep(from,to){
  if(!from.length) return
  to.push(design)
  showDesign(from.pop())
  message(from===past?'Change undone':'Change redone')
}
const map=$('#map').getContext('2d')
function drawMap(){
  map.clearRect(0,0,360,220)
  map.save()
  map.translate(10,208)
  map.scale(32,-32)
  map.fillStyle='#c9ad8c'
  map.fillRect(0,0,4.72,1.76)
  map.fillRect(0,1.76,10.65,4.35)
  map.fillStyle='#948469'
  for(const t of [...blocks,...solids]){
    map.save()
    map.translate(t.x,t.y)
    map.rotate(rad(t.a))
    map.fillRect(-t.w/2,-t.d/2,t.w,t.d)
    map.restore()
  }
  map.fillStyle='#395542'
  for(const t of walls) map.fillRect(t.x-t.w/2,t.y-t.d/2,t.w,t.d)
  map.translate(player.position.x,player.position.y)
  map.rotate(yaw)
  map.beginPath()
  map.moveTo(0,-.53)
  map.lineTo(.31,.32)
  map.lineTo(0,.2)
  map.lineTo(-.31,.32)
  map.closePath()
  map.lineWidth=.19
  map.strokeStyle='white'
  map.stroke()
  map.fillStyle='#e25336'
  map.fill()
  map.restore()
}
let phase=0,speed=0,last=0,portraitAngle=0,rendering=false
function cutaway(){
  // Positive facing means the camera looks toward this exterior wall from inside.
  const north=Math.cos(azimuth),east=-Math.sin(azimuth)
  const facing={studioNorth:north,smallNorth:north,bathNorth:north,studioSouth:-north,entry:-north,
    eastWall:east,hallEast:east,smallWest:-east,kitchenWest:-east}
  for(const key of wallKeys){
    const height=key in facing ? .12+.88*T.MathUtils.smoothstep(facing[key],-.18,.65) : .19
    pieces[key].pivot.scale.z=mode==='Walk'?1:mode==='Plan'?.08:height
  }
  if(mode!=='Dollhouse') return
  for(const [key,t] of Object.entries(displayed)){
    const root=t.parent||key
    if(!mounted(root)||selected===root||selected===key||draft?.parent===root) continue
    const pos=displayed[root]
    const wall=wallKeys.find(k=>overlaps({...pos,w:pos.w+.22,d:pos.d+.22},displayed[k]))
    if(wall&&wall in facing) pieces[key].pivot.visible=!storedBy(key,displayed)&&pieces[wall].pivot.scale.z>.68
  }
}
function animate(ms){
  const dt=Math.min(.055,(ms-last)/1000)
  last=ms
  if(rendering||mode!=='Walk'&&!dirty){
    requestAnimationFrame(animate)
    return
  }
  dirty=false
  cutaway()
  const forward=Number(keys.has('w'))-Number(keys.has('s'))
  const right=Number(keys.has('d'))-Number(keys.has('a'))
  const walk=mode==='Walk'&&!portrait&&!seated&&(forward||right)
  const p=player.position
  if(walk){
    const dir=yaw-Math.atan2(right,forward)
    const dx=Math.sin(dir)*dt*1.26,dy=-Math.cos(dir)*dt*1.26
    if(free(p.x+dx,p.y)) p.x+=dx
    if(free(p.x,p.y+dy)) p.y+=dy
    const delta=dir-player.rotation.z
    player.rotation.z+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*16))
    phase+=dt*10
  }
  speed=T.MathUtils.damp(speed,walk?1:0,14,dt)
  avatar.animate(ms/1000,phase,speed,!!seated&&!seated.lying,!!seated?.lying)
  if(mode==='Walk') swim(ms/1000)
  if(mode==='Walk'&&!portrait) drawMap()
  renderer.render(scene,camera())
  grip.hidden=!selected||fixed.has(selected)||panel.hidden
  if(!grip.hidden){
    const projected=corners(draft).map(({x,y})=>new V(x,y,draft.z).project(top))
    const x=(1+(projected[0].x+projected[2].x)/2)*innerWidth/2
    const y=(1-Math.min(...projected.map(p=>p.y)))*innerHeight/2
    const narrow=innerWidth<=760
    grip.style.left=T.MathUtils.clamp(x,45,innerWidth-(narrow?45:365))+'px'
    grip.style.top=T.MathUtils.clamp(y+9,74,innerHeight-(narrow?panel.offsetHeight+54:50))+'px'
  }
  requestAnimationFrame(animate)
}
const ray=new T.Raycaster(), ground=new T.Plane(new V(0,0,1),0)
function point(e,height=0){
  ground.constant=-height
  if(mode!=='Walk'&&dirty){
    camera()
    cutaway()
    house.updateMatrixWorld()
  }
  top.updateMatrixWorld()
  ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},top)
  return ray.ray.intersectPlane(ground,new V())
}
function hit(){
  const objects=Object.entries(pieces).filter(([,p])=>p.pivot.visible).map(([key,p])=>p.choices[displayed[key].i])
  return ray.intersectObjects(objects)[0]?.object.userData.key
}
let drag
grip.onpointerdown=canvas.onpointerdown=e=>{
  if(!design||drag) return
  canvas.setPointerCapture(e.pointerId)
  if(document.activeElement instanceof HTMLInputElement) document.activeElement.blur()
  const start=point(e)
  const key=e.currentTarget===grip?selected:mode==='Walk'?null:hit()||null
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,start,key,moved:false,
    yaw,tilt,azimuth,pitch,pan:e.shiftKey||e.button!==0}
}
function place(p){
  draft.x=Math.round(p.x*100)/100
  draft.y=Math.round(p.y*100)/100
  repaint()
}
function reveal(){
  panel.hidden=false
  resize()
}
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId) return
  dirty=true
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)<4&&!drag.moved) return
  drag.moved=true
  if(mode==='Walk'){
    if(portrait&&seated) portraitAngle-=e.movementX*.009
    else if(portrait) player.rotation.z+=e.movementX*.009
    else {yaw=drag.yaw-dx*.006;tilt=T.MathUtils.clamp(drag.tilt+dy*.003,eyeView?-1.36:-.12,eyeView?1.17:.47)}
  } else if(drag.key&&!fixed.has(drag.key)&&!drag.pan){
    if(!drag.item){
      if(!selectPiece(drag.key)) return
      drag.item={...draft}
    }
    const delta=point(e).sub(drag.start)
    place(delta.add(new V(drag.item.x,drag.item.y,0)))
  } else if(mode==='Plan'||drag.pan){
    target.add(drag.start.clone().sub(point(e)))
  } else {
    azimuth=drag.azimuth-dx*.007
    pitch=T.MathUtils.clamp(drag.pitch+dy*.005,.36,1.53)
  }
}
canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId) return
  if(!drag.moved&&!drag.pan&&mode!=='Walk') selectPiece(drag.key)
  if(selected&&panel.hidden) reveal()
  drag=null
}
canvas.onpointercancel=e=>{
  if(drag?.id!==e.pointerId) return
  if(selected&&panel.hidden) edit(null)
  drag=null
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{
  const before=point(e)
  magnify(Math.exp(-e.deltaY*.0013))
  if(mode!=='Walk') target.add(before.sub(point(e)))
}
function rotate(delta=90){
  if(draft&&!fixed.has(selected)){draft.a=(draft.a+delta+360)%360;repaint()}
}
function updateInventory(){
  const list=$('#inventory')
  const stored=Object.keys(design.items).filter(k=>design.items[k].stored)
  list.replaceChildren(new Option(stored.length?`All · ${stored.length} aside`:'All objects',''))
  if(stored.length){
    const group=document.createElement('optgroup')
    group.label='Set aside · select to bring back'
    for(const k of stored){
      const option=new Option(labels[k],k)
      option.className='stored'
      group.append(option)
    }
    list.append(group)
  }
  for(const [room,entries] of Object.entries(rooms)){
    const group=document.createElement('optgroup')
    group.label=room
    for(const [k,label] of Object.entries(entries)){
      const parent=storedBy(k,design.items)
      if(parent===k) continue
      const option=new Option(label+(fixed.has(k)?' · fixed':parent?` · with ${labels[parent]}`:staged(design.items[k])?' · staging':''),k)
      option.disabled=!!parent
      group.append(option)
    }
    list.append(group)
  }
}
function bindEditor(){
  grip.onclick=()=>message('Drag this handle or use the arrow keys')
  $('#fitPiece').onclick=()=>{
    const fit=nearby(selected,displayed,blocks,walls)
    if(!fit) return message('No nearby space · drag farther or set another piece aside')
    draft=fit
    repaint()
    message('Nearby position preview · click away to apply')
  }
  $('#inventory').onchange=e=>{
    if(!e.target.value) return
    reset(stagingView||staged(design.items[e.target.value]))
    edit(e.target.value)
  }
  $('#focus').onclick=()=>{
    zoom=Math.min(4.2,5/Math.max(draft.w,draft.d))
    target.set(draft.x,draft.y,draft.z+.22)
    if(mode==='Dollhouse'&&selected==='makeup'){
      pitch=.39
      azimuth=.38
      target.z=.69
      zoom=3.75
    }
    resize()
    repaint()
  }
  $('#surface').onchange=e=>{
    draft=transfer(selected,draft,e.target.value,design.items)
    repaint()
  }
  for(const [id,key] of Object.entries({x:'x',y:'y',angle:'a',width:'w',depth:'d'})){
    const field=$('#'+id)
    field.required=true
    field.oninput=()=>{
      if(field.validity.valid){
        const value=field.valueAsNumber
        draft[key]=key==='a'?((value%360)+360)%360:value/100
      }
      repaint()
    }
    field.onkeydown=e=>{if(e.key==='Enter'){field.blur();repaint()}}
  }
  $('#resetSize').onclick=()=>{
    draft.w=sizes[selected][2]
    draft.d=sizes[selected][3]
    repaint()
  }
  $('#resetPiece').onclick=()=>{
    const original=startingDesign(design.style,blocks,walls).items[selected]
    draft=decor(selected)?transfer(selected,original,original.parent,design.items):original
    $('#surface').value=draft.parent
    finishOptions()
    repaint()
  }
  $('#finish').onchange=repaint
  $('#custom').oninput=e=>paint(e.target.value)
  $('#unpaint').onclick=()=>paint(null)
  try{
    const saved=localStorage.getItem(swatchStorage)
    if(saved!==null){
      const colors=JSON.parse(saved)
      if(!Array.isArray(colors)||colors.length!==7||colors.some(hex=>typeof hex!=='string'||!/^#[0-9a-f]{6}$/.test(hex))||new Set(colors).size!==7)
        throw new Error('Invalid saved finish colors')
      swatches=colors
    }
  }catch(error){
    console.warn('Could not read saved finish colors',error)
  }
  drawSwatches()
  $('#turn').onclick=()=>rotate()
  $('#back').onclick=()=>rotate(-15)
  $('#cancel').onclick=()=>edit(null)
  $('#store').onclick=()=>{
    const item={...design.items[selected],stored:true}
    commit({...design,items:{...design.items,[selected]:item}})
    message('Set aside · bring back from All objects')
  }
  $('#apply').onclick=()=>{
    if(selectPiece(null)) message(swatchStorageError?'Changes applied · finish colors could not be saved in this browser':'Changes applied')
  }
  $('#undo').onclick=()=>historyStep(past,future)
  $('#redo').onclick=()=>historyStep(future,past)
}
function miniature(room,items){
  const plan=document.createElement('canvas')
  const area=rect(bounds[room]),scale=64
  plan.width=Math.round((area.w+.25)*scale)
  plan.height=Math.round((area.d+.25)*scale)
  const ctx=plan.getContext('2d')
  ctx.translate(plan.width/2,plan.height/2)
  ctx.scale(scale,-scale)
  ctx.translate(-area.x,-area.y)
  function box(t,color){
    ctx.save()
    ctx.translate(t.x,t.y)
    ctx.rotate(rad(t.a))
    ctx.fillStyle=color
    ctx.fillRect(-t.w/2,-t.d/2,t.w,t.d)
    ctx.restore()
  }
  box(area,'#fff6e1')
  for(const t of blocks) box(t,'#665347')
  if(!room) box(items.rug,'#edcfaa')
  for(const [k,t] of Object.entries(items)){
    if(!solid(k,t)) continue
    for(const p of footprint(k,t)) box(p,({bed:'#759477',single:'#759477',tank:'#3e9392',sofa:'#c7604c',
      plant:'#38725b',palm:'#38725b',wardrobe:'#74533e',console:'#503635'})[k]||'#c99064')
    if(k==='bed'||k==='single'){
      const offset=t.d/2-.26
      box({...t,x:t.x-offset*Math.sin(rad(t.a)),y:t.y+offset*Math.cos(rad(t.a)),w:t.w*.8,d:.32},'#fff6e1')
    }
  }
  return plan
}
function browse(room){
  bedroom=room
  const area=rect(bounds[room])
  target.set(area.x,area.y,0)
  $('#bedrooms').childNodes.forEach((button,i)=>button.classList.toggle('on',room===i))
  const list=$('#ideas')
  list.replaceChildren()
  list.scrollTop=list.scrollLeft=0
  for(const idea of ideas[room]){
    const result=arrange(room,idea,design.items,blocks,walls)
    const button=document.createElement('button')
    button.append(miniature(room,result.items),idea.name)
    if(result.error) button.title=result.error
    button.onclick=()=>{
      proposal=result
      for(const b of list.children){
        b.classList.toggle('on',b===button)
        b.setAttribute('aria-pressed',b===button)
      }
      $('#fit').textContent=result.error||(result.recall.length?`Apply brings back: ${result.recall.join(', ')}`:`${idea.name} · Preview only. Keeps your sizes and colors.`)
      $('#fit').classList.toggle('invalid',!!result.error)
      $('#useIdea').disabled=!!result.error
      resize()
      repaint()
    }
    list.append(button)
  }
  list.firstChild.click()
}
function closeIdeas(apply){
  const next=proposal
  proposal=null
  chooser.close()
  target.copy(previousView.target)
  view(previousView.mode)
  if(apply){
    commit({...design,items:next.items})
    if(next.recall.length) message(`Brought back: ${next.recall.join(', ')}`)
  }
}
async function renderStill(){
  const dialog=$('#photo'),status=$('#photo p'),image=$('#photo img'),link=$('#photo a')
  const width=innerWidth,height=innerHeight,scale=Math.min(2,2400/Math.max(width,height))
  const output=document.createElement('canvas')
  output.width=Math.round(width*scale)
  output.height=Math.round(height*scale)
  const ctx=output.getContext('2d')
  const cam=camera().clone(),direction=sun.position.clone()
  const contacts=Object.values(pieces).map(p=>p.contact)
  const bumps=materials.filter(({mat})=>mat.bumpMap).map(({mat})=>[mat,mat.bumpScale])
  const background=scene.background
  const exposure=renderer.toneMappingExposure,mapping=renderer.toneMapping
  image.hidden=link.hidden=true
  status.textContent='Preparing light and materials…'
  rendering=true
  dialog.showModal()
  try{
    renderer.setPixelRatio(1)
    renderer.setSize(output.width,output.height,false)
    renderer.toneMapping=T.AgXToneMapping
    renderer.toneMappingExposure=1.32
    if(!background) scene.background=new T.Color(0xffe8ca).lerp(new T.Color(0x494158),1-sky.intensity/1.55)
    for(const contact of contacts) contact.scale.setScalar(1.16)
    for(const [mat,bump] of bumps) mat.bumpScale=bump*1.65
    const samples=mode==='Plan'?4:8
    for(let i=0;i<samples;i++){
      status.textContent=`Soft shadows · ${i+1} / ${samples}`
      await new Promise(requestAnimationFrame)
      if(!dialog.open) return
      const a=i*2.4,r=.95*Math.sqrt((i+.5)/samples)
      sun.position.copy(direction).add(new V(Math.cos(a)*r,Math.sin(a)*r,0))
      cam.setViewOffset(output.width,output.height,.45*Math.cos(a),.45*Math.sin(a),output.width,output.height)
      renderer.shadowMap.needsUpdate=true
      renderer.render(scene,cam)
      ctx.globalAlpha=1/(i+1)
      ctx.drawImage(canvas,0,0)
    }
    const png=output.toDataURL('image/png')
    if(!png.startsWith('data:image/png')) throw Error('PNG encoding failed')
    image.src=link.href=png
    await image.decode()
    image.hidden=link.hidden=false
    status.textContent=`${mode} · ${output.width} × ${output.height}`
  }catch(error){
    console.error(error)
    status.textContent='Could not render this view. Try a smaller window.'
  }finally{
    sun.position.copy(direction)
    scene.background=background
    for(const contact of contacts) contact.scale.setScalar(1)
    for(const [mat,bump] of bumps) mat.bumpScale=bump
    renderer.toneMapping=mapping
    renderer.toneMappingExposure=exposure
    rendering=false
    resize()
    repaint()
  }
}
function bind(){
  bindEditor()
  $('#render').onclick=renderStill
  $('#photo button').onclick=()=>$('#photo').close()
  $('#layouts').textContent=`Layouts · ${ideas[0].length}`
  $('#layouts').title=`Living room · ${ideas[0].length} layouts / Bedroom · ${ideas[1].length}`
  const menus=$('#menus')
  let original=null
  function closeMenu(apply=false){
    if(original){
      const next=design
      design=original
      original=null
      if(apply) commit(next)
      else repaint()
    }
    menus.hidden=true
    for(const b of document.querySelectorAll('[data-menu]')) b.setAttribute('aria-expanded','false')
  }
  function compare(next,name){
    original??=design
    design=next
    $('#compare span').textContent=name
    $('#accept').disabled=false
    repaint()
  }
  for(const b of document.querySelectorAll('[data-menu]')){
    b.onclick=()=>{
      const id=b.dataset.menu
      const open=menus.hidden||$('#'+id).hidden
      closeMenu()
      if(!open) return
      const catalog=id==='styles'||id==='finishes'
      for(const el of menus.children) el.hidden=el.id!==id&&!(catalog&&el.id==='compare')
      $('#compare span').textContent='Choose a preview'
      $('#accept').disabled=true
      b.setAttribute('aria-expanded','true')
      menus.hidden=false
      menus.style.top=catalog?'auto':$('.categories').getBoundingClientRect().bottom+6+'px'
      menus.style.bottom=catalog?'12px':'auto'
    }
  }
  document.addEventListener('pointerdown',e=>{
    if(!menus.hidden&&!e.target.closest('#menus,[data-menu]')) closeMenu()
  },true)
  $('#accept').onclick=()=>closeMenu(true)
  $('#discard').onclick=()=>closeMenu()
  for(const id of ['save','restore','stage','inventory','views','palettes']){
    $('#'+id).addEventListener(id==='inventory'?'change':'click',()=>closeMenu())
  }
  $('#layouts').onclick=()=>{
    previousView={mode,target:target.clone()}
    chooser.showModal()
    view('Plan')
    browse(0)
  }
  Array.from($('#bedrooms').children).forEach((b,i)=>b.onclick=()=>browse(i))
  $('#closeIdeas').onclick=()=>closeIdeas(false)
  chooser.oncancel=e=>{e.preventDefault();closeIdeas(false)}
  $('#useIdea').onclick=()=>closeIdeas(true)
  window.onresize=resize
  window.onblur=()=>keys.clear()
  window.onkeydown=e=>{
    if(chooser.open||$('#photo').open) return
    const k=e.key.toLowerCase()
    if(!menus.hidden&&k==='escape'){closeMenu();return}
    if(original) return
    if(k==='escape') {drag=null;if(selected) edit(null);else view(mode);return}
    if(mode==='Walk'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(k==='e'||k==='v')){
      e.preventDefault()
      if(!e.repeat) k==='e'?sit():lookOutside()
      return
    }
    if(e.target.matches('input,select')) return
    if((e.ctrlKey||e.metaKey)&&(k==='z'||k==='y')){
      e.preventDefault()
      if(selected) edit(null)
      else if(k==='y'||e.shiftKey) historyStep(future,past)
      else historyStep(past,future)
      return
    }
    if(selected&&!fixed.has(selected)&&k.startsWith('arrow')){
      e.preventDefault()
      const step=e.shiftKey?.10:.01
      draft.x+=step*((k==='arrowright')-(k==='arrowleft'))
      draft.y+=step*((k==='arrowup')-(k==='arrowdown'))
      repaint()
      return
    }
    if(k==='r'&&!e.repeat) rotate()
    keys.add(({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'})[k]||k)
  }
  window.onkeyup=e=>keys.delete(({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase())
  document.querySelectorAll('[data-key]').forEach(b=>{
    b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)}
    b.onlostpointercapture=()=>keys.delete(b.dataset.key)
  })
  document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>view(b.textContent))
  $('#plus').onclick=()=>magnify(1.25)
  $('#minus').onclick=()=>magnify(.8)
  $('#home').onclick=()=>reset()
  $('#stage').onclick=()=>{
    reset(!stagingView)
    if(stagingView) message('Drag furniture onto the mat and back')
  }
  $('#sit').onclick=sit
  $('#seat').onchange=walkControls
  $('#window').onclick=lookOutside
  $('#face').onclick=()=>{
    portrait=!portrait
    portraitAngle=player.rotation.z+(seated?.lying?1.24:seated?.74:.12)
    walkControls()
  }
  $('#light').oninput=e=>lighting(e.target.valueAsNumber)
  $('#light').onchange=e=>{
    const time=e.target.valueAsNumber
    if(time!==design.time) commit({...design,time,night:time<360||time>=1140})
  }
  $('#save').onclick=()=>{
    try{
      localStorage.setItem(storage,JSON.stringify(design))
      message('Saved in this browser')
    }catch {message('Storage unavailable — not saved')}
  }
  $('#restore').onclick=()=>{
    try {
      const saved=JSON.parse(localStorage.getItem(storage))
      if(!saved) return message('Save a design first')
      const next=restoreDesign(saved)
      const conflicts=[]
      if(saved.version<4||saved.version===undefined){
        for(const k of ['wardrobe','desk','deskChair']){
          if(!placementError(k,next.items,blocks,walls)) continue
          const fit=nearby(k,next.items,blocks,walls)
          if(fit) next.items=preview(next.items,k,fit)
          else conflicts.push(labels[k])
        }
      }
      for(const [k,item] of Object.entries(next.items)){
        if(!item.stored&&!item.parent&&!fixed.has(k)&&placementError(k,next.items,blocks,walls)&&!conflicts.includes(labels[k]))
          conflicts.push(labels[k])
      }
      commit(next)
      message(conflicts.length?`Check clearance: ${conflicts.join(', ')}`:'Saved design restored')
    } catch(error) {console.warn(error);message('Could not read saved design')}
  }
  const colorNames=['Meadow','Amber','Sand','Jewel']
  palette.forEach((colors,i)=>{
    const button=document.createElement('button')
    button.title=colorNames[i]
    button.setAttribute('aria-label',colorNames[i])
    for(const index of [1,2,3,4]){
      const chip=document.createElement('i')
      chip.style.background=colors[index]
      button.append(chip)
    }
    button.append(colorNames[i])
    button.onclick=()=>{if(i!==design.palette) commit({...design,palette:i})}
    $('#palettes').append(button)
  })
  buttons('#styles','sofa',i=>{
    const items={...design.items}
    for(const [key,item] of Object.entries(items)) if(variants(key)) items[key]={...item,i}
    compare({...design,style:i,items},styles[i])
  })
  styles.forEach((style,i)=>{
    const button=document.createElement('button')
    const image=new Image()
    image.alt=''
    image.src=finishesMaps[i]?.image.toDataURL()||thumbnail('sofa',0)
    button.append(image,style)
    button.onclick=()=>compare({...design,finish:i},style)
    $('#finishes').append(button)
  })
}
try {
  await load()
  design=startingDesign(0,blocks,walls)
  bind()
  view(mode)
  reset(true)
  $('header').inert=false
  notice.hidden=true
  requestAnimationFrame(animate)
} catch(error) {
  console.error(error)
  notice.textContent='Could not open the apartment. Check the local export and WebGL.'
}
