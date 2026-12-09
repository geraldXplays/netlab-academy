/**
 * Live writing coach for CGE practice.
 * Rule-based (no AI): it reads the learner's text as they type, checks the
 * structure expected at the exam and suggests concrete improvements.
 */

export type MarkKind = 'connector' | 'quote' | 'explain' | 'example' | 'fault' | 'question'
export type Mark = { start: number; end: number; kind: MarkKind; note?: string }
export type Check = { id: string; label: string; ok: boolean; tip: string; weight: number; level?: 'tip' }
export type Analysis = { words: number; checks: Check[]; marks: Mark[]; score: number; tips: string[] }

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'")

export const CONNECTORS = {
  start: ['tout d\'abord', 'd\'abord', 'premierement', 'en premier lieu', 'pour commencer', 'dans un premier temps'],
  add: ['de plus', 'en outre', 'par ailleurs', 'ensuite', 'egalement', 'enfin', 'dans un second temps'],
  oppose: ['cependant', 'pourtant', 'en revanche', 'toutefois', 'neanmoins', 'alors que', 'tandis que', 'au contraire', 'a l\'inverse'],
  explain: ['en effet', 'car', 'parce que', 'puisque', 'c\'est pourquoi', 'etant donne que'],
  example: ['par exemple', 'c\'est le cas', 'comme le montre', 'comme l\'illustre', 'prenons l\'exemple', 'ainsi, dans', 'notamment'],
  conclude: ['ainsi', 'donc', 'finalement', 'en conclusion', 'pour conclure', 'en somme', 'en definitive'],
  show: ['cela montre', 'ce qui montre', 'cela prouve', 'ce qui prouve', 'on comprend que', 'cela signifie', 'cela revele', 'ce qui revele', 'cela souligne', 'montre que'],
  plan: ['nous verrons', 'nous montrerons', 'nous etudierons', 'dans une premiere partie', 'puis nous', 'avant de', 'dans un second temps'],
}

