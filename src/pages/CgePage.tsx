import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, BookOpen, Check, ChevronDown, Cpu, Eye, Lightbulb, Newspaper, PenLine, Quote, RotateCcw, Scale, Theater, X, type LucideIcon } from 'lucide-react'
import { AXES, CARDS, CGE_META, ESSAYS, EXAM, TRUE_FALSE, type Axis } from '@/content/subjects/cge'
import { useSubjects } from '@/store/subjects'
import { cn } from '@/lib/cn'

const ICONS: Record<Axis['icon'], LucideIcon> = { mask: Theater, eye: Eye, book: BookOpen, news: Newspaper, cpu: Cpu, scale: Scale }
const PINK = '#f472b6'
type Tab = 'theme' | 'vocab' | 'exam' | 'quiz' | 'essay'
const TABS: { id: Tab; label: string }[] = [
  { id: 'theme', label: 'Le thème' },
  { id: 'vocab', label: 'Vocabulaire' },
  { id: 'exam', label: 'L’épreuve' },
  { id: 'quiz', label: 'Vrai ou faux ?' },
  { id: 'essay', label: 'S’entraîner à l’essai' },
]

export default function CgePage() {
  const [tab, setTab] = useState<Tab>('theme')
  const read = useSubjects((s) => s.read)
  const known = useSubjects((s) => s.known)
  const best = useSubjects((s) => s.bestQuiz.cge)
  useEffect(() => {
    document.title = 'CGE — Le vrai du faux · NetLab Academy'
  }, [])
  const axesRead = AXES.filter((a) => read[`cge:${a.id}`]).length
  const cardsKnown = CARDS.filter((c) => known[`cge:${c.term}`]).length

  return (
    <div className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-8 sm:pt-32" lang="fr">
      <Link to="/subjects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-text">
        <ArrowLeft className="size-4" /> Matières
      </Link>

      {/* hero */}
      <header className="relative mt-6 overflow-hidden rounded-[2rem] border border-line p-8 sm:p-12" style={{ background: 'radial-gradient(120% 140% at 100% 0%, rgba(244,114,182,0.16), transparent 55%), var(--surface)' }}>
        <TrueFalseMark />
        <p className="hud-label" style={{ color: PINK }}>
          BTS · Culture générale et expression · {CGE_META.session}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
          Le <span style={{ color: PINK }}>vrai</span> du <span className="text-muted line-through decoration-[0.06em]">faux</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{CGE_META.pitch}</p>
        <p className="mt-4 text-xs text-dim">{CGE_META.source}</p>
        <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
          <Stat value={`${axesRead}/${AXES.length}`} label="axes lus" />
          <Stat value={`${cardsKnown}/${CARDS.length}`} label="mots maîtrisés" />
          <Stat value={best !== undefined ? `${best}/${TRUE_FALSE.length}` : '—'} label="meilleur quiz" />
        </div>
      </header>

      {/* tabs */}
      <nav className="sticky top-20 z-20 -mx-4 mt-8 overflow-x-auto bg-bg/80 px-4 py-3 backdrop-blur-xl [scrollbar-width:none] sm:-mx-8 sm:px-8" aria-label="Sections">
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} aria-pressed={tab === t.id} className={cn('shrink-0 rounded-full border px-4 py-2 text-sm transition-colors', tab === t.id ? 'border-transparent font-semibold text-black' : 'border-line text-muted hover:text-text')} style={tab === t.id ? { background: PINK } : undefined}>
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <AnimatePresence mode="wait">
        <motion.section key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-6">
          {tab === 'theme' && <ThemeTab />}
          {tab === 'vocab' && <VocabTab />}
          {tab === 'exam' && <ExamTab />}
          {tab === 'quiz' && <QuizTab />}
          {tab === 'essay' && <EssayTab />}
        </motion.section>
      </AnimatePresence>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-bg/40 px-4 py-3">
      <p className="font-display text-2xl font-semibold">{value}</p>
      <p className="text-xs text-dim">{label}</p>
    </div>
  )
}

