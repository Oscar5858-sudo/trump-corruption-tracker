import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { Copy, Check, ExternalLink, AlertTriangle, CalendarDays } from 'lucide-react'
import { safeDate, formatAmount, isValidUrl } from '../utils.js'
import { categoryStyle, STATUS_STYLES, SOURCE_TYPE_LABEL } from '../constants.js'

function useDesktopTilt() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)')
    const update = () => setOk(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return ok
}

function ConfidenceDots({ value }) {
  const n = typeof value === 'number' ? Math.max(0, Math.min(5, value)) : 0
  return (
    <span className="inline-flex items-center gap-1" role="img" aria-label={`Confidence ${n} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i <= n ? 'bg-slate-800' : 'bg-slate-300'}`} />
      ))}
    </span>
  )
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'absolute'
    ta.style.left = '-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

function CardBody({ record }) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const cat = categoryStyle(record.category)
  const CatIcon = cat.icon
  const statusClass = STATUS_STYLES[record.status] || 'bg-slate-50 text-slate-700 ring-slate-300'
  const eventDate = safeDate(record.event_date, record.date_precision)
  const hasReport = !!record.report_date && safeDate(record.report_date, 'day') !== 'Date unknown'
  const amount = formatAmount(record.amount_usd)
  const url = isValidUrl(record.source_url) ? record.source_url : null
  const entities = Array.isArray(record.entities) ? record.entities.filter((e) => typeof e === 'string' && e.trim()) : []
  const description = typeof record.description === 'string' ? record.description : ''
  const title = typeof record.title === 'string' ? record.title : ''

  const handleCopy = async () => {
    const parts = [title, eventDate !== 'Date unknown' ? eventDate : null, url].filter(Boolean)
    if (await copyText(parts.join(' - '))) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${cat.badge}`}>
          <CatIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {record.category || 'Uncategorized'}
        </span>
        {record.status && (
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass}`}>{record.status}</span>
        )}
        {record.verified === false && (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Unverified
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {eventDate}
        </span>
        {hasReport && <span className="text-slate-500">Reported {safeDate(record.report_date, 'day')}</span>}
      </div>

      <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">{title}</h3>

      {description && (
        <div className="mt-2">
          <p className={`text-sm leading-relaxed text-slate-700 ${expanded ? '' : 'line-clamp-3'}`}>{description}</p>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="mt-1 rounded text-sm font-semibold text-sky-700 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </div>
      )}

      {amount && (
        <div className="mt-3">
          <span className="inline-block rounded-lg bg-slate-900 px-3 py-1 text-sm font-bold text-white">{amount}</span>
          {record.amount_note && <p className="mt-1 text-xs text-slate-500">{record.amount_note}</p>}
        </div>
      )}
      {!amount && record.amount_note && <p className="mt-3 text-xs text-slate-500">{record.amount_note}</p>}

      {entities.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Entities">
          {entities.map((e) => (
            <li key={e} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{e}</li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-sm font-bold text-slate-900">{record.publisher || 'Source not named'}</p>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-600">
            {SOURCE_TYPE_LABEL[record.source_type] && <span>{SOURCE_TYPE_LABEL[record.source_type]}</span>}
            <ConfidenceDots value={record.confidence} />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
              >
                Read Source
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-sm text-slate-400">Source link pending</span>
            )}
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy event details"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-md transition-all hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:translate-y-1"
            >
              {copied ? <Check className="h-4 w-4 text-green-600" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function RecordCard({ record }) {
  const reduce = useReducedMotion()
  const tilt = useDesktopTilt()
  const anim = reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } }

  return (
    <motion.div {...anim} className="h-full">
      {tilt ? (
        <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} glareEnable={false} className="h-full">
          <CardBody record={record} />
        </Tilt>
      ) : (
        <CardBody record={record} />
      )}
    </motion.div>
  )
}
