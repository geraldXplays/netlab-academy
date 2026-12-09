import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Cpu, Eye, Lightbulb, Newspaper, PenLine, Quote, RotateCcw, Scale, Theater, X, type LucideIcon } from 'lucide-react'
import { AXES, CARDS, CGE_META, ESSAYS, EXAM, STEPS, TRUE_FALSE, type Axis, type Step } from '@/content/subjects/cge'
import { useSubjects } from '@/store/subjects'
import { useSettings } from '@/store/settings'
import { GalleryHero } from '@/components/cge/GalleryHero'
import { TabBanner, type Banner } from '@/components/cge/TabBanner'
import { AtelierTab, PIGMENT } from '@/components/cge/Atelier'
import { cn } from '@/lib/cn'

const ICONS: Record<Axis['icon'], LucideIcon> = { mask: Theater, eye: Eye, book: BookOpen, news: Newspaper, cpu: Cpu, scale: Scale }
const GOLD = 'var(--cyan)'
const goldSoft = (a: number) => `rgb(var(--cyan-rgb) / ${a})`
const STEP_COLORS = [PIGMENT.ochre, PIGMENT.lapis, PIGMENT.viridian, PIGMENT.madder, PIGMENT.violet, PIGMENT.vermilion, '#c0703e']

type Tab = 'start' | 'atelier' | 'theme' | 'vocab' | 'exam' | 'quiz' | 'essay'
const TABS: { id: Tab; label: string; color: string }[] = [
  { id: 'start', label: 'Commencer ici', color: '#d9a945' },
  { id: 'atelier', label: 'Atelier ✍ correction en direct', color: '#b04a63' },
  { id: 'theme', label: 'Le thème', color: '#4f7fbf' },
  { id: 'vocab', label: 'Vocabulaire', color: '#3f7a5a' },
  { id: 'exam', label: 'L’épreuve', color: '#7a5aa6' },
  { id: 'quiz', label: 'Vrai ou faux ?', color: '#c8462b' },
  { id: 'essay', label: 'S’entraîner à l’essai', color: '#c0703e' },
]
const BANNERS: Record<Tab, Banner> = {
  start: { file: 'fragonard.webp', fallback: 'friedrich.webp', pos: '50% 35%', title: 'Je pars de zéro', quote: 'Que sais-je ?', who: 'Montaigne, devise des Essais' },
  atelier: { file: 'spitzweg.webp', fallback: 'socrates.webp', pos: '50% 30%', title: 'L’atelier d’écriture', quote: 'Ce que l’on conçoit bien s’énonce clairement, et les mots pour le dire arrivent aisément', who: 'Boileau, L’Art poétique, 1674' },
  theme: { file: 'raphael.webp', pos: '50% 45%', title: 'Le thème en six axes', quote: 'Le vrai peut quelquefois n’être pas vraisemblable', who: 'Boileau, L’Art poétique, 1674' },
  vocab: { file: 'spitzweg.webp', fallback: 'holbein.webp', pos: '50% 25%', title: 'Le vocabulaire', quote: 'Je mis un bonnet rouge au vieux dictionnaire', who: 'Victor Hugo, Les Contemplations, 1856' },
  exam: { file: 'socrates.webp', pos: '50% 40%', title: 'L’épreuve', quote: 'Vingt fois sur le métier remettez votre ouvrage', who: 'Boileau, L’Art poétique, 1674' },
  quiz: { file: 'caravaggio.webp', pos: '50% 35%', title: 'Vrai ou faux ?', quote: 'La vérité est si obscurcie en ce temps, et le mensonge si établi, qu’à moins que d’aimer la vérité, on ne saurait la connaître', who: 'Pascal, Pensées' },
  essay: { file: 'friedrich.webp', pos: '50% 40%', title: 'S’entraîner à l’essai', quote: 'Travaillons donc à bien penser : voilà le principe de la morale', who: 'Pascal, Pensées' },
}
const isTab = (t?: string): t is Tab => !!t && TABS.some((x) => x.id === t)

