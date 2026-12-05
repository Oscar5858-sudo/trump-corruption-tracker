import { Coins, Scale, Building2, TrendingUp, Briefcase, Handshake, ShieldAlert, Vote, Users, Tag } from 'lucide-react'

// Full class strings so Tailwind keeps them in the build.
export const CATEGORY_STYLES = {
  'Crypto': { icon: Coins, badge: 'bg-purple-100 text-purple-800 ring-purple-200', pill: 'bg-purple-600 text-white' },
  'Pardons': { icon: Scale, badge: 'bg-orange-100 text-orange-800 ring-orange-200', pill: 'bg-orange-600 text-white' },
  'Emoluments': { icon: Building2, badge: 'bg-blue-100 text-blue-800 ring-blue-200', pill: 'bg-blue-600 text-white' },
  'Stock Trading': { icon: TrendingUp, badge: 'bg-emerald-100 text-emerald-800 ring-emerald-200', pill: 'bg-emerald-600 text-white' },
  'Cabinet Conflict': { icon: Briefcase, badge: 'bg-red-100 text-red-800 ring-red-200', pill: 'bg-red-600 text-white' },
  'Pay-to-Play': { icon: Handshake, badge: 'bg-amber-100 text-amber-800 ring-amber-200', pill: 'bg-amber-600 text-white' },
  'Institutional Abuse': { icon: ShieldAlert, badge: 'bg-rose-100 text-rose-800 ring-rose-200', pill: 'bg-rose-600 text-white' },
  'Campaign Finance': { icon: Vote, badge: 'bg-teal-100 text-teal-800 ring-teal-200', pill: 'bg-teal-600 text-white' },
  'Family Business': { icon: Users, badge: 'bg-indigo-100 text-indigo-800 ring-indigo-200', pill: 'bg-indigo-600 text-white' },
}

export const UNKNOWN_CATEGORY = { icon: Tag, badge: 'bg-slate-100 text-slate-700 ring-slate-200', pill: 'bg-slate-600 text-white' }

export function categoryStyle(cat) {
  return CATEGORY_STYLES[cat] || UNKNOWN_CATEGORY
}

export const STATUS_ORDER = ['Allegation', 'Documented Fact', 'Investigation', 'Official Finding', 'Lawsuit']

export const STATUS_STYLES = {
  'Allegation': 'bg-yellow-50 text-yellow-800 ring-yellow-300',
  'Documented Fact': 'bg-green-50 text-green-800 ring-green-300',
  'Investigation': 'bg-sky-50 text-sky-800 ring-sky-300',
  'Official Finding': 'bg-violet-50 text-violet-800 ring-violet-300',
  'Lawsuit': 'bg-fuchsia-50 text-fuchsia-800 ring-fuchsia-300',
}

export const SOURCE_TYPE_LABEL = {
  'primary-document': 'Primary document',
  'news': 'News',
  'advocacy-research': 'Advocacy research',
}

export const BOUNTY_URL = 'https://poidh.xyz/base/bounty/1577'
export const REPO_URL = 'https://github.com/oscar5858-sudo/trump-corruption-tracker'
export const PAGE_SIZE = 12
