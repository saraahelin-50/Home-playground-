import * as T from 'three'
import {RoundedBoxGeometry} from './round.js'

export const styles = ['Urban Botanical','Retro 70s','Japandi','Maximalist',
  'Nordic pine','Bauhaus','Art Deco','Coastal cottage','Industrial loft',
  'Mid-century','Soft minimal','Paris salon','Riviera','Gothenburg café',
  'Shaker','Space age','Vienna velvet','Summer cabin','Gallery steel',
  'New Nordic','Memphis','Scallop club','Country house','Modern atelier']

// Wall treatments tile in metres, with the same repeat on perpendicular walls.
export function treatment(i){
  const tile=document.createElement('canvas')
  tile.width=tile.height=256
  const c=tile.getContext('2d')
  const colors=['#fff9ea','#ddaa76','#e3d8bc','#bd948c','#efe6d0','#d8dbe1','#d7be98','#c0d6d4','#aeaaa1',
    '#eac499','#f4edde','#dcc6bf','#f6e1b4','#b6c6b6','#d2d2bc','#dddced','#c3a2a3','#bba083','#babfcb',
    '#d2dbd6','#fbd0bc','#dfbdca','#e1d7be','#c5c1b9']
  c.fillStyle=colors[i]
  c.fillRect(0,0,256,256)
  c.fillStyle='#57381e2b'
  c.strokeStyle='#50352147'
  c.lineWidth=3
  const step=[64,32,128,64,16][Math.floor(i/5)]
  for(let y=0;y<256;y+=step) for(let x=0;x<256;x+=step){
    c.beginPath()
    switch(i%5){
      case 0:
        c.moveTo(x,y);c.lineTo(x+step,y+step);c.stroke()
        break
      case 1:
        c.arc(x+step/2,y+step/2,step*.46,Math.PI,2*Math.PI);c.stroke()
        break
      case 2:
        c.strokeRect(x+4,y+4,step-8,step-8)
        break
      case 3:
        c.fillRect(x,y,step,2);c.fillRect(x+(y/step%2)*step/2,y,2,step)
        break
      case 4:
        c.fillRect(x,y,step*.18,step)
    }
  }
  const map=new T.CanvasTexture(tile)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}
export const palette = [
  ['#805038','#80906b','#838646','#cd623c','#ae5939','#f9e5c6'],
  ['#884723','#eab264','#c8541e','#f2b039','#974332','#ffe0ab'],
  ['#b99068','#d6c7b1','#ddd0b9','#898967','#b49778','#fff1dc'],
  ['#552b36','#176865','#b63263','#f39538','#384777','#ffdea6']
]
export const names = {
  sofa:['Moss loveseat','Tangerine cloud','Oak daybed','Berry fan'],
  table:['Walnut tripod','Tulip table','Low tea table','Jewel tiers'],
  bed:['Classic linen','Sleek platform','Low timber','Shell bed',
    'Canopy bed','Channel headboard','Storage bed','Scalloped bed'],
  single:['Sage quilt','Sunset bed','Low platform','Shell bed',
    'Canopy single','Channel headboard','Storage single','Scalloped single'],
  desk:['Window desk','Studio desk','Trestle desk','Salon desk'],
  study:['Writing desk','Studio desk','Trestle desk','Salon desk'],
  plant:['Rubber tree','Potted palm','Olive sprig','Fanfare'],
  bedShelf:['Natural oak shelves','Walnut shelves','Pale shelves','Painted shelves']
}
const sphere = new T.SphereGeometry(1,32,22)
function add(parent,geo,color,x,y,z) {
  const material = color.isMaterial ? color : new T.MeshStandardMaterial({color,roughness:.82})
  const m = new T.Mesh(geo,material)
  m.position.set(x,y,z)
  m.castShadow = m.receiveShadow = true
  parent.add(m)
  return m
}
function namedMaterial(color,name) {
  return new T.MeshStandardMaterial({color,roughness:.82,name})
}
function ball(p,c,x,y,z,a,b,h) {
  const m = add(p,sphere,c,x,y,z)
  m.scale.set(a,b,h)
  return m
}
function box(p,c,x,y,z,a,b,h,r=.025) {
  return add(p,new RoundedBoxGeometry(a,b,h,3,r),c,x,y,z)
}
export function sofaBlanket(x,y) {
  const p=new T.Group(),blanket=namedMaterial(palette[0][1],'Couch blanket')
  box(p,blanket,x-.38,y-.105,.555,.39,.45,.035,.025)
  box(p,blanket,x-.38,y-.355,.44,.39,.12,.19,.025)
  return p
}
function disc(p,c,x,y,z,r,h,base=r) {
  const m = add(p,new T.CylinderGeometry(r,base,h,40),c,x,y,z)
  m.rotation.x=Math.PI/2
  return m
}
function thread(p,c,points,r) {
  const path = new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  return add(p,new T.TubeGeometry(path,18,r,6),c,0,0,0)
}
function group(p,x,y,z) {
  const g=new T.Group()
  g.position.set(x,y,z)
  p.add(g)
  return g
}

