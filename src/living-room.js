// Coordinates are metres. Left and right are viewed from inside, facing the window.
const west=5.695821762084961, north=6.054531097412109
export const livingRoom={
  west, east:west+4.69, north, south:north-4.22,
  windowNorth:north-.74, windowSouth:north-.74-2.81,
  doorSouth:north-4.22+.01, doorNorth:north-4.22+1.01,
  wallWest:west-.03, wallEast:west+4.72
}

export function livingShell(){
  const r=livingRoom, f=.025, middle=(r.windowSouth+r.windowNorth)/2
  const wall=(key,x1,y1,z1,x2,y2,z2)=>[key,'Wall paint',0xece9e1,x1,y1,z1,x2,y2,z2]
  const frame=(y1,z1,y2,z2)=>['eastWall','Window frame',0x6f7b80,r.east,y1,z1,r.east+.12,y2,z2]
  return [
    wall('studioNorth',r.wallWest,r.north,0,r.wallEast,r.north+.12,2.4),
    wall('studioSouth',4.7226057052612305,1.6443989276885986,0,r.west,1.7643989324569702,2.4),
    wall('studioSouth',r.wallWest,r.south-.12,0,r.wallEast,r.south,2.4),
    wall('privacy',r.west-.1,1.7643989276885986,0,r.west,r.doorSouth,2.4),
    wall('privacy',r.west-.1,r.doorNorth,0,r.west,r.north+.06,2.4),
    wall('privacy',r.west-.1,r.doorSouth,2.04,r.west,r.doorNorth,2.4),
    wall('eastWall',r.east,r.south-.06,0,r.east+.12,r.windowSouth,2.4),
    wall('eastWall',r.east,r.windowNorth,0,r.east+.12,r.north+.06,2.4),
    wall('eastWall',r.east,r.windowSouth,0,r.east+.12,r.windowNorth,.76),
    wall('eastWall',r.east,r.windowSouth,2.04,r.east+.12,r.windowNorth,2.4),
    frame(r.windowSouth,.76,r.windowSouth+f,2.04),
    frame(r.windowNorth-f,.76,r.windowNorth,2.04),
    frame(r.windowSouth,.76,r.windowNorth,.76+f),
    frame(r.windowSouth,2.04-f,r.windowNorth,2.04),
    frame(middle-f/2,.76,middle+f/2,2.04),
    ['eastWall','Window glazing',0x79dcd8,r.east+.055,r.windowSouth,.76,r.east+.065,r.windowNorth,2.04,true]
  ]
}

export function roomCollision(meta){
  const r=livingRoom, southOuter=r.south-.12
  const markers=[[0,2,10.6454],[1,1,5.2623],[2,1,2.5992],[3,1,1.7044],
    [4,0,4.7226],[14,0,5.5958]]
  for(const [index,axis,value] of markers) for(const list of [meta.walls,meta.blocks]){
    if(!list[index]||Math.abs(list[index][axis]-value)>.001) throw Error('Unrecognized apartment collision geometry')
  }
  for(const [list,index,axis,value] of [[meta.walls,23,1,1.764],[meta.walls,24,1,2.746],
    [meta.blocks,41,1,1.764],[meta.blocks,42,1,2.746],[meta.blocks,43,2,6.588]]){
    if(!list[index]||Math.abs(list[index][axis]-value)>.001) throw Error('Unrecognized living-room doorway geometry')
  }
  const replacement=[
    [0,r.north,r.wallWest,r.north+.12],
    [r.wallWest,r.north,r.wallEast,r.north+.12],
    [r.east,r.south-.06,r.east+.12,r.north+.06],
    [4.7226057052612305,1.6443989276885986,r.west,1.7643989324569702],
    [r.wallWest,southOuter,r.wallEast,r.south],
    [r.west-.1,1.7643989324569702,r.west,r.doorSouth],
    [r.west-.1,r.doorNorth,r.west,r.north+.06]
  ]
  const oldWalls=new Set([0,1,2,3,4,14,23,24])
  const oldBlocks=new Set([0,1,2,3,4,14,41,42,43])
  return {
    walls:[...meta.walls.filter((_,i)=>!oldWalls.has(i)),...replacement],
    blocks:[...meta.blocks.filter((_,i)=>!oldBlocks.has(i)),...replacement]
  }
}

// Clip the shared floor without moving any of the apartment outside the room.
export function clipLivingFloor(positions,normals){
  const r=livingRoom, output=[], outputNormals=[]
  function clip(poly,axis,edge,keepAbove){
    const result=[]
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length]
      const insideA=keepAbove?a[axis]>=edge:a[axis]<=edge
      const insideB=keepAbove?b[axis]>=edge:b[axis]<=edge
      if(insideA) result.push(a)
      if(insideA!==insideB){
        const t=(edge-a[axis])/(b[axis]-a[axis])
        result.push(a.map((v,j)=>v+(b[j]-v)*t))
      }
    }
    return result
  }
  function emit(poly){
    for(let i=1;i+1<poly.length;i++) for(const p of [poly[0],poly[i],poly[i+1]]){
      output.push(...p.slice(0,3))
      outputNormals.push(...p.slice(3))
    }
  }
  for(let i=0;i<positions.length;i+=9){
    const triangle=[]
    for(let j=0;j<9;j+=3) triangle.push([...positions.slice(i+j,i+j+3),...normals.slice(i+j,i+j+3)])
    emit(clip(triangle,0,r.west,false))
    let room=clip(triangle,0,r.west,true)
    room=clip(room,0,r.east,false)
    room=clip(room,1,r.south,true)
    emit(room)
  }
  return [new Float32Array(output),new Float32Array(outputNormals)]
}
