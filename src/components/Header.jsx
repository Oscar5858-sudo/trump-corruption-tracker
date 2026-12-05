import { Search, Download, ExternalLink, Landmark } from 'lucide-react'
import { BOUNTY_URL } from '../constants.js'

export default function Header({ query, onQuery, dataUrl }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2 rounded font-bold text-slate-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400">
          <Landmark className="h-6 w-6 text-slate-900" aria-hidden="true" />
          <span className="hidden sm:inline">Corruption Tracker</span>
        </a>
        <label className="relative flex-1">
          <span className="sr-only">Search records</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search title, description, entities"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-200"
          />
        </label>
        <a
          href={dataUrl}
          download="data.json"
          aria-label="Download full dataset as JSON"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span className="hidden md:inline">Download JSON</span>
        </a>
        <a
          href={BOUNTY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View POIDH Bounty #1577 (opens in new tab)"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-md transition-all hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="hidden md:inline">POIDH #1577</span>
        </a>
      </div>
    </header>
  )
}
