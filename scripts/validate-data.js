// Fails (non-zero exit) on any schema violation. Run: npm run validate-data
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dataPath = path.join(__dirname, '..', 'public', 'data.json')

const VALID_STATUS = ['Allegation', 'Documented Fact', 'Investigation', 'Official Finding', 'Lawsuit']
const VALID_CATEGORY = ['Crypto','Pardons','Emoluments','Stock Trading','Cabinet Conflict','Pay-to-Play','Institutional Abuse','Campaign Finance','Family Business']
const VALID_PRECISION = ['day', 'month', 'year']
const VALID_SOURCE_TYPE = ['primary-document', 'news', 'advocacy-research']

const errors = []

let raw
try {
  raw = fs.readFileSync(dataPath, 'utf8')
} catch {
  console.error('FAIL: public/data.json not found')
  process.exit(1)
}

let data
try {
  data = JSON.parse(raw)
} catch (e) {
  console.error('FAIL: data.json is not valid JSON — ' + e.message)
  process.exit(1)
}

if (!Array.isArray(data)) {
  console.error('FAIL: data.json must be an array')
  process.exit(1)
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const seenIds = new Set()

data.forEach((r, i) => {
  const where = `record index ${i} (id ${r && r.id !== undefined ? r.id : '?'})`

  if (r.id === undefined || typeof r.id !== 'number') errors.push(`${where}: missing/invalid id`)
  else if (seenIds.has(r.id)) errors.push(`${where}: duplicate id ${r.id}`)
  else seenIds.add(r.id)

  if (!VALID_STATUS.includes(r.status)) errors.push(`${where}: invalid status "${r.status}"`)
  if (!VALID_CATEGORY.includes(r.category)) errors.push(`${where}: invalid category "${r.category}"`)
  if (!VALID_PRECISION.includes(r.date_precision)) errors.push(`${where}: invalid date_precision "${r.date_precision}"`)
  if (!VALID_SOURCE_TYPE.includes(r.source_type)) errors.push(`${where}: invalid source_type "${r.source_type}"`)

  if (r.event_date !== null && !DATE_RE.test(r.event_date)) errors.push(`${where}: invalid event_date "${r.event_date}"`)
  if (r.report_date !== null && !DATE_RE.test(r.report_date)) errors.push(`${where}: invalid report_date "${r.report_date}"`)

  if (typeof r.confidence !== 'number' || r.confidence < 1 || r.confidence > 5) errors.push(`${where}: confidence must be 1-5, got ${r.confidence}`)

  if (typeof r.title !== 'string' || !r.title.trim()) errors.push(`${where}: missing title`)

  if (r.source_url !== null && typeof r.source_url === 'string') {
    if (r.source_url.includes('example.com') || r.source_url.includes('PASTE_REAL_URL')) {
      errors.push(`${where}: placeholder source_url`)
    }
  }

  if (r.amount_usd !== null && typeof r.amount_usd !== 'number') errors.push(`${where}: amount_usd must be number or null`)
})

if (errors.length) {
  console.error(`FAIL: ${errors.length} problem(s) found:`)
  errors.forEach(e => console.error('  - ' + e))
  process.exit(1)
}

console.log(`OK: ${data.length} records valid.`)
