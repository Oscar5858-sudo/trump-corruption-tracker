// Convert public/og.svg -> public/og.png (1200x630). Run: npm run make-og
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const svgPath = path.join(__dirname, '..', 'public', 'og.svg')
const pngPath = path.join(__dirname, '..', 'public', 'og.png')

const svg = fs.readFileSync(svgPath)
sharp(svg).resize(1200, 630).png().toFile(pngPath)
  .then(() => console.log('Wrote public/og.png'))
  .catch((e) => { console.error(e); process.exit(1) })