export function fixedTable([x,y,w,d],height,grain){
  const p=new T.Group()
  const r=w/2, end=d/2-r, south=-d/2
  const shape=new T.Shape()
  shape.moveTo(-r,south)
  shape.lineTo(r,south)
  shape.lineTo(r,end)
  shape.absarc(0,end,r,0,Math.PI,false)
  shape.closePath()
  const top=new T.ExtrudeGeometry(shape,{depth:.032,bevelSegments:4,bevelSize:.004,bevelThickness:.004,curveSegments:36})
  const {position,uv}=top.attributes
  const tones=['#d9a16d','#d29a63','#e1ad77','#d69c65','#dda570','#d29a64']
  // Long alternating staves with the same continuous rounded edge.
  const canvas=document.createElement('canvas')
  canvas.width=512
  canvas.height=1024
  const ctx=canvas.getContext('2d')
  for(let i=0;i<12;i++){
    ctx.fillStyle=tones[i%tones.length]
    ctx.fillRect(i*43,0,43,1024)
    ctx.fillStyle='#78442138'
    ctx.fillRect(i*43,0,1,1024)
  }
  const wood=new T.CanvasTexture(canvas)
  wood.colorSpace=T.SRGBColorSpace
  for(let i=0;i<position.count;i++){
    uv.setXY(i,position.getX(i)/w+.5,position.getY(i)/d+.5)
  }
  const timber=new T.MeshStandardMaterial({map:wood,bumpMap:grain,bumpScale:.003,roughness:.54})
  add(p,top,timber,x,y,height-.036)
  const metal=new T.MeshStandardMaterial({color:'#c4c7c9',metalness:.42,roughness:.31})
  disc(p,metal,x,y+end+.12,(height-.04)/2,.029,height-.04)
  disc(p,metal,x,y+end+.12,height-.05,.065,.02)
  disc(p,metal,x,y+end+.12,.014,.034,.028)
  return p
}

export function cornerWardrobe([x,y]){
  const p=new T.Group()
  const body=group(p,0,0,.012*(1-2/2.1))
  body.scale.z=2/2.1
  const white=new T.MeshStandardMaterial({color:'#eee8de',name:'Wardrobe - Warm White'})
  const slot=new T.MeshStandardMaterial({color:'#58483c',name:'Wardrobe - Drawer Recess'})
  const mirror=new T.MeshStandardMaterial({color:'#a6c2c3',roughness:.15,metalness:.18,name:'Wardrobe - Mirror'})
  for(let i=0;i<3;i++){
    const u=x-.8+i*.5
    box(body,white,u,y-.414,1.062,.5,.022,2.1,.003)
    for(const s of [-1,1]) box(body,white,u+s*.242,y-.25,1.062,.016,.35,2.1,.002)
    for(const z of [.022,.9415,1.311,1.681,2.102]) box(body,white,u,y-.25,z,.47,.35,.02,.003)
    for(let j=0;j<4;j++){
      const z=.145+j*.225
      box(body,white,u,y-.095,z,.465,.04,.221,.006)
      box(body,slot,u,y-.076,z+.084,.11,.004,.014,.002)
    }
  }
  box(body,white,x+.75,y,1.062,.6,.85,2.1,.009)
  box(body,mirror,x+.449,y+.175,1.062,.004,.50,2.04,.002)
  for(let i=0;i<2;i++) box(body,white,x+.6+i*.3,y+.413,1.062,.297,.024,2.098,.005)
  return p
}

export function wardrobeExtension([x,y]){
  const p=new T.Group()
  const white=new T.MeshStandardMaterial({color:'#eee8de',name:'Wardrobe - Warm White'})
  const slot=new T.MeshStandardMaterial({color:'#58483c',name:'Wardrobe - Drawer Recess'})
  for(const s of [-1,1]) box(p,white,x+s*.34,y,1.012,.02,.6,2,.003)
  box(p,white,x,y-.29,1.012,.66,.02,2,.003)
  for(const z of [.022,.9415,1.311,1.681,2.002]) box(p,white,x,y,z,.66,.56,.02,.003)
  for(let i=0;i<4;i++){
    const z=.145+i*.225
    box(p,white,x,y+.269,z,.63,.022,.221,.006)
    box(p,slot,x,y+.253,z+.084,.11,.004,.014,.002)
  }
  return p
}

