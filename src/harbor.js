import * as T from 'three'

// Two original painted backdrops, in world space so the window frames have parallax.
function paint(east,night){
  const image=document.createElement('canvas')
  image.width=3072
  image.height=1536
  const c=image.getContext('2d')
  let seed=east?175:451
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)}
  function path(color,points,width=0){
    c.beginPath()
    for(const [x,y] of points) c.lineTo(x,y)
    if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
    else {c.fillStyle=color;c.fill()}
  }
  function wash(y,h,top,bottom){
    const g=c.createLinearGradient(0,y,0,y+h)
    g.addColorStop(0,top)
    g.addColorStop(1,bottom)
    rect(g,0,y,3072,h)
  }
  const ink=night?'#222940':'#395466'
  const sky=night?'#28315c':'#65aecf'
  rect(sky,0,0,3072,1536)
  wash(415,365,sky,night?'#f69d82':'#ffefd2')
  const sun=east?1680:1400
  const glow=c.createRadialGradient(sun,653,12,sun,653,180)
  glow.addColorStop(0,'#ffdfa780')
  glow.addColorStop(1,'#ffdfa700')
  rect(glow,sun-180,473,360,360)
  c.fillStyle='#fffae2'
  c.beginPath()
  c.arc(sun,653,night?17:31,0,Math.PI*2)
  c.fill()
  for(let i=0;i<62;i++){
    const x=rand()*3072,y=470+rand()*239
    c.fillStyle=night?'#ffb59833':'#fffaf069'
    c.beginPath()
    for(let j=0;j<5;j++) c.ellipse(x+j*26,y,24+rand()*36,3+rand()*12,0,0,Math.PI*2)
    c.fill()
  }
  for(let j=0;j<3;j++) for(let x=0;x<3072;x+=3){
    const y=718+j*22+13*Math.sin(x*.009+j*3)+6*Math.cos(x*.045)+rand()*4
    rect((night?['#986e83','#655672','#454563']:['#a5bdbe','#869fa7','#67888e'])[j],x,y,3,824-y)
  }
  function block(x,y,w,h,color,roof){
    rect(color,x,y,w,h)
    rect('#252a4238',x+w*.78,y,w*.22,h)
    if(roof){
      path(roof,[[x-2,y],[x+6,y-w*.27],[x+w-8,y-w*.27],[x+w+3,y]])
      rect(ink,x+w*.64,y-w*.35,4,w*.27)
    }
    const step=w>55?13:7
    for(let a=x+4;a<x+w-4;a+=step) for(let b=y+5;b<y+h-4;b+=step*1.2){
      const lit=rand()<.35
      rect(night?(lit?'#ffd799':'#263451'):(lit?'#e9e6cb':'#496277'),a,b,step*.39,step*.61)
    }
  }
  for(let x=0;x<3072;x+=23){
    const h=12+rand()*40
    block(x,800-h,24,h,night?'#534d67':'#c5ad96',ink)
  }
  const tower=east?1198:1675
  block(tower,612,42,185,night?'#323e60':'#7795a9')
  path('#e2e7eb66',[[tower,612],[tower+27,612],[tower+10,705],[tower+24,797],[tower,797]])
  for(let i=0;i<6;i++) rect(ink,tower+i*7,612,1,184)
  const church=east?1910:1505
  block(church,714,28,82,night?'#493f55':'#a05f4c')
  path(ink,[[church-3,714],[church+14,617],[church+32,714]])
  rect('#ffe29e',church+11,723,6,9)
  wash(796,185,night?'#855e78':'#7bb4bd',night?'#243855':'#316b80')
  for(let i=0;i<4200;i++){
    const x=rand()*3072,y=798+rand()*181
    rect(Math.abs(x-sun)<rand()*95?'#ffe0a5a6':'#ecffff38',x,y,2+rand()*24,1+rand()*2)
  }
  for(const x of east?[1775,1840,2000]:[1280,1350,1740]){
    const red=night?'#842f46':'#bd4e36'
    for(const sign of [-1,1]) path(red,[[x+sign*15,802],[x,747],[x,687]],4)
    path(red,[[x-61,742],[x,687],[x+27,736],[x-61,742]],2)
    path(red,[[x-63,742],[x+32,735]],6)
    path(ink,[[x-55,743],[x-55,775]],1)
    rect(red,x-8,737,21,18)
    rect('#ffdc91',x-2,684,4,4)
  }
  const bridge=east?1485:2060
  for(const x of [bridge-134,bridge+134]){
    for(const dx of [-9,9]) rect(ink,x+dx,657,6,174)
    for(const y of [666,697,773,806]) rect(ink,x-9,y,21,4)
    rect('#ffbe6b',x-9,653,5,4)
  }
  const cable=[]
  for(let u=-374;u<=374;u+=2){
    const y=662+87*(Math.abs(u)<=134?(1-(u/134)**2):1-(1-(Math.abs(u)-134)/240)**2)
    cable.push([bridge+u,y])
    if((u+374)%10===0) rect(ink,bridge+u,y,1,765-y)
  }
  path(ink,cable,3)
  rect(ink,bridge-374,763,748,8)
  rect(night?'#ffca80':'#e6d3b6',bridge-374,762,748,2)
  for(const x of [1310,1590,1920]){
    const y=x===1590?864:832
    rect('#fff2d3',x,y-13,65,14)
    rect(ink,x+4,y-10,59,5)
    rect('#e8b04d',x+19,y-21,33,8)
    path(ink,[[x-7,y],[x+74,y],[x+63,y+10],[x+1,y+10]])
    path('#fff5d4aa',[[x,y+8],[x-90,y+16],[x-14,y+5]])
  }
  for(let row=0;row<4;row++){
    for(let x=-8;x<3072;){
      const w=60+rand()*54,y=937+row*142+rand()*60
      const fronts=night?['#3a4158','#504459','#725053']:['#e2b479','#b76652','#e6cfac','#a9b6ad']
      block(x,y,w,215,fronts[Math.floor(rand()*fronts.length)],night?'#272737':rand()<.5?'#824a41':'#526170')
      x+=w
    }
  }
  const texture=new T.CanvasTexture(image)
  texture.colorSpace=T.SRGBColorSpace
  return texture
}

export function harbor(){
  const group=new T.Group()
  const plane=new T.PlaneGeometry(58,29)
  for(const sign of [-1,1]){
    const mesh=new T.Mesh(plane,new T.MeshBasicMaterial())
    mesh.rotation.order='ZXY'
    mesh.rotation.x=Math.PI/2
    mesh.rotation.z=-sign*Math.PI/2
    mesh.position.set(5.32+sign*17,3.1,1.28)
    group.add(mesh)
  }
  const views=[...group.children]
  group.light=(dark,warm)=>{
    for(const mesh of views){
      if(!mesh.material.map){
        mesh.material.map=paint(mesh.position.x>0,false)
        mesh.material.needsUpdate=true
        const dusk=new T.Mesh(plane,new T.MeshBasicMaterial({map:paint(mesh.position.x>0,true),transparent:true,depthWrite:false}))
        dusk.renderOrder=-1
        dusk.position.z=.01
        mesh.add(dusk)
      }
      mesh.material.color.setRGB(1,1-.32*warm,1-.6*warm)
      const overlay=mesh.children[0].material
      overlay.opacity=dark
      overlay.color.setRGB(1-.69*dark+.56*warm,1-.62*dark,1-.29*dark)
    }
  }
  return group
}