export default function CgePage() {
  const params = useParams()
  const tab: Tab = isTab(params.tab) ? params.tab : 'start'
  const navigate = useNavigate()
  const setWorld = useSettings((s) => s.setWorld)
  const read = useSubjects((s) => s.read)
  const known = useSubjects((s) => s.known)
  const best = useSubjects((s) => s.bestQuiz.cge)

  // Opening a CGE page puts the whole site in the CGE world.
  useEffect(() => {
    if (useSettings.getState().world !== 'cge') setWorld('cge')
    // only when the page is opened: the IT switch must still work from here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    document.title = 'CGE — Le vrai du faux · NetLab Academy'
  }, [])

  const stepsDone = STEPS.filter((s) => read[`cge:step:${s.id}`]).length
  const axesRead = AXES.filter((a) => read[`cge:${a.id}`]).length
  const cardsKnown = CARDS.filter((c) => known[`cge:${c.term}`]).length
  const go = (t: Tab) => navigate(t === 'start' ? '/cge' : `/cge/${t}`)

  return (
    <div lang="fr">
      <GalleryHero>
        <p className="hud-label drop-shadow">Culture générale et expression · {CGE_META.session}</p>
        <h1 className="mt-3 text-[clamp(3.4rem,9vw,7.5rem)] leading-[0.9] font-semibold tracking-[-0.02em] text-[#f6ead2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
          Le <em style={{ color: GOLD }}>vrai</em>
          <br />
          du <span className="text-[#f6ead2]/70 line-through decoration-[0.05em]">faux</span>
        </h1>
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#f0e2c4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">{CGE_META.pitch}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => { go('start'); document.getElementById('cge-tabs')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary rounded-full px-6 py-3 text-lg font-semibold">
            Je pars de zéro →
          </button>
          <button onClick={() => { go('atelier'); document.getElementById('cge-tabs')?.scrollIntoView({ behavior: 'smooth' }) }} className="rounded-full border border-[#f4e8cf]/40 bg-black/30 px-6 py-3 text-lg text-[#f4e8cf] backdrop-blur hover:bg-black/50">
            ✍ Atelier d’écriture
          </button>
        </div>
        <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat value={`${stepsDone}/${STEPS.length}`} label="étapes faites" />
          <Stat value={`${axesRead}/${AXES.length}`} label="axes lus" />
          <Stat value={`${cardsKnown}/${CARDS.length}`} label="mots maîtrisés" />
          <Stat value={best !== undefined ? `${best}/${TRUE_FALSE.length}` : '—'} label="meilleur quiz" />
        </div>
      </GalleryHero>
    <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-8">
      {/* tabs */}
      <nav id="cge-tabs" className="sticky top-20 z-20 -mx-4 mt-4 scroll-mt-24 overflow-x-auto bg-bg/95 px-4 py-3 backdrop-blur-xl [scrollbar-width:none] sm:-mx-8 sm:px-8" aria-label="Sections">
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              aria-pressed={tab === t.id}
              className={cn('flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 transition-colors', tab === t.id ? 'border-transparent font-semibold text-[#1b1108]' : 'border-line text-muted hover:text-text')}
              style={tab === t.id ? { background: t.color, boxShadow: `0 6px 20px -8px ${t.color}` } : undefined}
            >
              {tab !== t.id && <span className="size-2 rounded-full" style={{ background: t.color }} />}
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <AnimatePresence mode="wait">
        <motion.section key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-6">
          <TabBanner b={BANNERS[tab]} />
          {tab === 'start' && <StartTab onNext={() => go('atelier')} />}
          {tab === 'atelier' && <AtelierTab />}
          {tab === 'theme' && <ThemeTab />}
          {tab === 'vocab' && <VocabTab />}
          {tab === 'exam' && <ExamTab />}
          {tab === 'quiz' && <QuizTab />}
          {tab === 'essay' && <EssayTab />}
        </motion.section>
      </AnimatePresence>

      <p className="mt-16 text-center text-sm text-dim">
        Sources : thème officiel « Le vrai du faux » ({CGE_META.source}). Les références proposées sont des œuvres utiles, pas la bibliographie officielle : suis en priorité les documents de ton professeur.{' '}
        <Link to="/subjects" className="underline hover:text-text">
          Toutes les matières
        </Link>
      </p>
    </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-2xl px-4 py-3">
      <p className="font-display text-3xl leading-none font-semibold">{value}</p>
      <p className="mt-1 text-sm text-dim">{label}</p>
    </div>
  )
}

