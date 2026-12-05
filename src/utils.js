// Shared null-safe helpers. Never return the strings 'null', 'undefined' or 'Invalid Date'.

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

// Parse a YYYY-MM-DD style string without timezone drift.
function parseParts(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return null
  const year = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  return { year, month, day }
}

// Human-readable date honoring date_precision (day | month | year).
export function safeDate(dateStr, precision) {
  const p = parseParts(dateStr)
  if (!p) return 'Date unknown'
  if (precision === 'year') return String(p.year)
  if (precision === 'month') return `${MONTHS[p.month - 1]} ${p.year}`
  return `${MONTHS[p.month - 1]} ${p.day}, ${p.year}`
}

// Sortable timestamp. Missing/invalid dates return null so callers can sort them last.
export function dateSortValue(dateStr) {
  const p = parseParts(dateStr)
  if (!p) return null
  return new Date(p.year, p.month - 1, p.day).getTime()
}

// Compact currency, e.g. $3B, $187M, $59.5M. Returns null when there is no amount.
export function formatAmount(amount) {
  if (
    amount === null ||
    amount === undefined ||
    typeof amount !== 'number' ||
    Number.isNaN(amount)
  ) {
    return null
  }

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(amount)

  // Strip a trailing ".0" before the suffix: $3.0B -> $3B, $187.0M -> $187M. Keeps $3.5B.
  return formatted.replace(/\.0(?=\D*$)/, '')
}

// Only allow real http/https links; reject placeholders.
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false
  if (url.includes('example.com') || url.includes('PASTE_REAL_URL')) return false
  try {
    const u = new URL(url)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}
