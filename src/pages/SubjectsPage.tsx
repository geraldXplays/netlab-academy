import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { SUBJECTS } from '@/content/subjects'
import { useI18n } from '@/i18n'
import { Reveal, RevealItem } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

/** Hub listing every BTS SIO subject. */
export default function SubjectsPage() {
  const { l, lang } = useI18n()
  const tr = (en: string, fr: string) => (lang === 'fr' ? fr : en)
  useEffect(() => {
    document.title = `${tr('Subjects', 'Matières')} · NetLab Academy`
  })
  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-8 sm:pt-32">
      <p className="hud-label">BTS SIO · SISR</p>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1] font-semibold tracking-[-0.04em]">{tr('All your subjects', 'Toutes tes matières')}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        {tr('Not just networking: every BTS SIO subject in one place, with lessons, quizzes and exam methods.', 'Pas seulement le réseau : toutes les matières du BTS SIO au même endroit, avec cours, quiz et méthodes d’épreuve.')}
      </p>
      <Reveal className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SUBJECTS.map((s) => {
          const inner = (
            <>
              <div className="flex items-center justify-between">
                <span className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold" style={{ background: `${s.color}22`, color: s.color }}>
                  {s.short}
                </span>
                {s.status === 'soon' ? (
                  <span className="flex items-center gap-1 font-mono text-[0.68rem] text-dim uppercase">
                    <Clock className="size-3" /> {tr('Soon', 'Bientôt')}
                  </span>
                ) : (
                  <ArrowRight className="size-4 text-dim transition-transform group-hover:translate-x-1 group-hover:text-text" />
                )}
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold tracking-tight">{l(s.title)}</h2>
              <p className="mt-2 text-sm text-muted">{l(s.blurb)}</p>
              <div className="mt-auto pt-6">
                <div className="h-1 rounded-full" style={{ background: s.status === 'ready' ? s.color : 'var(--line)' }} />
              </div>
            </>
          )
          return (
            <RevealItem key={s.id}>
              {s.to ? (
                <Link to={s.to} className="group glass flex h-full flex-col rounded-3xl p-6 transition-colors hover:border-line-strong">
                  {inner}
                </Link>
              ) : (
                <div className={cn('glass flex h-full flex-col rounded-3xl p-6 opacity-70')}>{inner}</div>
              )}
            </RevealItem>
          )
        })}
      </Reveal>
    </div>
  )
}
