import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSettings } from '@/store/settings'
import { useI18n } from '@/i18n'
import { GildedFrame } from '@/components/cge/Art'
import { PAINTINGS, paintingUrl } from '@/content/subjects/paintings'
import { cn } from '@/lib/cn'

/** Compact IT | CGE switch shown in the navbar. */
export function WorldSwitch() {
  const world = useSettings((s) => s.world)
  const setWorld = useSettings((s) => s.setWorld)
  const navigate = useNavigate()
  const go = (w: 'it' | 'cge') => {
    if (w === world) return
    setWorld(w)
    navigate(w === 'cge' ? '/cge' : '/')
  }
  return (
    <div className="flex rounded-full border border-line p-0.5 text-xs font-semibold" role="group" aria-label="Matière">
      {(['it', 'cge'] as const).map((w) => (
        <button
          key={w}
          onClick={() => go(w)}
          aria-pressed={world === w || (w === 'it' && world === null)}
          className={cn('rounded-full px-2.5 py-1 transition-colors', world === w || (w === 'it' && world === null) ? 'bg-cyan text-on-accent' : 'text-muted hover:text-text')}
        >
          {w === 'it' ? 'IT' : 'CGE'}
        </button>
      ))}
    </div>
  )
}

/** First-visit question: "What do you want to learn today?" */
export function WorldChooser() {
  const world = useSettings((s) => s.world)
  const setWorld = useSettings((s) => s.setWorld)
  const { lang } = useI18n()
  const tr = (en: string, fr: string) => (lang === 'fr' ? fr : en)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const show = world === null && !/^\/(signin|reset)/.test(pathname)

  const pick = (w: 'it' | 'cge') => {
    setWorld(w)
    if (w === 'cge') navigate('/cge')
    else if (pathname === '/') navigate('/dashboard')
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#07080c]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={tr('Choose what to learn', 'Choisis ce que tu veux apprendre')}
        >
          <div className="px-6 pt-10 text-center sm:pt-14">
            <p className="font-mono text-xs tracking-[0.3em] text-white/50 uppercase">NetLab Academy</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.6rem)] leading-tight font-semibold text-white">{tr('What do you want to learn today?', 'Qu’est-ce que tu veux apprendre aujourd’hui ?')}</h1>
            <p className="mt-2 text-white/60">{tr('You can switch at any time with the IT | CGE button at the top.', 'Tu pourras changer à tout moment avec le bouton IT | CGE en haut.')}</p>
          </div>
          <div className="grid flex-1 gap-5 p-5 sm:p-8 md:grid-cols-2">
            {/* IT */}
            <motion.button
              onClick={() => pick('it')}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.15, duration: 0.7 } }}
              whileHover={{ scale: 1.015 }}
              className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] border border-cyan-400/30 p-8 text-left"
              style={{ background: 'radial-gradient(90% 70% at 70% 20%, rgba(34,211,238,0.25), transparent 60%), radial-gradient(70% 60% at 10% 90%, rgba(168,85,247,0.25), transparent 60%), #060a14' }}
            >
              <NetworkArt />
              <span className="relative font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase">BTS SIO · SISR</span>
              <span className="relative mt-2 font-display text-5xl font-semibold text-white">{tr('IT & networks', 'Informatique & réseaux')}</span>
              <span className="relative mt-3 max-w-md text-white/70">{tr('Lessons, Cisco labs, incident simulator, packet explorer.', 'Cours, labs Cisco, simulateur d’incidents, explorateur de paquets.')}</span>
              <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 font-semibold text-black">
                {tr('Learn IT', 'Apprendre l’IT')} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
            {/* CGE */}
            <motion.button
              onClick={() => pick('cge')}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.25, duration: 0.7 } }}
              whileHover={{ scale: 1.015 }}
              className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] border border-amber-300/30 p-8 text-left"
              style={{ background: 'radial-gradient(80% 70% at 20% 10%, rgba(232,186,102,0.28), transparent 60%), #1a120a' }}
            >
              <div className="absolute inset-x-8 top-8 bottom-60 hidden sm:block">
                <GildedFrame className="h-full [&_.cge-frame-inner]:h-full [&_.cge-frame-inner>*]:h-full">
                  <div>
                    <motion.img src={paintingUrl(PAINTINGS[0])} alt={`${PAINTINGS[0].title}, ${PAINTINGS[0].artist}`} className="h-full w-full object-cover" initial={{ scale: 1.05 }} animate={{ scale: 1.18 }} transition={{ duration: 14, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }} />
                  </div>
                </GildedFrame>
              </div>
              <span className="relative text-xs tracking-[0.25em] text-amber-200/80 uppercase" style={{ fontFamily: "'Cormorant Garamond Variable', serif" }}>
                Culture générale et expression
              </span>
              <span className="relative mt-2 text-5xl font-semibold text-[#f4e8cf]" style={{ fontFamily: "'Cormorant Garamond Variable', serif" }}>
                Le vrai du faux
              </span>
              <span className="relative mt-3 max-w-md text-[#f4e8cf]/75" style={{ fontFamily: "'EB Garamond Variable', serif" }}>
                {tr('Start from zero: simple steps, examples, quizzes and essay practice.', 'Repars de zéro : des étapes simples, des exemples, des quiz et de l’entraînement à l’essai.')}
              </span>
              <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-[#26170a]" style={{ background: 'linear-gradient(180deg,#f1cf7a,#c8952f 55%,#9c6d1d)' }}>
                {tr('Learn CGE', 'Apprendre la CGE')} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Glowing network constellation for the IT card. */
function NetworkArt() {
  const nodes = [
    [70, 60], [180, 40], [300, 80], [120, 150], [240, 170], [360, 150], [60, 240], [200, 260], [330, 250],
  ] as const
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8]] as const
  return (
    <svg viewBox="0 0 420 300" className="absolute inset-x-0 top-0 h-[70%] w-full opacity-80" aria-hidden>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.2" />
      ))}
      {edges.map(([a, b], i) => (
        <circle key={`p${i}`} r="2.5" fill="#a5f3fc">
          <animateMotion dur={`${2.5 + (i % 4)}s`} repeatCount="indefinite" path={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`} />
        </circle>
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill="#22d3ee" opacity="0.12" />
          <circle cx={x} cy={y} r="5" fill={i % 3 === 0 ? '#a855f7' : '#22d3ee'} />
        </g>
      ))}
    </svg>
  )
}
