import { useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Eye, Lightbulb, PenLine, RotateCcw, Sparkles, Wand2, X } from 'lucide-react'
import { analyze, REWRITES, WRITE_EXERCISES, type Analysis, type Mark, type MarkKind, type WriteExercise } from '@/content/subjects/cgeCoach'
import { useSubjects } from '@/store/subjects'
import { CorpusGuide } from './CorpusGuide'
import { cn } from '@/lib/cn'

/** Pigments of the old masters, used to colour-code the coach. */
export const PIGMENT = {
  lapis: '#4f7fbf',
  viridian: '#3f7a5a',
  madder: '#b04a63',
  vermilion: '#c8462b',
  ochre: '#d9a945',
  violet: '#7a5aa6',
}
const MARK_STYLE: Record<MarkKind, { color: string; label: string }> = {
  connector: { color: PIGMENT.lapis, label: 'Connecteur' },
  quote: { color: PIGMENT.ochre, label: 'Preuve / citation' },
  explain: { color: PIGMENT.viridian, label: 'Explication' },
  example: { color: PIGMENT.madder, label: 'Exemple précis' },
  fault: { color: PIGMENT.vermilion, label: 'À améliorer' },
  question: { color: PIGMENT.violet, label: 'Question' },
}

export function AtelierTab() {
  const [sel, setSel] = useState<string>('corpus')
  const ex = WRITE_EXERCISES.find((e) => e.id === sel)
  return (
    <div>
      <div className="cge-paper mb-6 flex items-start gap-4 p-5">
        <Wand2 className="mt-1 size-6 shrink-0" style={{ color: PIGMENT.madder }} />
        <div>
          <p className="cge-paper-label text-xl">L’atelier d’écriture</p>
          <p className="mt-1 text-lg">Écris directement dans la feuille. Ton correcteur lit ton texte <b>pendant que tu tapes</b> : il coche ce qui est réussi, souligne en rouge ce qu’il faut améliorer, et te donne des conseils pour mieux l’écrire.</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {WRITE_EXERCISES.map((e) => (
          <ExerciseCard key={e.id} color={e.color} active={sel === e.id} onClick={() => setSel(e.id)} title={e.title} sub={e.mode === 'question' ? 'Partie 1 · questions' : e.mode === 'paragraph' ? 'Partie 2 · essai' : 'Partie 2 · essai'} id={e.id} />
        ))}
        <ExerciseCard color={PIGMENT.violet} active={sel === 'corpus'} onClick={() => setSel('corpus')} title="Question de corpus guidée" sub="Partie 1 · méthode du cours" id="corpus" />
        <ExerciseCard color={PIGMENT.ochre} active={sel === 'rewrite'} onClick={() => setSel('rewrite')} title="Réécris mieux" sub="Choisis la meilleure version" id="rewrite" />
      </div>
      <div className="mt-6">
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {ex ? <WritingDesk ex={ex} /> : sel === 'corpus' ? <CorpusGuide /> : <RewriteGame />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function ExerciseCard({ color, active, onClick, title, sub, id }: { color: string; active: boolean; onClick: () => void; title: string; sub: string; id: string }) {
  const best = useSubjects((s) => s.bestQuiz[`atelier:${id}`])
  return (
    <button
      onClick={onClick}
      className={cn('relative overflow-hidden rounded-2xl border p-4 text-left transition-all', active ? 'scale-[1.02] shadow-xl' : 'opacity-85 hover:opacity-100')}
      style={{ borderColor: active ? color : 'var(--line)', background: `linear-gradient(160deg, ${color}${active ? '40' : '22'}, transparent 70%), var(--surface)` }}
    >
      <span className="absolute -top-6 -right-6 size-20 rounded-full opacity-40 blur-xl" style={{ background: color }} />
      <span className="relative block text-sm italic" style={{ color }}>
        {sub}
      </span>
      <span className="relative mt-1 block font-display text-2xl font-semibold">{title}</span>
      {best !== undefined && <span className="relative mt-2 block text-sm text-dim">Meilleur score : {best} %</span>}
    </button>
  )
}

/* ───────────── Writing desk with live coach ───────────── */

function WritingDesk({ ex }: { ex: WriteExercise }) {
  const [text, setText] = useState(ex.starter)
  const [showModel, setShowModel] = useState(false)
  const setBest = useSubjects((s) => s.setBest)
  const a = useMemo(() => analyze(text, ex.mode, { keywords: ex.keywords, minWords: ex.minWords, maxWords: ex.maxWords }), [text, ex])

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* left: consigne + paper */}
      <div className="grid gap-4">
        <div className="rounded-2xl border p-5" style={{ borderColor: `${ex.color}66`, background: `linear-gradient(135deg, ${ex.color}26, transparent 70%)` }}>
          <p className="text-sm italic" style={{ color: ex.color }}>
            Consigne
          </p>
          <p className="mt-1 text-xl font-semibold">{ex.consigne}</p>
          {ex.doc && (
            <div className="cge-paper mt-4 p-4">
              <p className="text-lg leading-relaxed italic">« {ex.doc.text} »</p>
              <p className="mt-2 text-sm opacity-70">{ex.doc.source}</p>
            </div>
          )}
        </div>
        <div className="cge-paper relative p-1">
          <div className="pointer-events-none absolute inset-y-0 left-10 w-px bg-[#b04a63]/40" />
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setShowModel(false)
            }}
            onBlur={() => a.words > 5 && setBest(`atelier:${ex.id}`, a.score)}
            rows={11}
            spellCheck
            lang="fr"
            className="w-full resize-y bg-transparent py-4 pr-5 pl-14 text-lg leading-[2rem] text-[#2b1c10] outline-none [background-image:repeating-linear-gradient(transparent,transparent_calc(2rem-1px),rgb(79_127_191/0.25)_calc(2rem-1px),rgb(79_127_191/0.25)_2rem)] [background-attachment:local]"
            aria-label="Ta réponse"
          />
          <div className="flex items-center justify-between border-t border-[#2b1c10]/15 px-4 py-2 text-sm text-[#2b1c10]/70">
            <span>
              {a.words} mots · objectif {ex.minWords}–{ex.maxWords}
            </span>
            <span className="flex gap-3">
              <button onClick={() => setText(ex.starter)} className="inline-flex items-center gap-1 hover:text-[#2b1c10]">
                <RotateCcw className="size-3.5" /> Recommencer
              </button>
              <button onClick={() => setShowModel((v) => !v)} className="inline-flex items-center gap-1 hover:text-[#2b1c10]">
                <Eye className="size-3.5" /> {showModel ? 'Masquer' : 'Voir'} un modèle
              </button>
            </span>
          </div>
        </div>
        <AnimatePresence>
          {showModel && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="rounded-2xl border p-5" style={{ borderColor: `${PIGMENT.viridian}88`, background: `${PIGMENT.viridian}22` }}>
                <p className="flex items-center gap-2 font-semibold" style={{ color: '#9fd0b3' }}>
                  <Sparkles className="size-4" /> Une réponse modèle — compare avec la tienne
                </p>
                <Annotated text={ex.model} marks={analyze(ex.model, ex.mode, { keywords: ex.keywords, minWords: ex.minWords, maxWords: ex.maxWords }).marks} className="mt-2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* right: live coach */}
      <Coach a={a} text={text} color={ex.color} />
    </div>
  )
}

