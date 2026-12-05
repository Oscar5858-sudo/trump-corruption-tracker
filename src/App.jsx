import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Filters from './components/Filters.jsx'
import RecordCard from './components/RecordCard.jsx'
import SkeletonCard from './components/SkeletonCard.jsx'
import Footer from './components/Footer.jsx'
import { dateSortValue } from './utils.js'
import { PAGE_SIZE } from './constants.js'

const DATA_URL = `${import.meta.env.BASE_URL}data.json`

const INITIAL_FILTERS = { start: '', end: '', category: 'All', status: 'All', sort: 'newest' }

function sortRecords(list, sort) {
  const out = [...list]
  const byDate = (dir) => (a, b) => {
    const av = dateSortValue(a.event_date)
    const bv = dateSortValue(b.event_date)
    if (av === null && bv === null) return 0
    if (av === null) return 1
    if (bv === null) return -1
    return dir * (av - bv)
  }
  const byAmount = (dir) => (a, b) => {
    const av = typeof a.amount_usd === 'number' ? a.amount_usd : null
    const bv = typeof b.amount_usd === 'number' ? b.amount_usd : null
    if (av === null && bv === null) return 0
    if (av === null) return 1
    if (bv === null) return -1
    return dir * (av - bv)
  }
  if (sort === 'oldest') out.sort(byDate(1))
  else if (sort === 'amount-high') out.sort(byAmount(-1))
  else if (sort === 'amount-low') out.sort(byAmount(1))
  else out.sort(byDate(-1))
  return out
}

export default function App() {
  const [records, setRecords] = useState([])
  const [loadState, setLoadState] = useState('loading')
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [isDebouncing, setIsDebouncing] = useState(false)
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [visible, setVisible] = useState(PAGE_SIZE)

  useEffect(() => {
    fetch(DATA_URL)
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load data')
        return r.json()
      })
      .then((data) => {
        setRecords(Array.isArray(data) ? data : [])
        setLoadState('ready')
      })
      .catch(() => setLoadState('error'))
  }, [])

  // 250ms debounce; skeletons show only while debouncing.
  useEffect(() => {
    if (query === debouncedQuery) return
    setIsDebouncing(true)
    const t = setTimeout(() => {
      setDebouncedQuery(query)
      setIsDebouncing(false)
    }, 250)
    return () => clearTimeout(t)
  }, [query, debouncedQuery])

  // Duplicates are hidden everywhere and excluded from all counts.
  const active = useMemo(
    () => records.filter((r) => r && (r.duplicate_of === null || r.duplicate_of === undefined)),
    [records]
  )

  const categories = useMemo(
    () => Array.from(new Set(active.map((r) => r.category).filter(Boolean))).sort(),
    [active]
  )

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    const startV = filters.start ? dateSortValue(filters.start) : null
    const endV = filters.end ? dateSortValue(filters.end) : null
    const list = active.filter((r) => {
      if (q) {
        const hay = [r.title, r.description, ...(Array.isArray(r.entities) ? r.entities : [])]
          .filter((x) => typeof x === 'string')
          .join(' ')
          .toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (filters.category !== 'All' && r.category !== filters.category) return false
      if (filters.status !== 'All' && r.status !== filters.status) return false
      if (startV !== null || endV !== null) {
        const v = dateSortValue(r.event_date)
        if (v === null) return false
        if (startV !== null && v < startV) return false
        if (endV !== null && v > endV) return false
      }
      return true
    })
    return sortRecords(list, filters.sort)
  }, [active, debouncedQuery, filters])

  useEffect(() => setVisible(PAGE_SIZE), [debouncedQuery, filters])

  const clearFilters = () => {
    setQuery('')
    setDebouncedQuery('')
    setIsDebouncing(false)
    setFilters(INITIAL_FILTERS)
  }

  const shown = filtered.slice(0, visible)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#records" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow">
        Skip to records
      </a>
      <Header query={query} onQuery={setQuery} dataUrl={DATA_URL} />
      <main>
        <Hero dataUrl={DATA_URL} />
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <Stats records={active} />
          <Filters
            query={query}
            onQuery={setQuery}
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            onClear={clearFilters}
          />

          <section id="records" aria-live="polite" className="mt-6">
            {loadState === 'loading' && (
              <p className="py-12 text-center text-slate-500">Loading records…</p>
            )}
            {loadState === 'error' && (
              <p className="py-12 text-center text-red-700">The dataset could not be loaded. Please refresh the page.</p>
            )}
            {loadState === 'ready' && (
              <>
                <p className="mb-4 text-sm text-slate-600">
                  Showing {Math.min(visible, filtered.length)} of {filtered.length} records
                </p>
                {isDebouncing ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-600">
                    No results found. Try adjusting your filters.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {shown.map((r) => <RecordCard key={r.id} record={r} />)}
                  </div>
                )}
                {!isDebouncing && visible < filtered.length && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisible((v) => v + PAGE_SIZE)}
                      className="rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