export function makeupTable([x,y]){
  const p=new T.Group(),frame=new T.MeshStandardMaterial({color:'#282528',roughness:.57,metalness:.28})
  const mirror=group(p,0,0,.78*(1-(1.32-.78)/(1.391-.78)))
  mirror.scale.z=(1.32-.78)/(1.391-.78)
  box(p,frame,x,y,.768,1,.42,.024,.012)
  box(p,frame,x,y,.704,.958,.395,.109,.01)
  box(p,'#393639',x,y-.198,.704,.61,.012,.1,.005)
  box(p,'#100f11',x,y-.205,.738,.157,.008,.014,.004)
  for(const s of [-1,1]){
    for(const j of [-1,1]){
      disc(p,frame,x+s*.459,y+j*.177,.34,.01,.68)
      disc(p,frame,x+s*.459,y+j*.177,.012,.016,.016)
    }
    thread(p,frame,[[.459,-.177],[.459,.105],[.44,.16],[.38,.177],[0,.177]].map(([u,v])=>[x+s*u,y+v,.18]),.008)
    thread(mirror,frame,[[.31,.775],[.31,1.01],[.302,1.085],[.266,1.127],[.16,1.145]].map(([u,z])=>[x+s*u,y+.177,z]),.009)
  }
  for(const [radius,depth,color] of [[.18,.018,frame],[.169,.021,new T.MeshStandardMaterial({color:'#d2dfeb',metalness:.23,roughness:.16})]]){
    const shape=new T.Shape()
    shape.absarc(0,.066,radius,0,Math.PI)
    shape.absarc(0,-.066,radius,Math.PI,2*Math.PI)
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:28})
    add(mirror,geo,color,x,y+.188,1.145).rotation.x=Math.PI/2
  }
  return p
}

export function makeupPouffe([x,y]){
  const p=new T.Group()
  const fabric=new T.MeshStandardMaterial({color:'#d8d1c5',roughness:.94,name:'Pouffe - Boucle'})
  const base=new T.MeshStandardMaterial({color:'#25211f',roughness:.52,metalness:.12,name:'Pouffe - Feet'})
  const seam=new T.MeshStandardMaterial({color:'#c6beaf',roughness:.98,name:'Pouffe - Cushion seam'})

  box(p,fabric,x,y,.252,.52,.52,.44,.12)
  ball(p,fabric,x,y,.466,.255,.255,.055)
  ball(p,seam,x,y-.502,.408,.018,.018,.012)
  for(let i=0;i<12;i++){
    const a=i*Math.PI*2/12
    ball(p,fabric,x+.255*Math.cos(a),y+.255*Math.sin(a),.392,.012,.012,.016)
  }
  for(const s of [-1,1]){
    disc(p,base,x+s*.185,y-.19,.018,.025,.032)
    disc(p,base,x+s*.185,y+.19,.018,.025,.032)
  }
  box(p,base,x+.285,y-.08,.262,.055,.09,.02,.025)
  return p
}

export function aquariumStand(bounds){
  const p=new T.Group()
  p.name='Aquarium stand'
  const white=namedMaterial('#f1f0eb','Aquarium cabinet')
  const metal=new T.MeshStandardMaterial({color:'#b8b8b2',metalness:.55,roughness:.36,name:'Aquarium handles'})
  const {min,max}=bounds, x=(min.x+max.x)/2, y=(min.y+max.y)/2
  const w=max.x-min.x, d=max.y-min.y, bottom=min.z, top=.412
  const bodyBottom=bottom+.022, bodyTop=top-.02, mid=(bodyBottom+bodyTop)/2
  box(p,white,x,y,bottom+.011,w,d,.022,.002).name='Plinth'
  box(p,white,x,y,top-.01,w,d,.02,.002).name='Top'
  for(const s of [-1,1]){
    box(p,white,x+s*(w/2-.025),y+.008,mid,.018,d-.035,bodyTop-bodyBottom,.002)
    box(p,white,x+s*.132,y+.008,mid,.016,d-.035,bodyTop-bodyBottom,.002)
    box(p,white,x+s*.291,min.y+.033,mid,.316,.016,bodyTop-bodyBottom-.008,.003).name='Door'
    box(p,metal,x+s*.153,min.y+.019,mid+.018,.01,.012,.09,.003).name='Handle'
  }
  box(p,white,x,y+.008,mid,.25,d-.035,.018,.002).name='Shelf'
  return p
}

export function shoal(parent){
  const fish=Array.from({length:8},(_,i)=>{
    const p=group(parent,0,0,0)
    const copper=i%3?'#e87631':'#ffbd4e'
    ball(p,copper,0,0,0,.035,.01,.015)
    ball(p,'#ffe199',0,0,-.005,.029,.0103,.006)
    for(const s of [-1,1]) ball(p,'#251a19',.021,s*.008,.003,.003,.003,.003)
    const tail=ball(p,copper,-.036,0,0,.014,.003,.013)
    return {p,tail}
  })
  return time=>fish.forEach(({p,tail},i)=>{
    const t=time*(.32+.037*i)+i*2.4
    p.position.set(8.59+(.255+i*.015)*Math.sin(t),3.385+.067*Math.cos(t),.643+.023*i+.031*Math.sin(t*1.9))
    p.rotation.z=Math.atan2(-.067*Math.sin(t),(.255+i*.015)*Math.cos(t))+.08*Math.sin(t*19)
    tail.position.y=.009*Math.sin(t*23)
  })
}

