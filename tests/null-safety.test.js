// Null-safety checks for the shared helpers, using fixtures kept outside public/data.json.
// Run: npm test
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { safeDate, formatAmount, isValidUrl, dateSortValue } from '../src/utils.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const fixtures = JSON.parse(fs.readFileSync(path.join(__dirname, 'null-record.fixture.json'), 'utf8'))
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))

const BAD = ['null', 'undefined', 'Invalid Date', 'NaN']
let failures = 0
const check = (cond, msg) => { if (!cond) { failures++; console.error('FAIL: ' + msg) } }
const clean = (s, label) => {
  if (s === null) return
  BAD.forEach((b) => check(!String(s).includes(b), `${label} printed "${b}": ${s}`))
}

for (const r of [...fixtures, ...data]) {
  clean(safeDate(r.event_date, r.date_precision), `safeDate id ${r.id}`)
  clean(safeDate(r.report_date, 'day'), `report safeDate id ${r.id}`)
  clean(formatAmount(r.amount_usd), `formatAmount id ${r.id}`)
}

check(safeDate(null, 'day') === 'Date unknown', 'null event_date -> Date unknown')
check(safeDate('2025-03-01', 'month') === 'March 2025', 'month precision')
check(safeDate('2025-12-31', 'year') === '2025', 'year precision')
check(safeDate('2025-01-17', 'day') === 'January 17, 2025', 'day precision')
check(formatAmount(null) === null, 'null amount hidden')
check(formatAmount(3000000000) === '$3B', 'compact $3B, got ' + formatAmount(3000000000))
check(formatAmount(187000000) === '$187M', 'compact $187M, got ' + formatAmount(187000000))
check(!isValidUrl(null), 'null url rejected')
check(!isValidUrl('https://example.com/PASTE_REAL_URL'), 'placeholder url rejected')
check(!isValidUrl('javascript:alert(1)'), 'non-http url rejected')
check(isValidUrl('https://www.reuters.com/x'), 'https url accepted')
check(dateSortValue(null) === null, 'null date sorts last')

const active = data.filter((r) => r.duplicate_of === null)
const count = (s) => active.filter((r) => r.status === s).length
check(active.length === 19, 'total 19, got ' + active.length)
check(count('Documented Fact') === 13, 'Documented Fact 13')
check(count('Investigation') === 3, 'Investigation 3')
check(count('Official Finding') === 2, 'Official Finding 2')
check(count('Lawsuit') === 1, 'Lawsuit 1')
check(count('Allegation') === 0, 'Allegation 0 (card hidden)')

if (failures) { console.error(`${failures} check(s) failed`); process.exit(1) }
console.log('OK: all null-safety and count checks passed.')