/** Decorative split badge: VRAI / FAUX. */
function TrueFalseMark() {
  return (
    <div aria-hidden className="pointer-events-none absolute top-12 right-12 hidden rotate-[8deg] select-none lg:block">
      <div className="flex overflow-hidden rounded-2xl border border-line font-display text-3xl font-bold tracking-tight shadow-2xl">
        <span className="bg-emerald-400/90 px-5 py-3 text-black">VRAI</span>
        <span className="bg-rose-500/90 px-5 py-3 text-black line-through decoration-2">FAUX</span>
      </div>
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
      <p className="text-muted">Six grands axes pour comprendre le thème. Ouvre chaque axe : il est marqué comme lu, et tu peux réutiliser les références dans ton essai.</p>
      {AXES.map((a, i) => {
        const Icon = ICONS[a.icon]
        const isOpen = open === a.id
        return (
          <article key={a.id} className={cn('glass overflow-hidden rounded-3xl transition-colors', isOpen && 'border-line-strong')}>
            <button
              className="flex w-full items-center gap-4 p-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : a.id)}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl" style={{ background: `${PINK}1f`, color: PINK }}>
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-mono text-xs text-dim">Axe {i + 1}</span>
                <span className="block font-display text-xl font-semibold tracking-tight">{a.title}</span>
              </span>
              {read[`cge:${a.id}`] && <Check className="size-4 text-success" aria-label="lu" />}
              <ChevronDown className={cn('size-5 text-dim transition-transform', isOpen && 'rotate-180')} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                  <div className="grid gap-6 border-t border-line p-5 sm:p-6 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                      <p className="leading-relaxed">{a.summary}</p>
                      {a.quote && (
                        <blockquote className="mt-5 rounded-2xl border-l-4 bg-bg/40 p-4" style={{ borderColor: PINK }}>
                          <Quote className="mb-1 size-4 text-dim" />
                          <p className="italic">« {a.quote.text} »</p>
                          <footer className="mt-1 text-xs text-dim">— {a.quote.who}</footer>
                        </blockquote>
                      )}
                      <p className="hud-label mt-5 mb-2">Questions à se poser</p>
                      <ul className="grid gap-1.5 text-sm">
                        {a.questions.map((q) => (
                          <li key={q} className="flex gap-2">
                            <span style={{ color: PINK }}>?</span> {q}
                          </li>
                        ))}
                      </ul>
                      <p className="hud-label mt-5 mb-2">Notions clés</p>
                      <div className="flex flex-wrap gap-1.5">
                        {a.notions.map((n) => (
                          <span key={n} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">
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
                            <p className="text-sm font-semibold">
                              {r.work} <span className="font-normal text-dim">— {r.author}, {r.year}</span>
                            </p>
                            <p className="mt-0.5 text-sm text-muted">{r.why}</p>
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
  const list = CARDS.filter((c) => !(hideKnown && known[`cge:${c.term}`]))
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted">Clique sur une carte pour voir la définition. Marque les mots que tu connais.</p>
        <label className="flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={hideKnown} onChange={(e) => setHideKnown(e.target.checked)} className="accent-pink-400" /> Masquer les mots maîtrisés
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const k = `cge:${c.term}`
          const f = !!flipped[c.term]
          return (
            <div key={c.term} className="relative h-48 [perspective:1000px]">
              <motion.button
                onClick={() => setFlipped((s) => ({ ...s, [c.term]: !f }))}
                animate={{ rotateY: f ? 180 : 0 }}
                transition={{ duration: 0.45 }}
                className="relative size-full text-left [transform-style:preserve-3d]"
                aria-label={`${c.term} — ${f ? 'masquer' : 'voir'} la définition`}
              >
                <span className={cn('glass absolute inset-0 flex flex-col justify-between rounded-3xl p-5 [backface-visibility:hidden]', known[k] && 'border-success/40')}>
                  <span className="font-mono text-[0.68rem] tracking-wider text-dim uppercase">Notion</span>
                  <span className="font-display text-2xl font-semibold tracking-tight">{c.term}</span>
                  <span className="text-xs text-dim">Retourner ↻</span>
                </span>
                <span className="absolute inset-0 flex flex-col overflow-y-auto rounded-3xl border p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ borderColor: `${PINK}66`, background: 'var(--surface)' }}>
                  <span className="font-semibold" style={{ color: PINK }}>
                    {c.term}
                  </span>
                  <span className="mt-1 text-sm leading-relaxed">{c.def}</span>
                  {c.example && <span className="mt-2 text-xs text-muted italic">{c.example}</span>}
                </span>
              </motion.button>
              <button onClick={() => toggle(k)} className={cn('absolute right-3 bottom-3 z-10 rounded-full border px-2.5 py-1 text-xs', known[k] ? 'border-success/50 bg-success/15 text-success' : 'border-line bg-bg/70 text-muted hover:text-text')}>
                {known[k] ? '✓ Je sais' : 'Je sais'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ─────────────── L’épreuve ─────────────── */

function ExamTab() {
  const total = EXAM.timing.reduce((s, t) => s + t.min, 0)
  const cols = ['#f472b6', '#fb7185', '#a78bfa', '#818cf8', '#94a3b8']
  return (
    <div className="grid gap-6">
      <div className="glass rounded-3xl p-6">
        <p className="hud-label">Format depuis la session 2025</p>
        <p className="mt-2 font-display text-3xl font-semibold">{EXAM.duration} · 20 points</p>
        <p className="mt-2 text-muted">{EXAM.corpus}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {EXAM.parts.map((p, i) => (
          <div key={p.title} className="glass rounded-3xl p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-semibold">{p.title}</h3>
              <span className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold text-black" style={{ background: PINK }}>
                {p.points}
              </span>
            </div>
            <p className="mt-2 text-muted">{p.what}</p>
            <ol className="mt-4 grid gap-2">
              {p.method.map((m, j) => (
                <li key={m} className="flex gap-3 text-sm">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line font-mono text-xs">{j + 1}</span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
            {i === 1 && (
              <div className="mt-5 rounded-2xl border border-line bg-bg/40 p-4 text-sm">
                <p className="font-semibold">Le paragraphe A-E-I</p>
                <p className="mt-1 text-muted">
                  <b className="text-text">A</b>rgument : l’idée. <b className="text-text">E</b>xplication : pourquoi c’est vrai. <b className="text-text">I</b>llustration : un exemple précis (œuvre, auteur, date, document du corpus).
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="glass rounded-3xl p-6">
        <p className="hud-label mb-3">Gérer ses 3 heures</p>
        <div className="flex h-10 overflow-hidden rounded-xl">
          {EXAM.timing.map((t, i) => (
            <div key={t.step} title={`${t.step} — ${t.min} min`} className="grid place-items-center font-mono text-xs font-bold text-black" style={{ width: `${(t.min / total) * 100}%`, background: cols[i] }}>
              {t.min}′
            </div>
          ))}
        </div>
        <ul className="mt-4 grid gap-1.5 text-sm sm:grid-cols-2">
          {EXAM.timing.map((t, i) => (
            <li key={t.step} className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: cols[i] }} /> {t.step} — <b>{t.min} min</b>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-dim">Proposition de répartition : adapte-la à ton rythme lors des entraînements.</p>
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
        <p className="mt-3 font-display text-6xl font-semibold" style={{ color: pct >= 70 ? '#34d399' : PINK }}>
          {score}/{deck.length}
        </p>
        <p className="mt-3 text-muted">{pct >= 85 ? 'Excellent ! Tu distingues très bien le vrai du faux.' : pct >= 60 ? 'Bien ! Relis les axes où tu as hésité.' : 'Relis les axes du thème, puis retente ta chance.'}</p>
        <button onClick={restart} className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-black" style={{ background: PINK }}>
          <RotateCcw className="size-4" /> Recommencer
        </button>
      </div>
    )
  }

  const correct = answer !== null && answer === q.a
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between text-sm text-dim">
        <span className="font-mono">
          {i + 1} / {deck.length}
        </span>
        <span>Score : {score}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full transition-all" style={{ width: `${(i / deck.length) * 100}%`, background: PINK }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.2 }} className="glass mt-5 rounded-3xl p-6 sm:p-8">
          <p className="font-display text-2xl leading-snug font-semibold">{q.s}</p>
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
                    'rounded-2xl border-2 py-4 font-display text-xl font-bold transition-all',
                    answer === null && (v ? 'border-emerald-400/40 text-emerald-300 hover:bg-emerald-400/10' : 'border-rose-500/40 text-rose-300 hover:bg-rose-500/10'),
                    isRight && 'border-emerald-400 bg-emerald-400/20 text-emerald-200',
                    chosen && !isRight && 'border-rose-500 bg-rose-500/20 text-rose-200',
                    answer !== null && !chosen && !isRight && 'border-line text-dim opacity-50',
                  )}
                >
                  {v ? 'VRAI' : 'FAUX'}
                </button>
              )
            })}
          </div>
          {answer !== null && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={cn('mt-5 rounded-2xl border p-4', correct ? 'border-success/40 bg-success/10' : 'border-danger/40 bg-danger/10')}>
              <p className={cn('flex items-center gap-2 font-semibold', correct ? 'text-success' : 'text-danger')}>
                {correct ? <Check className="size-4" /> : <X className="size-4" />} {correct ? 'Bonne réponse' : `Raté : c’était ${q.a ? 'VRAI' : 'FAUX'}`}
              </p>
              <p className="mt-1 text-sm">{q.why}</p>
              <button onClick={next} className="mt-4 rounded-full px-4 py-2 text-sm font-semibold text-black" style={{ background: PINK }}>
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
        <p className="text-sm text-muted">Choisis un sujet d’entraînement :</p>
        {ESSAYS.map((x, i) => (
          <button key={x.subject} onClick={() => setSel(i)} className={cn('rounded-2xl border p-3 text-left text-sm transition-colors', sel === i ? 'bg-bg/60 font-semibold' : 'border-line text-muted hover:text-text')} style={sel === i ? { borderColor: PINK } : undefined}>
            {x.subject}
          </button>
        ))}
      </div>
      <div className="glass rounded-3xl p-6 sm:p-8">
        <p className="hud-label" style={{ color: PINK }}>
          Sujet d’essai
        </p>
        <h3 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight">{e.subject}</h3>
        <ol className="mt-6 grid gap-4">
          <li>
            <p className="flex items-center gap-2 font-semibold">
              <PenLine className="size-4" style={{ color: PINK }} /> 1. Ta problématique et ton plan (au brouillon)
            </p>
            <textarea
              value={draft[sel] ?? ''}
              onChange={(ev) => setDraft((d) => ({ ...d, [sel]: ev.target.value }))}
              placeholder={'Problématique : …\nI. …\nII. …\nIII. …'}
              rows={6}
              className="mt-2 w-full rounded-2xl border border-line bg-bg/50 p-4 font-mono text-sm outline-none focus:border-pink-400/60"
            />
          </li>
          <li>
            <button onClick={() => setShown((s) => ({ ...s, [sel]: !s[sel] }))} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-pink-400/60">
              <Lightbulb className="size-4" style={{ color: PINK }} /> 2. {shown[sel] ? 'Masquer' : 'Comparer avec'} une proposition de plan
            </button>
            <AnimatePresence>
              {shown[sel] && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-4 rounded-2xl border border-line bg-bg/40 p-5">
                    <p className="text-sm">
                      <b>Problématique :</b> {e.problem}
                    </p>
                    <div className="mt-4 grid gap-4">
                      {e.plan.map((p) => (
                        <div key={p.part}>
                          <p className="font-semibold" style={{ color: PINK }}>
                            {p.part}
                          </p>
                          <ul className="mt-1 grid gap-1 text-sm text-muted">
                            {p.points.map((pt) => (
                              <li key={pt}>• {pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-dim">Références utiles : {e.refs.join(' · ')}. Ce n’est qu’une proposition : d’autres plans sont possibles.</p>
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
