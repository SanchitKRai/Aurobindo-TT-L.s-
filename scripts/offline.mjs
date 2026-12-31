import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Include Vite's exact hashed bundles so the first online load saves every route.
const paths = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => (entry.parentPath + '/' + entry.name).replaceAll('\\', '/').replace(/^dist\//, '/'))
  .sort()
const worker = readFileSync('scripts/sw.js', 'utf8')
const hash = createHash('sha256').update(worker)
for (const path of paths) hash.update(path).update(readFileSync('dist' + path))
writeFileSync('dist/sw.js', worker.replace('__VERSION__', hash.digest('hex').slice(0, 16))
  .replace('/* ASSETS */', JSON.stringify(paths)))
