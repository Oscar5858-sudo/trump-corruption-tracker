// Lightweight wireframe globe drawn in local SVG. Lazy-loaded, desktop only,
// never mounted when the user prefers reduced motion.
export default function Globe() {
  const meridians = [0, 30, 60, 90, 120, 150]
  const parallels = [-60, -30, 0, 30, 60]
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full" role="presentation">
      <g fill="none" stroke="rgba(125,211,252,0.55)" strokeWidth="0.8">
        <circle r="100" />
        <g className="origin-center animate-[spin_40s_linear_infinite]">
          {meridians.map((deg) => (
            <ellipse key={deg} rx={Math.abs(Math.cos((deg * Math.PI) / 180)) * 100} ry="100" />
          ))}
        </g>
        {parallels.map((lat) => {
          const y = Math.sin((lat * Math.PI) / 180) * 100
          const rx = Math.cos((lat * Math.PI) / 180) * 100
          return <ellipse key={lat} cy={y} rx={rx} ry={rx * 0.18} />
        })}
      </g>
    </svg>
  )
}
