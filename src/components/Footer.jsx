import { BOUNTY_URL, REPO_URL } from '../constants.js'

export default function Footer() {
  const link = 'rounded font-semibold text-sky-300 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400'
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-10 text-sm sm:px-6 lg:px-8">
        <p className="font-semibold text-white">Sources are cited for reference only. No source has endorsed or sponsored this project.</p>
        <p>
          <span className="font-semibold text-white">Methodology: </span>
          Each record links to a publicly available source and carries a status label (Allegation, Documented Fact, Investigation, Official Finding or Lawsuit) and a 1-5 confidence rating. Record text is reproduced from the dataset without editing. Inclusion is not a claim of proven wrongdoing.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={BOUNTY_URL} target="_blank" rel="noopener noreferrer" className={link}>POIDH Bounty #1577</a>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={link}>GitHub repository</a>
          <span>MIT License</span>
        </div>
      </div>
    </footer>
  )
}
