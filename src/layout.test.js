import {test} from 'node:test'
import assert from 'node:assert/strict'
import {limits,placementError,preset,restoreDesign,staged} from './layout.js'

function overlapping(a,b,x,y){
  const items=preset(0).items
  for(const item of Object.values(items)) item.stored=true
  for(const key of [a,b]) Object.assign(items[key],{x,y,a:30,stored:false})
  return items
}

test('window chair and desk can overlap from either side in the room and staging',()=>{
  for(const [x,y] of [[8.5,3.5],[12.8,3]]){
    const items=overlapping('desk','deskChair',x,y)
    assert.equal(placementError('desk',items,[],[]),'')
    assert.equal(placementError('deskChair',items,[],[]),'')
  }
})

test('other furniture collisions still block placement',()=>{
  for(const [a,b] of [['desk','studyChair'],['deskChair','sofa'],['study','studyChair']]){
    for(const [x,y] of [[8.5,3.5],[12.8,3]]){
      const items=overlapping(a,b,x,y)
      assert.match(placementError(a,items,[],[]),/^Overlaps /)
      assert.match(placementError(b,items,[],[]),/^Overlaps /)
    }
  }
})

test('wardrobe extension is a fixed-size staged piece and defaults safely in older saves',()=>{
  const design=preset(0)
  const extension=design.items.wardrobeExtension
  assert.deepEqual([extension.w*100,extension.d*100], [70,60])
  assert.deepEqual(limits.wardrobeExtension,[70,70,60,60])
  assert(staged(extension))
  assert.equal(placementError('wardrobeExtension',design.items,[],[]),'')

  const saved=structuredClone(design)
  delete saved.items.wardrobeExtension
  assert.deepEqual(restoreDesign(saved).items.wardrobeExtension,extension)
})
