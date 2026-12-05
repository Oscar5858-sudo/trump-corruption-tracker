import { X } from 'lucide-react'
import { categoryStyle, STATUS_ORDER } from '../constants.js'

export default function Filters({ query, onQuery, filters, setFilters, categories, onClear }) {
  const set = (k) => (v) => setFilters((f) => ({ ...f, [k]: v }))
  const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-200'

  return (
    <section aria-label="Filter and sort records" className="mt-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="lg:col-span-2">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Search</span>
          <input type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Title, description or entity" className={field} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-600">Event date from</span>
          <input type="date" value={filters.start} onChange={(e) => set('start')(e.target.value)} className={field} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-600">Event date to</span>
          <input type="date" value={filters.end} onChange={(e) => set('end')(e.target.value)} className={field} />
        </label>
        <label>
          <span className="mb-1 block text-xs font-semibold text-slate-600">Sort</span>
          <select value={filters.sort} onChange={(e) => set('sort')(e.target.value)} className={field}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="amount-high">Highest Amount</option>
            <option value="amount-low">Lowest Amount</option>
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="min-w-[12rem]">
          <span className="mb-1 block text-xs font-semibold text-slate-600">Status</span>
          <select value={filters.status} onChange={(e) => set('status')(e.target.value)} className={field}>
            <option value="All">All statuses</option>
            {STATUS_ORDER.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-md transition-all hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Clear filters
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {['All', ...categories].map((c) => {
          const activeCat = filters.category === c
          const style = c === 'All' ? { pill: 'bg-slate-900 text-white', icon: null } : categoryStyle(c)
          const Icon = style.icon
          return (
            <button
              key={c}
              type="button"
              aria-pressed={activeCat}
              onClick={() => set('category')(c)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1 ${activeCat ? style.pill + ' shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
              {c === 'All' ? 'All categories' : c}
            </button>
          )
        })}
      </div>
    </section>
  )
}
