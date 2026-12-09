import { Award, BookOpen, FlaskConical, GraduationCap, LayoutDashboard, LibraryBig, MonitorCog, Network, Compass, Landmark, Feather, Scale, PenLine, ScrollText, type LucideIcon } from 'lucide-react'

export const NAV_LINKS = [
  { to: '/dashboard', key: 'dashboard', icon: LayoutDashboard },
  { to: '/academy', key: 'academy', icon: BookOpen },
  { to: '/subjects', key: 'subjects', icon: GraduationCap },
  { to: '/assessments', key: 'assessments', icon: Award },
  { to: '/labs', key: 'labs', icon: FlaskConical },
  { to: '/simulator', key: 'simulator', icon: MonitorCog },
  { to: '/explorer', key: 'explorer', icon: Network },
  { to: '/dictionary', key: 'dictionary', icon: LibraryBig },
] as const

/** Menu of the CGE world (labels are French: it is the language of the subject). */
export const CGE_LINKS: { to: string; label: string; icon: LucideIcon; end?: boolean }[] = [
  { to: '/cge', label: 'Commencer', icon: Compass, end: true },
  { to: '/cge/atelier', label: 'Atelier', icon: PenLine },
  { to: '/cge/theme', label: 'Le thème', icon: Landmark },
  { to: '/cge/vocab', label: 'Vocabulaire', icon: Feather },
  { to: '/cge/exam', label: 'L’épreuve', icon: ScrollText },
  { to: '/cge/quiz', label: 'Vrai ou faux', icon: Scale },
  { to: '/cge/essay', label: 'Essai', icon: PenLine },
]