export function plushRug([x,y,w,d]){
  const p=new T.Group()
  let seed=3471
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const nap=document.createElement('canvas')
  nap.width=1024
  nap.height=1254
  const ctx=nap.getContext('2d')
  ctx.fillStyle='#c9c9c9'
  ctx.fillRect(0,0,nap.width,nap.height)
  ctx.lineCap='round'
  const direction=(u,v)=>1.12+.41*Math.sin(13*u+2*Math.sin(9*v))+.26*Math.sin(24*v+5*u)
  for(let i=0;i<115000;i++){
    const u=rand(),v=rand(),a=direction(u,v)+rand()-.5
    const length=4+rand()*11
    ctx.strokeStyle=rand()<.53?'#ffffff8c':'#44444447'
    ctx.lineWidth=.6+rand()*1.6
    ctx.beginPath()
    ctx.moveTo(u*nap.width,v*nap.height)
    ctx.lineTo(u*nap.width+length*Math.cos(a),v*nap.height+length*Math.sin(a))
    ctx.stroke()
  }
  const map=new T.CanvasTexture(nap)
  const wool=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.007,roughness:1})
  box(p,wool,x,y,.034,w-.034,d-.034,.044,.022)
  // One batch of tapered tufts catches grazing light and breaks up the silhouette.
  const count=62000,points=new Float32Array(count*9),tones=new Float32Array(count*9)
  for(let i=0;i<count;i++){
    let u=rand(),v=rand()
    if(i%12===0) u=rand()<.5?.004:.996
    if(i%12===1) v=rand()<.5?.004:.996
    const X=x+(u-.5)*(w-.022),Y=y+(v-.5)*(d-.022)
    const a=direction(u,1-v)+1.45*(rand()-.5),r=.004+rand()*.014
    const dx=.004*Math.sin(a),dy=.004*Math.cos(a)
    points.set([X+dx,Y+dy,.041,X-dx,Y-dy,.041,X+r*Math.cos(a),Y-r*Math.sin(a),.059+rand()*.019],9*i)
    const light=.65+rand()*.48
    tones.fill(.59,9*i,9*i+6)
    tones.fill(light,9*i+6,9*i+9)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(points,3))
  geo.setAttribute('color',new T.BufferAttribute(tones,3))
  geo.computeVertexNormals()
  // Bias toward the backing normal to soften contrast between individual strands.
  const normals=geo.attributes.normal
  for(let i=0;i<normals.count;i++) normals.setZ(i,normals.getZ(i)+1.8)
  geo.normalizeNormals()
  const fibers=add(p,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:1}),0,0,0)
  fibers.castShadow=false
  fibers.raycast=()=>{}
  return p
}

