import { STATUS_ORDER } from '../constants.js'

export default function Stats({ records }) {
  const counts = STATUS_ORDER.map((s) => ({ label: s, value: records.filter((r) => r.status === s).length }))
    .filter((c) => c.value > 0)
  const cards = [{ label: 'Total', value: records.length }, ...counts]

  return (
    <section aria-label="Record statistics" className="-mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((c) => (
        <div key={c.label} className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{c.label}</p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900">{c.value}</p>
        </div>
      ))}
    </section>
  )
}
