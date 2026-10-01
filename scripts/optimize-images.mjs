import sharp from 'sharp'
import { existsSync, mkdirSync, statSync } from 'node:fs'
import path from 'node:path'

const SRC = path.resolve('images-source')
const OUT = path.resolve('public/images')

// name in images-source (without extension) -> { width, quality }
const TARGETS = {
  hero: { width: 1400, quality: 78 },
  about: { width: 1200, quality: 78 },
  'video-poster': { width: 1600, quality: 75 },
  'gallery-1': { width: 1000, quality: 76 },
  'gallery-2': { width: 1000, quality: 76 },
  'gallery-4': { width: 1000, quality: 76 },
  'gallery-5': { width: 1000, quality: 76 },
  'gallery-6': { width: 1000, quality: 76 },
  'gallery-7': { width: 1000, quality: 76 },
  'gallery-8': { width: 1000, quality: 76 },
  'gallery-9': { width: 1000, quality: 76 },
}

const EXTS = ['.jpg', '.jpeg', '.png', '.heic', '.heif', '.webp']

function findSource(name) {
  for (const ext of EXTS) {
    const p = path.join(SRC, name + ext)
    if (existsSync(p)) return p
  }
  return null
}

async function run() {
  if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true })

  const found = []
  const missing = []

  for (const [name, opts] of Object.entries(TARGETS)) {
    const src = findSource(name)
    if (!src) {
      missing.push(name)
      continue
    }
    const dest = path.join(OUT, `${name}.webp`)
    const meta = await sharp(src).rotate().metadata()
    const width = Math.min(opts.width, meta.width || opts.width)

    await sharp(src)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: opts.quality })
      .toFile(dest)

    const outMeta = await sharp(dest).metadata()
    const kb = Math.round(statSync(dest).size / 1024)
    found.push({ name, from: path.basename(src), width: outMeta.width, kb })
  }

  console.log('')
  if (found.length) {
    console.log('Converted:')
    for (const f of found) console.log(`  ${f.name}.webp  (${f.width}px, ${f.kb}KB)  ← ${f.from}`)
  }
  if (missing.length) {
    console.log('')
    console.log('Not found yet (site will show placeholders for these):')
    for (const m of missing) console.log(`  ${m}  — add images-source/${m}.jpg (or .png/.heic)`)
  }
  console.log('')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
