import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Download, ExternalLink } from 'lucide-react'
import { BOUNTY_URL } from '../constants.js'

const Globe = lazy(() => import('./Globe.jsx'))

function useIsLarge() {
  const [large, setLarge] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setLarge(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return large
}

export default function Hero({ dataUrl }) {
  const reduce = useReducedMotion()
  const large = useIsLarge()
  const showGlobe = large && !reduce
  const anim = reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } }

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-[#0b1120] via-slate-900 to-[#1e3a5f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(56,189,248,0.18),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <motion.div {...anim}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-sky-300">American Political Corruption Tracker</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Tracking Power &amp; Money</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            A source-cited record of financial and ethics controversies, with status labels that separate allegations from documented facts and official findings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={dataUrl}
              download="data.json"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 font-semibold text-slate-950 shadow-md transition-all hover:bg-sky-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-white active:translate-y-1"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download Full Dataset (JSON)
            </a>
            <a
              href={BOUNTY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 font-semibold text-white shadow-md transition-all hover:bg-white/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-white active:translate-y-1"
            >
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
              View POIDH Bounty
            </a>
          </div>
        </motion.div>
        <div className="hidden h-80 lg:block" aria-hidden="true">
          {showGlobe && (
            <Suspense fallback={null}>
              <Globe />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