function Coach({ a, text, color }: { a: Analysis; text: string; color: string }) {
  const tone = a.score >= 80 ? PIGMENT.viridian : a.score >= 50 ? PIGMENT.ochre : PIGMENT.vermilion
  const firstFix = a.checks.find((c) => !c.ok)
  return (
    <aside className="glass h-fit rounded-3xl p-5 lg:sticky lg:top-40">
      <div className="flex items-center gap-4">
        <ScoreRing value={a.score} color={tone} />
        <div>
          <p className="hud-label">Ton correcteur</p>
          <p className="font-display text-2xl font-semibold">{a.words === 0 ? 'À toi d’écrire !' : a.score >= 90 ? 'Excellent ✨' : a.score >= 70 ? 'Très bien, presque parfait' : a.score >= 45 ? 'Bon début, continue' : 'Suis les conseils ci-dessous'}</p>
        </div>
      </div>

      {firstFix && a.words > 0 && (
        <motion.div key={firstFix.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="mt-4 flex gap-3 rounded-2xl p-3" style={{ background: `${color}22`, border: `1px solid ${color}66` }}>
          <Lightbulb className="mt-0.5 size-5 shrink-0" style={{ color }} />
          <p>
            <b>Prochaine étape : </b>
            {firstFix.tip}
          </p>
        </motion.div>
      )}

      <ul className="mt-4 grid gap-1.5">
        {a.checks.map((c) => (
          <li key={c.id} className="flex items-start gap-2.5">
            <motion.span key={String(c.ok)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white" style={{ background: c.ok ? PIGMENT.viridian : 'transparent', border: c.ok ? 'none' : `1.5px solid ${PIGMENT.vermilion}` }}>
              {c.ok ? <Check className="size-3" /> : <X className="size-3" style={{ color: PIGMENT.vermilion }} />}
            </motion.span>
            <span className={cn(c.ok ? 'text-text' : 'text-muted')}>{c.label}</span>
          </li>
        ))}
      </ul>

      {a.tips.length > 0 && (
        <div className="mt-4 grid gap-2">
          {a.tips.map((t) => (
            <p key={t} className="flex gap-2 text-sm text-muted">
              <PenLine className="mt-0.5 size-4 shrink-0" style={{ color: PIGMENT.lapis }} /> {t}
            </p>
          ))}
        </div>
      )}

      {a.words > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="hud-label mb-2">Ta copie annotée</p>
          <Annotated text={text} marks={a.marks} />
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {(['connector', 'quote', 'explain', 'example', 'fault'] as MarkKind[]).map((k) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm" style={{ background: MARK_STYLE[k].color }} /> {MARK_STYLE[k].label}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}

function ScoreRing({ value, color }: { value: number; color: string }) {
  const r = 26
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--line)" strokeWidth="6" />
      <motion.circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={c} animate={{ strokeDashoffset: c - (value / 100) * c }} transition={{ type: 'spring', stiffness: 80, damping: 18 }} />
      <text x="32" y="37" textAnchor="middle" transform="rotate(90 32 32)" fontSize="15" fontWeight="700" fill="var(--text)">
        {value}
      </text>
    </svg>
  )
}

/** Render text with coloured, non-overlapping highlights. Faults get a tooltip with the advice. */
function Annotated({ text, marks, className }: { text: string; marks: Mark[]; className?: string }) {
  const parts: ReactNode[] = []
  let pos = 0
  for (const m of marks) {
    if (m.start < pos) continue
    if (m.start > pos) parts.push(text.slice(pos, m.start))
    const st = MARK_STYLE[m.kind]
    const fault = m.kind === 'fault'
    parts.push(
      <span
        key={`${m.start}-${m.kind}`}
        title={m.note ?? st.label}
        className={cn('rounded-[3px] px-0.5', fault && 'cursor-help underline decoration-wavy decoration-2 underline-offset-4')}
        style={fault ? { textDecorationColor: st.color, color: '#ffb4a3' } : { background: `${st.color}40`, boxShadow: `inset 0 -2px 0 ${st.color}` }}
      >
        {text.slice(m.start, m.end)}
      </span>,
    )
    pos = m.end
  }
  if (pos < text.length) parts.push(text.slice(pos))
  return <p className={cn('text-lg leading-relaxed whitespace-pre-wrap', className)}>{parts}</p>
}

/* ───────────── Rewrite game ───────────── */

function RewriteGame() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const setBest = useSubjects((s) => s.setBest)
  const done = i >= REWRITES.length
  if (done) {
    return (
      <div className="cge-paper mx-auto max-w-xl p-8 text-center">
        <p className="cge-paper-label text-xl">Bilan</p>
        <p className="mt-2 font-display text-6xl font-semibold">
          {score}/{REWRITES.length}
        </p>
        <p className="mt-2 text-lg">Retiens les réflexes : un vocabulaire précis, pas d’oral, et toujours une justification.</p>
        <button
          onClick={() => {
            setI(0)
            setScore(0)
            setPick(null)
          }}
          className="btn-primary mt-5 rounded-full px-5 py-2.5 font-semibold"
        >
          Recommencer
        </button>
      </div>
    )
  }
  const r = REWRITES[i]
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-dim">
        Phrase {i + 1} / {REWRITES.length} · Score : {score}
      </p>
      <div className="mt-3 rounded-2xl border p-5" style={{ borderColor: `${PIGMENT.vermilion}88`, background: `${PIGMENT.vermilion}1f` }}>
        <p className="text-sm italic" style={{ color: '#f0a08c' }}>
          Phrase maladroite
        </p>
        <p className="mt-1 font-display text-2xl">« {r.weak} »</p>
      </div>
      <p className="mt-5 mb-2 text-lg">Quelle est la meilleure version pour une copie ?</p>
      <div className="grid gap-2">
        {r.options.map((o, k) => {
          const right = pick !== null && k === r.answer
          const wrong = pick === k && k !== r.answer
          return (
            <button
              key={o}
              disabled={pick !== null}
              onClick={() => {
                setPick(k)
                if (k === r.answer) setScore((s) => s + 1)
              }}
              className={cn('rounded-xl border-2 px-4 py-3 text-left text-lg transition-colors', pick === null && 'border-line hover:border-cyan', pick !== null && !right && !wrong && 'border-line opacity-50')}
              style={right ? { borderColor: PIGMENT.viridian, background: `${PIGMENT.viridian}33` } : wrong ? { borderColor: PIGMENT.vermilion, background: `${PIGMENT.vermilion}2a` } : undefined}
            >
              {o}
            </button>
          )
        })}
      </div>
      {pick !== null && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="cge-paper mt-4 p-4">
          <p className="cge-paper-label">{pick === r.answer ? '✓ Bien vu !' : '✗ Pas cette fois'}</p>
          <p className="mt-1 text-lg">{r.why}</p>
          <button
            onClick={() => {
              const ni = i + 1
              setI(ni)
              setPick(null)
              if (ni >= REWRITES.length) setBest('atelier:rewrite', Math.round(((score) / REWRITES.length) * 100))
            }}
            className="btn-primary mt-3 rounded-full px-5 py-2 font-semibold"
          >
            {i + 1 < REWRITES.length ? 'Phrase suivante →' : 'Voir mon bilan'}
          </button>
        </motion.div>
      )}
    </div>
  )
}