function paintingTexture(index){
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=index===1||index===3||index===4?512:1024
  const c=canvas.getContext('2d')
  let seed=4107+index*997
  const rand=()=> (seed=seed*16807%2147483647)/2147483647

  if(index===1){
    const sky=c.createLinearGradient(0,0,0,512)
    sky.addColorStop(0,'#d9e6df');sky.addColorStop(.55,'#91a99a');sky.addColorStop(1,'#d9c99a')
    c.fillStyle=sky;c.fillRect(0,0,1024,512)
    c.fillStyle='#58705a'
    for(let i=0;i<30;i++){
      const x=rand()*1024,y=150+rand()*220
      c.beginPath();c.moveTo(x,y+70);c.bezierCurveTo(x-38,y+20,x-25,y-70,x,y-105);c.bezierCurveTo(x+34,y-42,x+30,y+28,x,y+70);c.fill()
    }
    c.fillStyle='#7f9e93';c.fillRect(0,330,1024,182)
    c.fillStyle='#e6dba8';c.beginPath();c.moveTo(512,330);c.bezierCurveTo(430,380,390,430,330,512);c.lineTo(700,512);c.bezierCurveTo(640,430,600,380,512,330);c.fill()
  }else if(index===2){
    c.fillStyle='#5b5148';c.fillRect(0,0,1024,1024)
    c.fillStyle='#c7b58f';c.beginPath();c.ellipse(510,450,310,390,0,0,Math.PI*2);c.fill()
    c.fillStyle='#2a2928';c.beginPath();c.moveTo(190,320);c.bezierCurveTo(360,40,730,30,850,350);c.lineTo(790,540);c.bezierCurveTo(590,430,390,430,230,560);c.fill()
    c.fillStyle='#ddd1b4';c.fillRect(300,540,420,120)
    c.fillStyle='#15191a'
    c.beginPath();c.ellipse(390,500,48,65,-.2,0,Math.PI*2);c.ellipse(630,500,48,65,.2,0,Math.PI*2);c.fill()
    c.strokeStyle='#2a2928';c.lineWidth=18;c.beginPath();c.moveTo(390,690);c.quadraticCurveTo(520,780,660,680);c.stroke()
  }else if(index===3){
    c.fillStyle='#d9d2c3';c.fillRect(0,0,1024,1024)
    for(let i=0;i<18;i++){
      c.fillStyle=['#c9b999','#e4dfd1','#a99f87','#b7793c','#7f7b6e'][i%5]
      c.globalAlpha=.65;c.beginPath();c.ellipse(rand()*1024,rand()*1024,120+rand()*220,60+rand()*180,rand()*Math.PI,0,Math.PI*2);c.fill()
    }
    c.globalAlpha=1;c.strokeStyle='#c99a48';c.lineWidth=26;c.beginPath();c.moveTo(120,800);c.bezierCurveTo(360,620,580,920,900,260);c.stroke()
  }else if(index===4){
    c.fillStyle='#6a8798';c.fillRect(0,0,1024,512)
    c.fillStyle='#2b5d68';c.fillRect(0,330,1024,182)
    c.fillStyle='#4a2419'
    for(let i=0;i<18;i++){
      const x=i*62-30
      c.beginPath();c.moveTo(x,340);c.bezierCurveTo(x-25,220,x+15,90,x+30,40);c.bezierCurveTo(x+60,120,x+55,250,x+100,340);c.fill()
    }
    const colors=['#d53b2f','#ec7b20','#f1b52c','#9d2f55','#2672a5','#7c9b4b']
    for(let i=0;i<280;i++){
      c.fillStyle=colors[i%colors.length];c.globalAlpha=.78
      c.beginPath();c.arc(rand()*1024,80+rand()*300,4+rand()*18,0,Math.PI*2);c.fill()
    }
  }else if(index===5){
    const sky=c.createLinearGradient(0,0,0,512)
    sky.addColorStop(0,'#dedacb');sky.addColorStop(.5,'#aeb7b1');sky.addColorStop(1,'#6e7d7c')
    c.fillStyle=sky;c.fillRect(0,0,1024,512)
    c.fillStyle='#9b8062';c.fillRect(0,260,1024,252)
    c.fillStyle='#c6c0ac';c.fillRect(0,330,1024,182)
    c.fillStyle='#667b78';for(let i=0;i<7;i++) c.fillRect(i*160,280+(i%2)*30,260,14)
  }else if(index===6){
    c.fillStyle='#ede5d8';c.fillRect(0,0,1024,1024)
    for(let i=0;i<30;i++){
      c.fillStyle=['#c6a58a','#d5bca4','#9e704f','#b98558','#8f9a86','#e9c6a1'][i%6]
      c.globalAlpha=.38+rand()*.35
      c.beginPath()
      c.moveTo(rand()*1024,-80)
      c.bezierCurveTo(rand()*1024,250+rand()*220,rand()*1024,650+rand()*220,rand()*1024,1100)
      c.lineTo(rand()*1024,1100)
      c.bezierCurveTo(rand()*1024,700+rand()*220,rand()*1024,300+rand()*220,rand()*1024,-80)
      c.fill()
    }
  }else{
    c.fillStyle='#789ba0';c.fillRect(0,0,1024,1024)
    for(let i=0;i<180;i++){
      c.fillStyle=['#d7d1c1','#5d7f86','#b39b79','#edf0e8','#2f5d68'][i%5]
      c.globalAlpha=.25+rand()*.5
      c.fillRect(rand()*1024,rand()*1024,20+rand()*160,8+rand()*80)
    }
  }
  c.globalAlpha=1
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  return map
}

export function wallPainting(index){
  const p=new T.Group()
  const ratios=[.72,1.18,1.12,.58,.62,.82,1.12]
  const h=ratios[index-1]
  const frame=new T.MeshStandardMaterial({color:index===2?'#322d29':index===3?'#b49a67':'#d8d1c2',roughness:.55,metalness:index===3?.12:0})
  box(p,frame,0,0,0,1.0,.06,h,.012)

  if(index===6){
    for(const sx of [-1,1]){
      const art=new T.MeshStandardMaterial({map:paintingTexture(index),roughness:.78})
      const panel=new T.Mesh(new T.PlaneGeometry(.43,h-.08),art)
      panel.rotation.x=Math.PI/2
      panel.position.set(sx*.245,-.032,0)
      p.add(panel)
    }
  }else{
    const art=new T.MeshStandardMaterial({map:paintingTexture(index),roughness:.78})
    const panel=new T.Mesh(new T.PlaneGeometry(.96,h-.04),art)
    panel.rotation.x=Math.PI/2
    panel.position.set(0,-.032,0)
    p.add(panel)
  }
  return p
}