/* ─────────────── Commencer ici (parcours débutant) ─────────────── */

function StartTab({ onNext }: { onNext: () => void }) {
  const read = useSubjects((s) => s.read)
  const markRead = useSubjects((s) => s.markRead)
  const firstTodo = Math.max(0, STEPS.findIndex((s) => !read[`cge:step:${s.id}`]))
  const [i, setI] = useState(firstTodo === -1 ? 0 : firstTodo)
  const done = STEPS.filter((s) => read[`cge:step:${s.id}`]).length
  const step = STEPS[i]
  const allDone = done === STEPS.length

  return (
    <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
      {/* step list */}
      <aside className="glass h-fit rounded-3xl p-4 lg:sticky lg:top-40">
        <p className="hud-label px-2">Je pars de zéro</p>
        <div className="mx-2 mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-cyan transition-all" style={{ width: `${(done / STEPS.length) * 100}%` }} />
        </div>
        <p className="mx-2 mt-1 text-sm text-dim">
          {done} / {STEPS.length} étapes
        </p>
        <ol className="mt-3 grid gap-1">
          {STEPS.map((s, k) => {
            const ok = !!read[`cge:step:${s.id}`]
            return (
              <li key={s.id}>
                <button onClick={() => setI(k)} className={cn('flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors', k === i ? 'bg-cyan-soft text-text' : 'text-muted hover:text-text')}>
                  <span className={cn('grid size-7 shrink-0 place-items-center rounded-full border text-sm', ok && 'cge-seal border-transparent')} style={ok ? undefined : { borderColor: STEP_COLORS[k % STEP_COLORS.length], color: STEP_COLORS[k % STEP_COLORS.length], background: k === i ? `${STEP_COLORS[k % STEP_COLORS.length]}33` : undefined }}>{ok ? <Check className="size-3.5" /> : k + 1}</span>
                  <span className="leading-tight">{s.title}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </aside>

      {/* step content */}
      <AnimatePresence mode="wait">
        <motion.article key={step.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }} className="glass rounded-3xl p-6 sm:p-10">
          <p className="hud-label">
            Étape {i + 1} sur {STEPS.length}
          </p>
          <h2 className="mt-2 text-4xl leading-tight font-semibold sm:text-5xl">{step.title}</h2>
          <p className="mt-4 rounded-r-2xl border-l-4 py-2 pr-3 pl-4 text-xl" style={{ borderColor: STEP_COLORS[i % STEP_COLORS.length], background: `${STEP_COLORS[i % STEP_COLORS.length]}1f` }}>
            <b style={{ color: STEP_COLORS[i % STEP_COLORS.length] === '#4f7fbf' ? '#8fb3e6' : STEP_COLORS[i % STEP_COLORS.length] }}>En bref : </b>
            {step.short}
          </p>
          <ul className="mt-6 grid gap-3 text-lg leading-relaxed">
            {step.explain.map((e) => (
              <li key={e} className="flex gap-3">
                <span className="mt-2.5 size-2 shrink-0 rotate-45" style={{ background: GOLD }} />
                <span>{e}</span>
              </li>
            ))}
          </ul>
          {step.example && (
            <div className="cge-paper mt-8 p-6 sm:p-7">
              <p className="cge-paper-label text-lg">✒ {step.example.label}</p>
              <p className="mt-2 text-lg leading-relaxed whitespace-pre-line">{step.example.text}</p>
            </div>
          )}
          <div className="mt-6 flex items-start gap-3 rounded-2xl p-4" style={{ background: goldSoft(0.1), border: `1px solid ${goldSoft(0.35)}` }}>
            <Lightbulb className="mt-0.5 size-5 shrink-0" style={{ color: GOLD }} />
            <p>
              <b>À retenir : </b>
              {step.remember}
            </p>
          </div>
          {step.check && <MiniCheck key={step.id} check={step.check} />}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {i > 0 && (
              <button onClick={() => setI(i - 1)} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-muted hover:text-text">
                <ArrowLeft className="size-4" /> Précédente
              </button>
            )}
            <button
              onClick={() => {
                markRead(`cge:step:${step.id}`)
                if (i + 1 < STEPS.length) setI(i + 1)
              }}
              className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold"
            >
              <Check className="size-4" /> J’ai compris{i + 1 < STEPS.length ? ' — étape suivante' : ''}
            </button>
            {allDone && (
              <button onClick={onNext} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 hover:border-cyan">
                Bravo ! Passe à l’atelier pour t’entraîner <ArrowRight className="size-4" />
              </button>
            )}
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}

function MiniCheck({ check }: { check: NonNullable<Step['check']> }) {
  const [pick, setPick] = useState<number | null>(null)
  return (
    <div className="mt-8 rounded-2xl border border-line p-5">
      <p className="hud-label">Petite vérification</p>
      <p className="mt-2 text-lg font-semibold">{check.q}</p>
      <div className="mt-3 grid gap-2">
        {check.options.map((o, k) => {
          const right = pick !== null && k === check.answer
          const wrong = pick === k && k !== check.answer
          return (
            <button key={o} disabled={pick !== null} onClick={() => setPick(k)} className={cn('rounded-xl border px-4 py-3 text-left transition-colors', right && 'border-success bg-success/15', wrong && 'border-danger bg-danger/15', pick === null && 'border-line hover:border-cyan', pick !== null && !right && !wrong && 'border-line opacity-60')}>
              {o}
            </button>
          )
        })}
      </div>
      {pick !== null && (
        <p className={cn('mt-3', pick === check.answer ? 'text-success' : 'text-danger')}>
          {pick === check.answer ? '✓ Exact ! ' : '✗ Pas tout à fait. '}
          <span className="text-text">{check.why}</span>
        </p>
      )}
    </div>
  )
}

/* ─────────────── Thème ─────────────── */

function ThemeTab() {
  const [open, setOpen] = useState<string | null>(AXES[0].id)
  const read = useSubjects((s) => s.read)
  const markRead = useSubjects((s) => s.markRead)
  useEffect(() => {
    if (open) markRead(`cge:${open}`)
  }, [open, markRead])
  return (
    <div className="grid gap-3">
      <p className="text-lg text-muted">Six grands axes pour comprendre le thème. Ouvre chaque axe : il est marqué comme lu, et tu peux réutiliser les références dans ton essai.</p>
      {AXES.map((a, i) => {
        const Icon = ICONS[a.icon]
        const isOpen = open === a.id
        return (
          <article key={a.id} className={cn('glass overflow-hidden rounded-3xl transition-colors', isOpen && 'border-line-strong')}>
            <button className="flex w-full items-center gap-4 p-5 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : a.id)}>
              <span className="grid size-12 shrink-0 place-items-center rounded-full" style={{ background: goldSoft(0.14), color: GOLD, border: `1px solid ${goldSoft(0.4)}` }}>
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="text-sm text-dim italic">Axe {['I', 'II', 'III', 'IV', 'V', 'VI'][i]}</span>
                <span className="block font-display text-2xl font-semibold">{a.title}</span>
              </span>
              {read[`cge:${a.id}`] && <Check className="size-4 text-success" aria-label="lu" />}
              <ChevronDown className={cn('size-5 text-dim transition-transform', isOpen && 'rotate-180')} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                  <div className="grid gap-6 border-t border-line p-5 sm:p-6 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                      <p className="text-lg leading-relaxed">{a.summary}</p>
                      {a.quote && (
                        <blockquote className="cge-paper mt-5 p-5">
                          <Quote className="mb-1 size-4 opacity-50" />
                          <p className="text-lg italic">« {a.quote.text} »</p>
                          <footer className="mt-1 text-sm opacity-70">— {a.quote.who}</footer>
                        </blockquote>
                      )}
                      <p className="hud-label mt-5 mb-2">Questions à se poser</p>
                      <ul className="grid gap-1.5">
                        {a.questions.map((q) => (
                          <li key={q} className="flex gap-2">
                            <span style={{ color: GOLD }}>?</span> {q}
                          </li>
                        ))}
                      </ul>
                      <p className="hud-label mt-5 mb-2">Notions clés</p>
                      <div className="flex flex-wrap gap-1.5">
                        {a.notions.map((n) => (
                          <span key={n} className="rounded-full border border-line px-3 py-0.5 text-sm text-muted">
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="hud-label mb-2">Références à citer</p>
                      <ul className="grid gap-2">
                        {a.refs.map((r) => (
                          <li key={r.work} className="rounded-2xl border border-line bg-bg/40 p-3">
                            <p className="font-semibold">
                              {r.work} <span className="font-normal text-dim italic">— {r.author}, {r.year}</span>
                            </p>
                            <p className="mt-0.5 text-muted">{r.why}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        )
      })}
    </div>
  )
}

/* ─────────────── Vocabulaire ─────────────── */

function VocabTab() {
  const known = useSubjects((s) => s.known)
  const toggle = useSubjects((s) => s.toggleKnown)
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})
  const [hideKnown, setHideKnown] = useState(false)
  const [view, setView] = useState<'cards' | 'dico'>('dico')
  const list = CARDS.filter((c) => !(hideKnown && known[`cge:${c.term}`]))
  return (
    <div>
      <div className="mb-5 flex w-fit rounded-full border border-line p-1">
        {(['dico', 'cards'] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={cn('rounded-full px-4 py-1.5', view === v ? 'bg-cyan font-semibold text-on-accent' : 'text-muted hover:text-text')}>
            {v === 'dico' ? '📖 Page de dictionnaire' : '🃏 Cartes à retourner'}
          </button>
        ))}
      </div>
      {view === 'dico' ? <DicoPage /> : (
      <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg text-muted">Clique sur une carte pour voir la définition. Marque les mots que tu connais.</p>
        <label className="flex items-center gap-2 text-muted">
          <input type="checkbox" checked={hideKnown} onChange={(e) => setHideKnown(e.target.checked)} className="accent-amber-500" /> Masquer les mots maîtrisés
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const k = `cge:${c.term}`
          const f = !!flipped[c.term]
          return (
            <div key={c.term} className="relative h-52 [perspective:1000px]">
              <motion.button
                onClick={() => setFlipped((s) => ({ ...s, [c.term]: !f }))}
                animate={{ rotateY: f ? 180 : 0 }}
                transition={{ duration: 0.45 }}
                className="relative size-full text-left [transform-style:preserve-3d]"
                aria-label={`${c.term} — ${f ? 'masquer' : 'voir'} la définition`}
              >
                <span className={cn('glass absolute inset-0 flex flex-col justify-between rounded-3xl p-5 [backface-visibility:hidden]', known[k] && 'border-success/50')}>
                  <span className="text-sm text-dim italic">Notion</span>
                  <span className="font-display text-3xl font-semibold">{c.term}</span>
                  <span className="text-sm text-dim">Retourner ↻</span>
                </span>
                <span className="cge-paper absolute inset-0 flex flex-col overflow-y-auto p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <span className="cge-paper-label text-lg">{c.term}</span>
                  <span className="mt-1 leading-relaxed">{c.def}</span>
                  {c.example && <span className="mt-2 text-sm italic opacity-75">{c.example}</span>}
                </span>
              </motion.button>
              <button onClick={() => toggle(k)} className={cn('absolute right-3 bottom-3 z-10 rounded-full border px-3 py-1 text-sm', known[k] ? 'border-success/60 bg-success/20 text-success' : 'border-line bg-bg/80 text-muted hover:text-text')}>
                {known[k] ? '✓ Je sais' : 'Je sais'}
              </button>
            </div>
          )
        })}
      </div>
      </div>
      )}
    </div>
  )
}

function DicoPage() {
  const sorted = [...CARDS].sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }))
  const first = sorted[0].term.toUpperCase()
  const last = sorted[sorted.length - 1].term.toUpperCase()
  return (
    <div className="cge-paper cge-pages mx-auto max-w-5xl px-6 py-8 sm:px-12 sm:py-10">
      <div className="flex items-baseline justify-between border-b border-[#2b1c10]/40 pb-2 text-sm tracking-[0.25em] text-[#5a3a20]">
        <span>{first} — {last}</span>
        <span className="italic tracking-normal">Le vrai du faux · petit dictionnaire</span>
        <span>XLII</span>
      </div>
      <h3 className="mt-6 text-center font-display text-4xl font-semibold text-[#3a2412]">Dictionnaire du vrai et du faux</h3>
      <p className="mx-auto mt-1 mb-8 max-w-xl text-center text-sm italic opacity-70">À l’usage des étudiants de BTS — les mots à connaître et à réemployer dans ses copies</p>
      <div className="cge-dico text-[1.05rem] leading-relaxed">
        {sorted.map((c, i) => (
          <p key={c.term} className={cn('cge-dico-entry', i === 0 && 'cge-dropcap')}>
            <span className="cge-dico-head">{c.term}</span>
            <span className="italic opacity-70"> — </span>
            {c.def}
            {c.example && <span className="italic opacity-75"> ◊ {c.example}</span>}
          </p>
        ))}
      </div>
      <p className="mt-6 border-t border-[#2b1c10]/30 pt-2 text-center text-sm tracking-[0.3em] text-[#5a3a20]">— 342 —</p>
    </div>
  )
}

/* ─────────────── L’épreuve ─────────────── */

function ExamTab() {
  const total = EXAM.timing.reduce((s, t) => s + t.min, 0)
  const cols = ['#d9a945', '#c0703e', '#9a3b34', '#7d8a5a', '#8a7a62']
  return (
    <div className="grid gap-6">
      <div className="glass rounded-3xl p-6">
        <p className="hud-label">Format depuis la session 2025</p>
        <p className="mt-2 font-display text-4xl font-semibold">{EXAM.duration} · 20 points</p>
        <p className="mt-2 text-lg text-muted">{EXAM.corpus}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {EXAM.parts.map((p, i) => (
          <div key={p.title} className="glass rounded-3xl p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-2xl font-semibold">{p.title}</h3>
              <span className="cge-seal shrink-0 px-3 py-1 text-sm">{p.points}</span>
            </div>
            <p className="mt-2 text-muted">{p.what}</p>
            <ol className="mt-4 grid gap-2.5">
              {p.method.map((m, j) => (
                <li key={m} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-sm" style={{ color: GOLD }}>
                    {j + 1}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
            {i === 1 && (
              <div className="cge-paper mt-5 p-4">
                <p className="cge-paper-label">Le paragraphe A-E-I</p>
                <p className="mt-1">
                  <b>A</b>rgument : l’idée. <b>E</b>xplication : pourquoi c’est vrai. <b>I</b>llustration : un exemple précis (œuvre, auteur, date, document du corpus).
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="glass rounded-3xl p-6">
        <p className="hud-label mb-3">Gérer ses 3 heures</p>
        <div className="flex h-11 overflow-hidden rounded-xl">
          {EXAM.timing.map((t, i) => (
            <div key={t.step} title={`${t.step} — ${t.min} min`} className="grid place-items-center text-sm font-bold text-[#1b1108]" style={{ width: `${(t.min / total) * 100}%`, background: cols[i] }}>
              {t.min}′
            </div>
          ))}
        </div>
        <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
          {EXAM.timing.map((t, i) => (
            <li key={t.step} className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: cols[i] }} /> {t.step} — <b>{t.min} min</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-dim">Proposition de répartition : adapte-la à ton rythme lors des entraînements.</p>
      </div>
    </div>
  )
}

/* ─────────────── Vrai ou faux ? ─────────────── */

function shuffle<T>(a: T[]) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

function QuizTab() {
  const [seed, setSeed] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deck = useMemo(() => shuffle(TRUE_FALSE), [seed])
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [score, setScore] = useState(0)
  const setBest = useSubjects((s) => s.setBest)
  const done = i >= deck.length
  const q = deck[i]

  const pick = (v: boolean) => {
    if (answer !== null) return
    setAnswer(v)
    if (v === q.a) setScore((s) => s + 1)
  }
  const next = () => {
    const ni = i + 1
    setAnswer(null)
    setI(ni)
    if (ni >= deck.length) setBest('cge', score)
  }
  const restart = () => {
    setSeed((s) => s + 1)
    setI(0)
    setScore(0)
    setAnswer(null)
  }

  if (done) {
    const pct = Math.round((score / deck.length) * 100)
    return (
      <div className="glass mx-auto max-w-xl rounded-3xl p-8 text-center">
        <p className="hud-label">Résultat</p>
        <p className="mt-3 font-display text-7xl font-semibold" style={{ color: pct >= 70 ? 'var(--success)' : GOLD }}>
          {score}/{deck.length}
        </p>
        <p className="mt-3 text-lg text-muted">{pct >= 85 ? 'Excellent ! Tu distingues très bien le vrai du faux.' : pct >= 60 ? 'Bien ! Relis les axes où tu as hésité.' : 'Relis les étapes « Commencer ici » et les axes du thème, puis retente ta chance.'}</p>
        <button onClick={restart} className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold">
          <RotateCcw className="size-4" /> Recommencer
        </button>
      </div>
    )
  }

  const correct = answer !== null && answer === q.a
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between text-dim">
        <span>
          {i + 1} / {deck.length}
        </span>
        <span>Score : {score}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-cyan transition-all" style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }} className="cge-paper mt-5 p-6 sm:p-8">
          <p className="cge-paper-label">Vrai ou faux ?</p>
          <p className="mt-2 font-display text-3xl leading-snug font-semibold">{q.s}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {([true, false] as const).map((v) => {
              const chosen = answer === v
              const isRight = answer !== null && v === q.a
              return (
                <button
                  key={String(v)}
                  onClick={() => pick(v)}
                  disabled={answer !== null}
                  className={cn(
                    'rounded-xl border-2 py-4 font-display text-2xl font-bold tracking-wider transition-all',
                    answer === null && (v ? 'border-[#4d6b2a] text-[#3d5a1e] hover:bg-[#4d6b2a]/15' : 'border-[#8a2a24] text-[#7a2420] hover:bg-[#8a2a24]/12'),
                    isRight && 'border-[#4d6b2a] bg-[#4d6b2a] text-[#f4ead0]',
                    chosen && !isRight && 'border-[#8a2a24] bg-[#8a2a24] text-[#f4ead0]',
                    answer !== null && !chosen && !isRight && 'border-[#2b1c10]/20 text-[#2b1c10]/40',
                  )}
                >
                  {v ? 'VRAI' : 'FAUX'}
                </button>
              )
            })}
          </div>
          {answer !== null && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 border-t border-[#2b1c10]/20 pt-4">
              <p className={cn('flex items-center gap-2 text-lg font-semibold', correct ? 'text-[#3d5a1e]' : 'text-[#7a2420]')}>
                {correct ? <Check className="size-5" /> : <X className="size-5" />} {correct ? 'Bonne réponse' : `Raté : c’était ${q.a ? 'VRAI' : 'FAUX'}`}
              </p>
              <p className="mt-1 text-lg">{q.why}</p>
              <button onClick={next} className="btn-primary mt-4 rounded-full px-5 py-2 font-semibold">
                {i + 1 < deck.length ? 'Question suivante →' : 'Voir mon score'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ─────────────── Essai ─────────────── */

function EssayTab() {
  const [sel, setSel] = useState(0)
  const [draft, setDraft] = useState<Record<number, string>>({})
  const [shown, setShown] = useState<Record<number, boolean>>({})
  const e = ESSAYS[sel]
  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <div className="grid h-fit gap-2">
        <p className="text-muted">Choisis un sujet d’entraînement :</p>
        {ESSAYS.map((x, i) => (
          <button key={x.subject} onClick={() => setSel(i)} className={cn('rounded-2xl border p-3 text-left transition-colors', sel === i ? 'border-cyan bg-cyan-soft font-semibold' : 'border-line text-muted hover:text-text')}>
            {x.subject}
          </button>
        ))}
      </div>
      <div className="glass rounded-3xl p-6 sm:p-8">
        <p className="hud-label">Sujet d’essai</p>
        <h3 className="mt-2 text-4xl leading-tight font-semibold">{e.subject}</h3>
        <p className="mt-3 text-muted">
          Avant de commencer, relis les étapes 6, 7 et 8 de « Commencer ici » : comprendre le sujet, faire un plan, écrire un paragraphe.
        </p>
        <ol className="mt-6 grid gap-4">
          <li>
            <p className="flex items-center gap-2 text-lg font-semibold">
              <PenLine className="size-4" style={{ color: GOLD }} /> 1. Ta problématique et ton plan (au brouillon)
            </p>
            <textarea
              value={draft[sel] ?? ''}
              onChange={(ev) => setDraft((d) => ({ ...d, [sel]: ev.target.value }))}
              placeholder={'Problématique : …\nI. OUI : …\nII. MAIS : …\nIII. EN FAIT : …'}
              rows={6}
              className="cge-paper mt-2 w-full p-4 text-lg outline-none placeholder:text-[#2b1c10]/40 focus:ring-2 focus:ring-amber-400/50"
            />
          </li>
          <li>
            <button onClick={() => setShown((s) => ({ ...s, [sel]: !s[sel] }))} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 hover:border-cyan">
              <Lightbulb className="size-4" style={{ color: GOLD }} /> 2. {shown[sel] ? 'Masquer' : 'Comparer avec'} une proposition de plan
            </button>
            <AnimatePresence>
              {shown[sel] && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-4 rounded-2xl border border-line bg-bg/40 p-5">
                    <p>
                      <b>Problématique :</b> {e.problem}
                    </p>
                    <div className="mt-4 grid gap-4">
                      {e.plan.map((p) => (
                        <div key={p.part}>
                          <p className="text-lg font-semibold" style={{ color: GOLD }}>
                            {p.part}
                          </p>
                          <ul className="mt-1 grid gap-1 text-muted">
                            {p.points.map((pt) => (
                              <li key={pt}>• {pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-dim">Références utiles : {e.refs.join(' · ')}. Ce n’est qu’une proposition : d’autres plans sont possibles.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ol>
      </div>
    </div>
  )
}
