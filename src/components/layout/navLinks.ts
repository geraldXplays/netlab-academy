import { Award, BookOpen, FlaskConical, GraduationCap, LayoutDashboard, LibraryBig, MonitorCog, Network } from 'lucide-react'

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
