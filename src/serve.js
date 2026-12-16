import http from 'node:http'
import {readFile} from 'node:fs/promises'

const files = {
  '/':'src/index.html', '/main.js':'src/main.js', '/art.js':'src/art.js',
  '/layout.js':'src/layout.js',
  '/living-room.js':'src/living-room.js',
  '/ideas.js':'src/ideas.js',
  '/harbor.js':'src/harbor.js',
  '/style.css':'src/style.css', '/home.json':'assets/home.json',
  '/home.bin':'assets/home.bin.gz',
  '/three.js':'node_modules/three/build/three.module.js',
  '/three.core.js':'node_modules/three/build/three.core.js',
  '/three-license.txt':'node_modules/three/LICENSE',
  '/round.js':'node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
}
const types = {js:'text/javascript',html:'text/html',css:'text/css',json:'application/json',txt:'text/plain'}
http.createServer(async (req,res)=>{
  const path = files[new URL(req.url,'http://localhost').pathname]
  if (req.headers.host !== '127.0.0.1:43104' || typeof path !== 'string') {
    res.writeHead(404).end()
    return
  }
  try {
    const data = await readFile(path)
    if(path.endsWith('.gz')) res.setHeader('Content-Encoding','gzip')
    res.writeHead(200,{'Content-Type':types[path.split('.').pop()] || 'application/octet-stream',
      'Cache-Control':'no-store','Cross-Origin-Resource-Policy':'same-origin',
      'Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'"}).end(data)
  } catch(error) {
    console.error(error)
    res.writeHead(500).end('Missing local asset')
  }
}).listen(43104,'127.0.0.1',()=>console.log('http://127.0.0.1:43104/'))
