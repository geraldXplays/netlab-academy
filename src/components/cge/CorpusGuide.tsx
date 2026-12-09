import { useMemo, useState } from 'react'
import { Check, X, Quote, Eye } from 'lucide-react'
import { analyze } from '@/content/subjects/cgeCoach'

/**
 * Guided "question de corpus" on one document, following the class method:
 * présentation → Tout d'abord → Ensuite → Enfin → En somme.
 * Only short quotations of the article are shown (copyright).
 */
const DOC = {
  ref: 'Pascale Martinez, « L’œil immersif, dans un théâtre de cire : l’exemple du musée Grévin », Études théâtrales, 2021/2-3, n° 69-70',
  question: 'Quels constats Pascale Martinez dresse-t-elle sur l’évolution des statues de cire, leurs fonctions et leur contribution à la représentation d’une réalité historique, culturelle et collective à travers l’exemple du musée Grévin ?',
}
const QUOTES = [
  { q: 'associer les traditions du travail de la cire aux technologies modernes', l: 'l. 2-3', for: 'evo' },
  { q: 'renforcer l’aspect illusionniste', l: 'l. 3', for: 'fn' },
  { q: 'la tradition du portrait de cire remonte à l’époque romaine', l: 'l. 9', for: 'evo' },
  { q: 'pallier l’absence physique du roi', l: 'l. 12', for: 'fn' },
  { q: 'différencier l’original de la copie', l: 'l. 18-19', for: 'fn' },
  { q: 'la détruire revient à s’attaquer à la personne réelle', l: 'l. 36-37', for: 'fn' },
  { q: 'révélatrice du goût de l’époque', l: 'l. 46-47', for: 'rep' },
  { q: 'du monde sportif, du cinéma, de la chanson', l: 'l. 50', for: 'evo' },
  { q: 'recréant la totalité de l’histoire de France', l: 'l. 57', for: 'rep' },
]
type Block = { id: string; title: string; color: string; consigne: string; starter: string; checks: (n: string, t: string) => { label: string; ok: boolean; tip: string }[]; model: string }
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'")
const hasQuoteLine = (t: string) => /«[^»]{3,}»\s*\(l\.\s?\d+(-\d+)?\)/.test(t)
const argChecks = (word: string, keys: string[]) => (n: string, t: string) => [
  { label: `Commence par « ${word} »`, ok: n.trimStart().startsWith(norm(word)), tip: `Ton paragraphe doit commencer par « ${word}, ».` },
  { label: 'Énonce l’argument (le sujet du paragraphe)', ok: keys.some((k) => n.includes(k)), tip: `Annonce ton idée avec un mot-clé : ${keys.join(', ')}.` },
  { label: 'Une citation « … » avec la ligne (l. X)', ok: hasQuoteLine(t), tip: 'Ajoute une citation exacte entre « » suivie de la ligne : « … » (l. 12).' },
  { label: 'Tu expliques : « Cela montre que… »', ok: /(cela montre|ce qui montre|on comprend que|cela prouve|ainsi)/.test(n), tip: 'Après la citation, explique-la : « Cela montre que… ».' },
]
const BLOCKS: Block[] = [
  {
    id: 'intro', title: 'Présentation', color: '#d9a945',
    consigne: 'Présente le document (nature, auteur, « titre », date, revue), son sujet, puis reformule la question sous forme affirmative.',
    starter: 'Ce document est un article de ',
    checks: (n, t) => [
      { label: 'Nature + autrice (article, Pascale Martinez)', ok: n.includes('martinez') && /(article|texte|extrait)/.test(n), tip: 'Dis la nature du document et son autrice : « un article de Pascale Martinez ».' },
      { label: 'Titre entre guillemets', ok: /«[^»]{5,}»/.test(t), tip: 'Écris le titre entre guillemets : « L’œil immersif… ».' },
      { label: 'Date et revue (2021, Études théâtrales)', ok: n.includes('2021') && n.includes('etudes theatrales'), tip: 'Ajoute la date (2021) et la revue (Études théâtrales).' },
      { label: 'Le sujet : statues de cire / musée Grévin', ok: n.includes('cire') && n.includes('grevin'), tip: 'Présente le sujet : les statues de cire du musée Grévin.' },
      { label: 'Question reformulée (affirmative)', ok: /(constat|montre|explique)/.test(n) && !t.includes('?'), tip: 'Reformule sans « ? » : « L’autrice dresse plusieurs constats sur… ».' },
    ],
    model: 'Ce document est un article de Pascale Martinez, intitulé « L’œil immersif, dans un théâtre de cire : l’exemple du musée Grévin », paru en 2021 dans la revue Études théâtrales. Il porte sur les statues de cire du musée Grévin et sur l’illusion qu’elles produisent. L’autrice dresse plusieurs constats sur l’évolution de ces statues, sur leurs fonctions et sur ce qu’elles révèlent de notre histoire et de notre culture.',
  },
  {
    id: 'evo', title: 'Tout d’abord — l’évolution', color: '#4f7fbf',
    consigne: 'Premier argument : comment les statues de cire ont évolué (origine romaine → technologies modernes → célébrités).',
    starter: 'Tout d’abord, ',
    checks: argChecks('Tout d’abord', ['evolu', 'epoque', 'temps', 'tradition', 'change']),
    model: 'Tout d’abord, Pascale Martinez montre que les statues de cire ont beaucoup évolué. Leur tradition est ancienne puisqu’elle « remonte à l’époque romaine » (l. 9). Le musée Grévin a su la moderniser en cherchant à « associer les traditions du travail de la cire aux technologies modernes » (l. 2-3). Depuis 2006, les scènes historiques laissent place aux célébrités « du monde sportif, du cinéma, de la chanson » (l. 50). Cela montre que le musée s’adapte aux goûts de chaque époque.',
  },
  {
    id: 'fn', title: 'Ensuite — les fonctions', color: '#3f7a5a',
    consigne: 'Deuxième argument : à quoi servent les statues ? Fonction politique (le roi, les protestations) et fonction d’illusion (divertir, tromper l’œil).',
    starter: 'Ensuite, ',
    checks: argChecks('Ensuite', ['fonction', 'servent', 'politique', 'illusion', 'role']),
    model: 'Ensuite, l’autrice souligne que les statues de cire ont plusieurs fonctions. Elles ont d’abord un rôle politique : lors des funérailles royales, l’effigie permettait de « pallier l’absence physique du roi » (l. 12), et aujourd’hui encore, détruire une statue « revient à s’attaquer à la personne réelle » (l. 36-37). Elles ont aussi une fonction de divertissement fondée sur l’illusion, au point que le public peine à « différencier l’original de la copie » (l. 18-19). Cela montre que la cire sert autant à représenter le pouvoir qu’à émerveiller.',
  },
  {
    id: 'rep', title: 'Enfin — la représentation de la réalité', color: '#b04a63',
    consigne: 'Troisième argument : ce que les statues montrent de l’histoire, de la culture et de la société de leur époque.',
    starter: 'Enfin, ',
    checks: argChecks('Enfin', ['histoire', 'histori', 'culture', 'collecti', 'reflet', 'societe']),
    model: 'Enfin, Pascale Martinez explique que le musée Grévin représente une réalité historique et collective. Le théâtre de cire est en effet une esthétique « révélatrice du goût de l’époque » (l. 46-47). Depuis 2019, le musée renoue avec l’histoire grâce à un tableau « recréant la totalité de l’histoire de France » (l. 57). Cela montre que les statues de cire sont un miroir de notre histoire et de notre culture.',
  },
  {
    id: 'end', title: 'En somme — le bilan', color: '#7a5aa6',
    consigne: 'Résume les principaux éléments relevés (évolution, fonctions, représentation) pour répondre à la question.',
    starter: 'En somme, ',
    checks: (n) => [
      { label: 'Commence par « En somme »', ok: n.trimStart().startsWith('en somme'), tip: 'Commence par « En somme, ».' },
      { label: 'Reprend les 3 idées', ok: ['evolu', 'fonction', 'histo'].filter((k) => n.includes(k)).length >= 3, tip: 'Rappelle les trois idées : évolution, fonctions, histoire/culture.' },
      { label: 'Pas de nouvelle citation', ok: !/«/.test(n), tip: 'Le bilan résume : pas de nouvelle citation.' },
    ],
    model: 'En somme, Pascale Martinez constate que les statues de cire ont évolué d’un usage politique vers le divertissement, tout en gardant plusieurs fonctions, du pouvoir à l’illusion. Elles restent surtout un miroir de l’histoire et de la culture de chaque époque.',
  },
]

