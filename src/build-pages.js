import {copyFile, mkdir, readFile, rm, writeFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'

const output = 'dist'
const files = [
  ['src/index.html', 'index.html'],
  ['src/main.js', 'main.js'],
  ['src/art.js', 'art.js'],
  ['src/layout.js', 'layout.js'],
  ['src/living-room.js', 'living-room.js'],
  ['src/ideas.js', 'ideas.js'],
  ['src/harbor.js', 'harbor.js'],
  ['src/style.css', 'style.css'],
  ['node_modules/three/build/three.module.js', 'three.js'],
  ['node_modules/three/build/three.core.js', 'three.core.js'],
  ['node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js', 'round.js'],
  ['node_modules/three/LICENSE', 'three-license.txt'],
  ['assets/home.json', 'home.json']
]

await rm(output, {recursive: true, force: true})
await mkdir(output, {recursive: true})
for (const [source, destination] of files) {
  await copyFile(source, `${output}/${destination}`)
}
await writeFile(`${output}/home.bin`, gunzipSync(await readFile('assets/home.bin.gz')))