/** Familiar or weak phrases → better wording. Patterns run on normalised text. */
const FAULTS: { re: RegExp; note: string }[] = [
  { re: /\b(c'est|il faut|j'ai|on a|il y a|je sais|ca marche|il y avait|on peut|ils ont|elle a|il a) pas\b/g, note: 'Oubli du « ne » : écris par exemple « ce n’est pas », « il ne faut pas ».' },
  { re: /\b(y'a|ya|y a)\b/g, note: 'Trop familier : écris « il y a ».' },
  { re: /\bca\b/g, note: '« ça » est familier à l’écrit : préfère « cela ».' },
  { re: /\b(truc|trucs|chose|choses)\b/g, note: 'Mot trop vague : nomme précisément ce dont tu parles.' },
  { re: /\b(genre|bah|bref|du coup|trop bien)\b/g, note: 'Expression orale : à éviter dans une copie.' },
  { re: /\b(beaucoup de gens|des gens|les gens)\b/g, note: 'Trop vague : précise qui (« les internautes », « les citoyens », « certains auteurs »…).' },
  { re: /\btout le monde sait\b/g, note: 'Affirmation sans preuve : donne plutôt un exemple précis.' },
  { re: /\b(de nos jours|depuis la nuit des temps|depuis toujours)\b/g, note: 'Formule cliché : remplace-la par un fait ou une date précise.' },
  { re: /\bon va voir\b/g, note: 'Trop oral : écris « nous verrons ».' },
]
const OPINION = /\b(je pense|je crois|a mon avis|selon moi|personnellement|moi je)\b/g

const STOP = new Set(
  'les des une dans pour avec sans mais plus tout tous toute toutes elle elles nous vous ils sont etre avoir fait faire cette cela ceci comme aussi donc ainsi alors leur leurs entre encore meme tres peut sont etait etre dont quand parce chez sous apres avant bien autre autres ceux celle celui notre votre quelle quel quels quelles faut verite'.split(' '),
)

/** Find every occurrence of a list of phrases (accent-insensitive) and return marks on the original text. */
function findPhrases(n: string, phrases: string[], kind: MarkKind): Mark[] {
  const out: Mark[] = []
  for (const p of phrases) {
    const re = new RegExp(`(^|[^a-z])(${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=[^a-z]|$)`, 'g')
    let m: RegExpExecArray | null
    while ((m = re.exec(n))) {
      const start = m.index + m[1].length
      out.push({ start, end: start + m[2].length, kind })
    }
  }
  return out
}

export type CoachMode = 'question' | 'paragraph' | 'intro'

export function analyze(text: string, mode: CoachMode, opts: { keywords?: string[]; minWords: number; maxWords: number }): Analysis {
  const n = norm(text)
  const words = (text.match(/[A-Za-zÀ-ÿœŒ'’-]+/g) ?? []).length
  const marks: Mark[] = []
  const checks: Check[] = []
  const tips: string[] = []
  const has = (k: keyof typeof CONNECTORS) => {
    const ms = findPhrases(n, CONNECTORS[k], k === 'show' || k === 'explain' ? 'explain' : k === 'example' ? 'example' : 'connector')
    marks.push(...ms)
    return ms
  }

  // quotes « … » " … " “ … ”
  const quoteRe = /«[^»]{3,}»|“[^”]{3,}”|"[^"]{3,}"/g
  let qm: RegExpExecArray | null
  let quotes = 0
  while ((qm = quoteRe.exec(text))) {
    quotes++
    marks.push({ start: qm.index, end: qm.index + qm[0].length, kind: 'quote' })
  }
  // years and proper nouns (examples)
  const yearRe = /\b(1[0-9]{3}|20[0-9]{2})\b/g
  let years = 0
  while ((qm = yearRe.exec(text))) {
    years++
    marks.push({ start: qm.index, end: qm.index + qm[0].length, kind: 'example' })
  }
  const properRe = /(?<![.!?]\s)(?<!^)(?<=\s)([A-ZÀ-Ý][a-zà-ÿ]{2,})/g
  let propers = 0
  while ((qm = properRe.exec(text))) {
    if (['Je', 'Il', 'Elle', 'Nous', 'On', 'Les', 'Le', 'La', 'Ce', 'Cela'].includes(qm[1])) continue
    propers++
  }
  // faults
  let faults = 0
  for (const f of FAULTS) {
    f.re.lastIndex = 0
    while ((qm = f.re.exec(n))) {
      faults++
      marks.push({ start: qm.index, end: qm.index + qm[0].length, kind: 'fault', note: f.note })
    }
  }
  OPINION.lastIndex = 0
  let opinions = 0
  while ((qm = OPINION.exec(n))) {
    opinions++
    if (mode === 'question') marks.push({ start: qm.index, end: qm.index + qm[0].length, kind: 'fault', note: 'Dans la partie 1, on analyse les documents : pas d’avis personnel.' })
  }

  const starts = has('start')
  const adds = has('add')
  const opp = has('oppose')
  const expl = [...has('explain'), ...has('show')]
  const ex = has('example')
  const concl = has('conclude')
  const plan = mode === 'intro' ? findPhrases(n, CONNECTORS.plan, 'connector') : []
  marks.push(...plan)

  const kwOk = !opts.keywords?.length || opts.keywords.some((k) => n.includes(norm(k)))
  const lengthOk = words >= opts.minWords && words <= opts.maxWords

  if (mode === 'question') {
    checks.push({ id: 'answer', label: 'Tu réponds à la question posée', ok: kwOk && words >= 8, weight: 2, tip: `Commence par répondre directement, avec les mots de la question${opts.keywords?.length ? ` (par exemple : « ${opts.keywords[0]} »)` : ''}.` })
    checks.push({ id: 'source', label: 'Tu cites l’auteur ou le document', ok: /\b(selon|d'apres|l'auteur|le document|le texte|montaigne|l'auteure)\b/.test(n), weight: 1, tip: 'Précise d’où vient l’idée : « Selon Montaigne… », « Dans le document 1, l’auteur… ».' })
    checks.push({ id: 'quote', label: 'Tu donnes une preuve (citation entre guillemets)', ok: quotes > 0, weight: 3, tip: 'Ajoute une courte citation entre guillemets « … » : c’est ta preuve.' })
    checks.push({ id: 'explain', label: 'Tu expliques ta preuve', ok: expl.length > 0, weight: 2, tip: 'Après la citation, explique-la : « Cela montre que… », « On comprend que… ».' })
    checks.push({ id: 'neutral', label: 'Pas d’avis personnel', ok: opinions === 0, weight: 1, tip: 'Retire « je pense », « à mon avis » : dans la partie 1, on reste neutre.' })
  }
  if (mode === 'paragraph') {
    checks.push({ id: 'open', label: 'A — Tu ouvres avec un connecteur et une idée claire', ok: starts.length + adds.length + opp.length > 0 && starts.concat(adds, opp).some((m) => m.start < 40), weight: 2, tip: 'Commence par un connecteur : « Tout d’abord, … », « De plus, … », « Cependant, … ».' })
    checks.push({ id: 'explain', label: 'E — Tu expliques ton argument', ok: expl.length > 0, weight: 2, tip: 'Ajoute une explication avec « En effet, … » ou « car … ».' })
    checks.push({ id: 'example', label: 'I — Tu illustres par un exemple précis', ok: ex.length > 0 || years > 0 || quotes > 0, weight: 3, tip: 'Donne un exemple précis : « Par exemple, dans 1984 (1949), George Orwell… ».' })
    checks.push({ id: 'precise', label: 'Ton exemple a un nom propre ou une date', ok: years > 0 || propers > 0, weight: 1, tip: 'Un bon exemple a un nom (auteur, œuvre, lieu) et si possible une date.' })
    checks.push({ id: 'close', label: 'Tu termines par une phrase de bilan', ok: concl.some((m) => m.start > text.length * 0.5), weight: 1, tip: 'Termine par « Ainsi, … » pour relier ton exemple au sujet.' })
  }
  if (mode === 'intro') {
    checks.push({ id: 'hook', label: 'Accroche : un fait, une date ou une citation', ok: years > 0 || quotes > 0 || /\b\d+\b/.test(text.slice(0, 200)), weight: 2, tip: 'Commence par une accroche concrète : un fait daté, une actualité ou une citation.' })
    checks.push({ id: 'topic', label: 'Tu présentes le sujet', ok: kwOk, weight: 1, tip: `Reprends les mots-clés du sujet${opts.keywords?.length ? ` (« ${opts.keywords.slice(0, 2).join(' », « ')} »)` : ''}.` })
    checks.push({ id: 'problem', label: 'Une problématique (une vraie question avec « ? »)', ok: /\?/.test(text), weight: 3, tip: 'Pose ta problématique sous forme de question, terminée par « ? ».' })
    checks.push({ id: 'plan', label: 'Tu annonces ton plan', ok: plan.length > 0 || (/\b(d'abord|tout d'abord)\b/.test(n) && /\b(puis|ensuite|enfin)\b/.test(n)), weight: 2, tip: 'Annonce le plan : « Nous verrons d’abord que…, puis que… ».' })
  }

  checks.push({ id: 'length', label: `Longueur adaptée (${opts.minWords} à ${opts.maxWords} mots)`, ok: lengthOk, weight: 1, tip: words < opts.minWords ? `Développe encore un peu : tu en es à ${words} mots.` : `C’est un peu long (${words} mots) : va à l’essentiel.` })
  checks.push({ id: 'style', label: 'Pas d’expression familière', ok: faults === 0, weight: 1, tip: 'Remplace les expressions soulignées en rouge (passe la souris dessus pour le conseil).' })

  // style tips (not scored)
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim())
  const longS = sentences.find((s) => s.split(/\s+/).length > 35)
  if (longS) tips.push('Une de tes phrases dépasse 35 mots : coupe-la en deux pour être plus clair.')
  const counts = new Map<string, number>()
  for (const w of n.match(/[a-z']{5,}/g) ?? []) if (!STOP.has(w)) counts.set(w, (counts.get(w) ?? 0) + 1)
  const rep = [...counts.entries()].filter(([, c]) => c >= 3).map(([w]) => w)
  if (rep.length) tips.push(`Tu répètes souvent « ${rep[0]} » : utilise un synonyme ou un pronom.`)
  if (/[a-zà-ÿ0-9][?!;:]/i.test(text)) tips.push('Typographie française : mets une espace avant « ? », « ! », « ; » et « : ».')
  if (sentences.some((s) => /^[a-zà-ÿ]/.test(s.trim()))) tips.push('Commence chaque phrase par une majuscule.')
  if (mode !== 'intro' && expl.length + starts.length + adds.length + opp.length + concl.length < 2 && words > 40) tips.push('Ajoute des connecteurs logiques pour guider le lecteur (voir la boîte à outils).')

  const total = checks.reduce((s, c) => s + c.weight, 0)
  const got = checks.filter((c) => c.ok).reduce((s, c) => s + c.weight, 0)
  const score = words === 0 ? 0 : Math.round((got / total) * 100)
  marks.sort((a, b) => a.start - b.start || b.end - a.end)
  return { words, checks, marks, score, tips }
}

/* ───────────── Exercises ───────────── */

export type WriteExercise = {
  id: string
  mode: CoachMode
  color: string
  title: string
  consigne: string
  doc?: { source: string; text: string }
  keywords: string[]
  minWords: number
  maxWords: number
  starter: string
  model: string
}

export const WRITE_EXERCISES: WriteExercise[] = [
  {
    id: 'q-montaigne',
    mode: 'question',
    color: '#4f7fbf',
    title: 'Répondre à une question',
    consigne: 'Question : pourquoi, selon Montaigne, le mensonge est-il si grave ?',
    doc: {
      source: 'Document — Montaigne, Essais, livre I, chapitre 9 « Des menteurs », 1580 (texte modernisé)',
      text: 'Le mensonge est un vice maudit. Nous ne sommes hommes, et ne nous tenons les uns aux autres que par la parole. Si nous en connaissions l’horreur et le poids, nous le poursuivrions à feu plus justement que d’autres crimes.',
    },
    keywords: ['mensonge', 'parole', 'confiance', 'grave'],
    minWords: 30,
    maxWords: 110,
    starter: 'Selon Montaigne, le mensonge est grave car ',
    model:
      'Selon Montaigne, le mensonge est très grave car il détruit ce qui unit les hommes : la parole. Il écrit en effet que « nous ne nous tenons les uns aux autres que par la parole ». Cela montre que, sans sincérité, la confiance disparaît et la vie en société devient impossible. C’est pourquoi il juge le mensonge pire que d’autres crimes.',
  },
  {
    id: 'p-reseaux',
    mode: 'paragraph',
    color: '#3f7a5a',
    title: 'Écrire un paragraphe A-E-I',
    consigne: 'Rédige un paragraphe qui défend cet argument : « Les réseaux sociaux favorisent la diffusion des fausses informations. »',
    keywords: ['reseaux', 'fausses', 'information', 'infox'],
    minWords: 50,
    maxWords: 170,
    starter: 'Tout d’abord, ',
    model:
      'Tout d’abord, les réseaux sociaux favorisent la diffusion des fausses informations. En effet, ces plateformes mettent en avant les contenus qui provoquent le plus de réactions, et une nouvelle choquante attire davantage l’attention qu’un fait vérifié. Par exemple, une étude du MIT publiée en 2018 dans la revue Science a montré que les fausses nouvelles se propagent plus vite et plus loin que les vraies sur Twitter. Ainsi, sur les réseaux sociaux, le faux a souvent une longueur d’avance sur le vrai.',
  },
  {
    id: 'i-voir',
    mode: 'intro',
    color: '#b04a63',
    title: 'Rédiger une introduction',
    consigne: 'Écris l’introduction de l’essai : « Peut-on encore croire ce que l’on voit ? »',
    keywords: ['voir', 'image', 'croire', 'vu'],
    minWords: 45,
    maxWords: 150,
    starter: 'En 2023, ',
    model:
      'En 2023, une image du pape François en doudoune blanche, entièrement fabriquée par une intelligence artificielle, a trompé des millions d’internautes. Cet exemple montre que les images, que l’on considérait comme des preuves, peuvent aujourd’hui être facilement falsifiées. Peut-on encore croire ce que l’on voit, alors que les photos et les vidéos peuvent être truquées ? Nous verrons d’abord que nos yeux nous ont toujours trompés, puis que le numérique multiplie les faux, avant de montrer qu’il est possible d’apprendre à regarder avec un esprit critique.',
  },
]

export type Rewrite = { weak: string; options: string[]; answer: number; why: string }
export const REWRITES: Rewrite[] = [
  { weak: 'Y’a plein de gens qui croient les fake news.', options: ['Il y a plein de gens qui croient les fake news.', 'De nombreux internautes croient aux fausses informations.', 'Les gens, ils croient les fake news.'], answer: 1, why: '« De nombreux internautes » est précis et soutenu ; « fausses informations » remplace l’anglicisme.' },
  { weak: 'C’est pas bien de mentir.', options: ['Ce n’est pas bien de mentir.', 'Le mensonge est condamnable, car il trahit la confiance d’autrui.', 'Mentir c’est mal.'], answer: 1, why: 'On rétablit le « ne », on emploie un vocabulaire précis et on justifie avec « car ».' },
  { weak: 'De nos jours, tout le monde sait que les images peuvent être fausses.', options: ['Depuis l’apparition des deepfakes, une image ne suffit plus à prouver un fait.', 'Aujourd’hui, tout le monde sait que les images sont fausses.', 'De nos jours les images sont souvent fausses.'], answer: 0, why: 'On remplace le cliché « de nos jours » et l’affirmation vague par un fait précis.' },
  { weak: 'Le document parle de la vérité et des trucs comme ça.', options: ['Le document parle de la vérité.', 'Le document s’interroge sur la frontière entre la vérité et l’illusion.', 'Ce document parle de plein de choses sur la vérité.'], answer: 1, why: '« S’interroge sur » est plus précis que « parle de », et on nomme exactement le sujet.' },
  { weak: 'Je pense que l’auteur a raison.', options: ['L’auteur a raison.', 'Je pense vraiment que l’auteur a raison.', 'L’argument de l’auteur est convaincant, car il s’appuie sur un exemple précis.'], answer: 2, why: 'On justifie son jugement au lieu de simplement donner son avis.' },
  { weak: 'Il y a beaucoup de mensonges en politique et c’est grave et ça détruit la confiance et la démocratie.', options: ['Il y a beaucoup de mensonges en politique et c’est grave.', 'Le mensonge politique est dangereux : il détruit la confiance des citoyens, et donc la démocratie.', 'Les mensonges en politique ça détruit la confiance et la démocratie.'], answer: 1, why: 'On évite l’enchaînement de « et », on supprime « ça », et les deux points structurent l’idée.' },
  { weak: 'Dans le film, on voit que le héros vit dans un monde faux.', options: ['Dans The Truman Show (1998), Peter Weir montre un héros qui découvre que sa vie entière est une mise en scène.', 'Dans un film, un héros vit dans un monde faux.', 'Dans le film on voit un monde faux.'], answer: 0, why: 'Un bon exemple donne le titre, la date, le réalisateur et ce que l’œuvre montre précisément.' },
  { weak: 'Pour conclure, voilà.', options: ['Pour conclure, voilà ce que je pense.', 'Pour conclure, la vérité reste nécessaire, mais elle doit parfois être dite avec tact.', 'Voilà, c’est fini.'], answer: 1, why: 'Une conclusion répond clairement à la problématique, sans formule orale.' },
]