export function furniture(key,i) {
  const p=new T.Group()
  const [wood,sage,seat,pop,,cream]=palette[i%4]
  const profile=(i-4)%5,frame=Math.floor((i-4)/5)
  const metal=new T.MeshStandardMaterial({color:frame===1?'#bf9559':'#64636a',metalness:.48,roughness:.28})
  const gold=i<4?'#ce903e':frame%2?metal:wood, retro=i===1, zen=i===2
  if(key==='sofa' || key==='single' || key==='bed') {
    const bed=key!=='sofa', w=key==='bed'?1.6:bed?1.25:1.37, d=bed?2:.73
    const y=bed?.9:-.29, h=zen?.19:.29
    const stand=namedMaterial(zen||profile===0?wood:seat,'Bed stand')
    box(p,bed?stand:zen||profile===0?wood:seat,0,0,h,w,d,.22,zen||profile===0?.03:.11)
    if(frame===2) box(p,bed?stand:wood,0,0,.125,w-.08,d-.08,.24)
    if(frame===3) box(p,bed?stand:metal,0,0,.205,w+(key==='bed'?0:.01),d,.04)
    for(const s of [-1,1]) {
      for(const j of [-1,1]) disc(p,bed?stand:zen?wood:gold,s*(w/2-.1),j*(d/2-.11),h/2,.032,h,.044)
      if(!bed) {
        box(p,seat,s*.277,.04,h+.15,.55,.61,.19,.09)
        if(profile===0||profile===4){
          box(p,gold,s*.635,0,.61,.067,.71,.066)
          for(const j of [-1,1]) disc(p,gold,s*.635,j*.29,.46,.022,.29)
        }else if(profile===1) box(p,pop,s*.602,0,.52,.157,.71,.35,.045)
        else if(zen) box(p,wood,s*.63,.01,.4,.08,.71,.06)
        else ball(p,seat,s*.594,0,.48,.098,.363,.164)
      }
    }
    if(i>=4){
      const count=[6,2,5,3,11][profile]+frame
      for(let j=0;j<count;j++){
        const u=(j+.5)/count-.5
        const height=[.52,.42,.75-.84*Math.abs(u),.49+.14*(j%2),.61][profile]+frame*.045
        const color=profile===4?gold:profile===0?wood:profile===3&&j%2?sage:seat
        box(p,color,u*(w-.06),y,h+height/2,(w-.08)/count*(profile===4?.4:.98),.155,height,profile===1?.025:.075)
        if(frame===2&&profile!==4) ball(p,pop,u*(w-.06),y+(bed?-.08:.08),h+height*.7,.024,.015,.024)
      }
      if(profile===4) box(p,gold,0,y,h+.61+frame*.045,w-.06,.14,.05)
    }else if(!bed || !zen) {
      const count=retro?3:zen?2:7
      for(let j=0;j<count;j++) {
        const t=(j+.5)/count-.5
        box(p,seat,t*(w-.08),y,h+.293-Math.abs(t)*.15,(w-.06)/count,.18,zen?.4:.62,.089)
      }
    }
    if(bed) {
      const linen=namedMaterial(cream,'Bed linen')
      const blanket=namedMaterial(sage,'Bed blanket')
      const throwMat=namedMaterial(pop,'Bed throw')
      const pillow=namedMaterial(cream,'Bed pillow')
      box(p,linen,0,0,h+.21,w,1.94,.22,.1)
      box(p,blanket,0,-.25,h+.33,w,1.48,.14,.07)
      box(p,throwMat,0,-.69,h+.385,w+(key==='bed'?0:.01),.46,.056)
      box(p,pillow,0,.64,h+.37,.85,.4,.18,.09)
      if(i>=24){
        if(i===24){
          for(const sx of [-1,1]) for(const sy of [-1,1])
            box(p,stand,sx*(w/2-.055),sy*(d/2-.055),h+.72,.07,.07,1.12,.025)
          box(p,stand,0,0,h+1.28,w,.07,.07,.025)
          box(p,stand,0,0,h+1.28,.07,d,.07,.025)
        }else if(i===25){
          box(p,stand,0,d/2-(key==='bed'?.065:.04),h+.62,w+(key==='bed'?0:.04),.13,.92,.07)
          for(let x=-1;x<=1;x++) box(p,stand,x*w*.28,d/2-.11,h+.62,.018,.025,.72,.008)
        }else if(i===26){
          box(p,stand,0,-d/2+.065,.22,w-.08,.12,.34,.025)
          for(const sx of [-1,1]) box(p,stand,sx*w*.24,-d/2+(key==='bed'?.0125:-.002),.23,w*.38,.025,.23,.015)
        }else{
          box(p,stand,0,d/2-(key==='bed'?.07:.05),h+.58,w+(key==='bed'?0:.04),.14,.76,.08)
          for(let x=-1;x<=1;x++) ball(p,stand,x*w*.28,d/2-.12,h+.95,.11,.06,.11)
        }
      }
    } else {
      const pillows=[namedMaterial(pop,'Couch pillow 1'),namedMaterial(cream,'Couch pillow 2')]
      const blanket=namedMaterial(sage,'Couch blanket')
      box(p,blanket,-w*.28,-.105,h+.265,.39,.45,.035,.025)
      box(p,blanket,-w*.28,-.355,h+.15,.39,.12,.19,.025)
      for(const s of [-1,1]){
        const pillow=pillows[s===-1?0:1]
        if(frame===0) box(p,pillow,s*.37,-.085,h+.39,.25,.11,.24,.035)
        else if(frame===3) disc(p,pillow,s*.38,-.08,h+.35,.109,.33).rotation.z=Math.PI/2
        else ball(p,pillow,s*.36,-.076,h+.38,.163,.086,.154).rotation.y=s*.26
      }
    }
  } else if(key==='plant') {
    disc(p,zen?cream:pop,0,0,.18,.16,.33,i>=4?.08+profile*.024:.11)
    disc(p,wood,0,0,.34,.144,.022)
    for(let j=0;j<(i>=4?8+profile*2+frame:zen?8:17);j++){
      const a=j*2.4, z=.5+j*.039
      const leaf=group(p,0,0,z)
      leaf.rotation.z=a
      ball(leaf,j%3?'#486436':zen?'#899363':'#9aaa3d',.14,0,.1,retro?.21:.16,zen?.037:.076,.018).rotation.y=-.61
      disc(p,wood,0,0,z/2,.009,z)
    }
  } else if(key.endsWith('Chair')) {
    const side=key==='leftChair'?-1:key==='rightChair'?1:0
    box(p,seat,0,0,.45,.39,.39,.11,.054)
    if(i>=4){
      const base=group(p,0,0,0)
      base.rotation.z=-side*Math.PI/2
      for(const s of [-1,1]) for(const j of [-1,1]) disc(base,gold,.15*s,.15*j,.21,.018,.42,.012)
      for(let j=0;j<=profile;j++) box(base,frame===0?wood:seat,.354*((j+.5)/(profile+1)-.5),.168,.67,.348/(profile+1),.051,.34+frame*.043)
      box(base,gold,0,.168,.84+frame*.0215,.373,.054,.038)
    }else{
      disc(p,wood,0,0,.235,.047,.44,.115)
      if(!zen) box(p,seat,.164*side,side?0:.17,.635,side?.06:.39,side?.38:.06,.375)
    }
  } else if(key==='bedShelf') {
    const shelf=[wood,wood,'#d8b27c','#c9bca1'][i%4]
    const bracket=['#64636a','#58483c','#8d7a64','#7b6d66'][i%4]
    for(const z of [0,.28,.56]){
      box(p,shelf,0,0,z,1.2,.22,.035)
      for(const s of [-1,1]){
        box(p,bracket,s*.43,-.015,z-.09,.025,.13,.18)
      }
    }
  } else {
    const table=key==='table'
    const h=(table?.369:.775)-.027, w=table?.57:1.04, d=table?.55:.51
    const y=0
    if(i>=4){
      if(table&&profile%2) disc(p,cream,0,0,h,w/2,.054)
      else box(p,frame===3?sage:wood,0,0,h,w,d,.054)
      for(const s of [-1,1]){
        if(profile===0||profile===2) box(p,gold,s*w*.36,0,h/2,.07,d*.68,h).rotation.y=s*(profile===2?.16:0)
        else for(const j of [-1,1]) disc(p,gold,s*w*.29,j*d*.29,h/2,.023,h,.015+frame*.006)
      }
      if(!table) box(p,frame%2?pop:wood,.21,0,h-.08,.44,.44,.105)
      if(frame===2) box(p,wood,0,0,.11,w*.6,d*.6,.027)
    }else{
      if(zen || !table) box(p,wood,0,y,h,w,d,.055)
      else disc(p,retro?cream:pop,0,y,h,w/2,.052)
      if(!zen && table){
        disc(p,gold,0,y,h/2,.042,h,.09)
        disc(p,retro?cream:gold,0,y,.065,w*.32,.1,.19)
        if(!retro) disc(p,sage,0,y,h*.5,w*.4,.034)
      } else for(const s of [-1,1]) box(p,wood,s*w*.37,y,h/2,.06,d*.8,h)
    }
  }
  if(key==='desk') p.scale.set(1.2/1.04,.8/.51,1)
  return p
}