export function CorpusGuide() {
  const [texts, setTexts] = useState<Record<string, string>>(() => Object.fromEntries(BLOCKS.map((b) => [b.id, b.starter])))
  const [open, setOpen] = useState('intro')
  const [model, setModel] = useState<Record<string, boolean>>({})
  const results = useMemo(() => Object.fromEntries(BLOCKS.map((b) => {
    const t = texts[b.id] ?? ''
    const checks = b.checks(norm(t), t)
    const faults = analyze(t, 'paragraph', { minWords: 1, maxWords: 999 }).marks.filter((m) => m.kind === 'fault')
    return [b.id, { checks, faults: faults.map((f) => ({ word: t.slice(f.start, f.end), note: f.note })) }]
  })), [texts])
  const total = BLOCKS.reduce((s, b) => s + results[b.id].checks.length, 0)
  const done = BLOCKS.reduce((s, b) => s + results[b.id].checks.filter((c) => c.ok).length, 0)

  return (
    <div className="grid gap-5">
      <div className="cge-paper p-5">
        <p className="cge-paper-label text-lg">Question de corpus guidée</p>
        <p className="mt-1 text-sm opacity-75">{DOC.ref}</p>
        <p className="mt-3 text-lg font-semibold">{DOC.question}</p>
        <p className="mt-2 text-sm">Astuce : la question contient déjà ton plan — <b>évolution</b> → <b>fonctions</b> → <b>représentation de la réalité</b>.</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#2b1c10]/15"><div className="h-full rounded-full bg-[#3f7a5a] transition-all" style={{ width: `${(done / total) * 100}%` }} /></div>
        <p className="mt-1 text-sm">{done} / {total} critères réussis</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div className="grid gap-3">
          {BLOCKS.map((b) => {
            const r = results[b.id]
            const ok = r.checks.every((c) => c.ok) && r.faults.length === 0
            const isOpen = open === b.id
            return (
              <section key={b.id} className="glass overflow-hidden rounded-2xl" style={{ borderColor: isOpen ? b.color : undefined }}>
                <button onClick={() => setOpen(isOpen ? '' : b.id)} className="flex w-full items-center gap-3 p-4 text-left">
                  <span className="grid size-7 place-items-center rounded-full text-sm text-black" style={{ background: ok ? '#9bbf6a' : b.color }}>{ok ? <Check className="size-4" /> : BLOCKS.indexOf(b) + 1}</span>
                  <span className="flex-1 font-display text-xl font-semibold">{b.title}</span>
                  <span className="text-sm text-dim">{r.checks.filter((c) => c.ok).length}/{r.checks.length}</span>
                </button>
                {isOpen && (
                  <div className="border-t border-line p-4">
                    <p className="text-muted">{b.consigne}</p>
                    <textarea value={texts[b.id]} onChange={(e) => setTexts({ ...texts, [b.id]: e.target.value })} rows={6} lang="fr" spellCheck className="cge-paper mt-3 w-full p-4 text-lg leading-relaxed outline-none" />
                    <ul className="mt-3 grid gap-1">
                      {r.checks.map((c) => (
                        <li key={c.label} className="flex gap-2">
                          {c.ok ? <Check className="mt-1 size-4 shrink-0 text-success" /> : <X className="mt-1 size-4 shrink-0 text-danger" />}
                          <span>{c.ok ? c.label : <><b>{c.label}</b> — <span className="text-muted">{c.tip}</span></>}</span>
                        </li>
                      ))}
                      {r.faults.map((f, i) => (
                        <li key={i} className="flex gap-2"><X className="mt-1 size-4 shrink-0 text-danger" /><span><b>« {f.word} »</b> — <span className="text-muted">{f.note}</span></span></li>
                      ))}
                    </ul>
                    <button onClick={() => setModel({ ...model, [b.id]: !model[b.id] })} className="mt-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm hover:border-cyan"><Eye className="size-4" /> {model[b.id] ? 'Masquer' : 'Voir'} un modèle</button>
                    {model[b.id] && <p className="cge-paper mt-3 p-4 leading-relaxed">{b.model}</p>}
                  </div>
                )}
              </section>
            )
          })}
        </div>
        <aside className="glass h-fit rounded-2xl p-4 lg:sticky lg:top-40">
          <p className="hud-label mb-2 flex items-center gap-2"><Quote className="size-4" /> Citations utiles</p>
          <p className="mb-3 text-sm text-muted">Clique pour l’ajouter au paragraphe ouvert, avec sa ligne.</p>
          <ul className="grid gap-2">
            {QUOTES.map((q) => (
              <li key={q.q}>
                <button disabled={!open} onClick={() => setTexts({ ...texts, [open]: `${texts[open]}« ${q.q} » (${q.l}) ` })} className="w-full rounded-xl border border-line p-2 text-left text-sm hover:border-cyan disabled:opacity-50" style={{ borderLeft: `3px solid ${BLOCKS.find((b) => b.id === q.for)!.color}` }}>
                  « {q.q} » <span className="text-dim">({q.l})</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-dim">Couleur = argument où la citation est la plus utile.</p>
        </aside>
      </div>
    </div>
  )
}