export function doll() {
  const root=new T.Group(), body=group(root,0,0,.52)
  const skin='#edb393', yarn='#ba827d', rib='#d0998c', denim='#416184', milk='#fff1da'
  const head=group(body,0,-.014,.62)
  const face=ball(head,skin,0,0,0,.236,.217,.263)
  face.geometry=new T.SphereGeometry(1,72,52)
  const vertices=face.geometry.attributes.position
  for(let j=0;j<vertices.count;j++){
    const z=vertices.getZ(j)
    vertices.setY(j,vertices.getY(j)-.17*Math.max(0,-z)**1.5)
  }
  face.geometry.computeVertexNormals()
  const eyes=group(head,0,0,-.045), arms=[], legs=[]
  const silver=new T.MeshStandardMaterial({color:'#fafaff',metalness:.32,roughness:.2})
  for(const s of [-1,1]) {
    ball(head,skin,s*.227,0,-.054,.037,.031,.054)
    ball(head,'#db907c',s*.235,-.023,-.05,.016,.008,.029)
    ball(head,silver,s*.239,-.023,-.088,.012,.012,.012)
    const eye=group(eyes,s*.092,-.201,0)
    eye.rotation.z=s*.41
    eye.rotation.y=-s*.09
    ball(eye,'#fff5e8',0,0,0,.049,.013,.029)
    ball(eye,'#603925',0,-.009,0,.028,.01,.028)
    ball(eye,'#2c191a',0,-.016,.002,.018,.008,.021)
    ball(eye,'white',-.008,-.023,.012,.007,.004,.007)
    ball(eye,milk,.01,-.023,-.009,.003,.002,.003)
    thread(eye,'#472521',[[-.049*s,0,0],[-.019*s,-.014,.025],[.013*s,-.014,.028],[.053*s,0,.008]],.004)
    thread(head,'#cc9179',[[s*.056,-.21,.019],[s*.094,-.2,.031],[s*.14,-.174,.024]],.0025)
    const cheek=ball(head,'#ec9985',s*.136,-.17,-.097,.034,.006,.013)
    cheek.rotation.z=s*.68
    const arm=group(body,s*.162,0,.31)
    arms.push(arm)
    arm.rotation.y=-s*.13
    ball(arm,yarn,0,0,-.155,.079,.085,.222)
    disc(arm,rib,0,0,-.325,.066,.068)
    ball(arm,skin,0,0,-.398,.05,.052,.072)
    ball(arm,skin,-s*.028,-.04,-.383,.023,.028,.037)
    const leg=group(body,s*.084,0,0)
    legs.push(leg)
    box(leg,denim,0,0,-.119,.163,.18,.309,.075)
    const knee=group(leg,0,0,-.23)
    leg.userData.knee=knee
    box(knee,denim,0,0,-.066,.163,.18,.265,.07)
    box(knee,'#6482a0',0,0,-.168,.165,.184,.055,.02)
    box(knee,milk,0,-.036,-.245,.165,.255,.073,.033)
    box(knee,'#cf8a71',0,-.035,-.214,.16,.245,.088,.044)
    for(let k=0;k<3;k++) box(knee,milk,0,-.068-k*.023,-.172,.106,.012,.01)
  }
  ball(head,skin,0,-.223,-.093,.023,.019,.017)
  thread(head,'#9c5047',[[-.058,-.195,-.135],[-.033,-.198,-.146],[0,-.197,-.15],[.033,-.198,-.146],[.058,-.195,-.135]],.004)
  const dots=[]
  for(let i=0;i<6500;i++){
    const a=i*2.39996,b=Math.acos(1-1.25*i/6500)
    if(b>1.35+.57*Math.sin(a)+.024*Math.sin(7*a)) continue
    dots.push(.237*Math.cos(a)*Math.sin(b),.218*Math.sin(a)*Math.sin(b),.264*Math.cos(b))
  }
  const scalp=new T.BufferGeometry()
  scalp.setAttribute('position',new T.Float32BufferAttribute(dots,3))
  head.add(new T.Points(scalp,new T.PointsMaterial({color:'#714c40',size:.0026,transparent:true,opacity:.32})))
  box(body,yarn,0,0,.181,.357,.284,.439,.125)
  const collar=group(body,0,0,.366)
  collar.rotation.x=.16
  for(const z of [0,.047,.091]){
    add(collar,new T.TorusGeometry(.158,.05,16,64),yarn,0,0,z).scale.y=.85
  }
  disc(body,yarn,0,0,.023,.18,.094).scale.z=.815
  for(let j=0;j<62;j++){
    const a=j*Math.PI/31
    const stitch=ball(collar,rib,.205*Math.cos(a),.174*Math.sin(a),.045,.008,.008,.076)
    stitch.rotation.y=.1
    ball(body,rib,.18*Math.cos(a),.147*Math.sin(a),.023,.006,.006,.047)
  }
  return {root,animate(t,phase,moving,seated=false,lying=false){
    const swing=Math.sin(phase)*moving
    body.position.z=(lying?.16:seated?.085:.52)+.005*Math.sin(2.5*t)+.029*moving*Math.abs(Math.sin(phase))
    body.rotation.x=lying?-1.39:seated?.06:0
    head.rotation.z=.064*Math.sin(1.6*t)
    head.rotation.y=.034*Math.sin(t)
    eyes.scale.z=1-.97*Math.max(0,1-Math.abs(t%3.9-3.7)*13)
    legs.forEach((leg,j)=>{
      leg.rotation.x=seated?-1.49:(j?1:-1)*swing*.52
      leg.userData.knee.rotation.x=seated?1.34:0
      arms[j].rotation.x=seated?-.64:-leg.rotation.x*.82+.04*Math.sin(t*2+j)
    })
  }}
}
