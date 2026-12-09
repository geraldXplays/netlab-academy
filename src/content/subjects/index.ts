import type { L } from '../types'

export type SubjectId = 'cge' | 'cejm' | 'maths' | 'anglais' | 'bloc1' | 'bloc2' | 'bloc3'

export type SubjectInfo = {
  id: SubjectId
  short: string
  title: L
  blurb: L
  color: string
  /** Where the subject lives on the site (some reuse existing sections). */
  to?: string
  status: 'ready' | 'soon'
}

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'cge',
    short: 'CGE',
    title: { en: 'General culture & expression', fr: 'Culture générale et expression' },
    blurb: { en: '2027 theme “Le vrai du faux”: the 6 axes, vocabulary, exam method, true-or-false quiz and essay plans.', fr: 'Thème 2027 « Le vrai du faux » : les 6 axes, le vocabulaire, la méthode de l’épreuve, un quiz vrai ou faux et des plans d’essai.' },
    color: '#f472b6',
    to: '/subjects/cge',
    status: 'ready',
  },
  {
    id: 'bloc2',
    short: 'SISR',
    title: { en: 'Block 2 — Systems & networks', fr: 'Bloc 2 — Systèmes et réseaux (SISR)' },
    blurb: { en: 'Lessons, labs, incident simulator and topology explorer.', fr: 'Leçons, labs, simulateur d’incidents et explorateur de topologie.' },
    color: '#22d3ee',
    to: '/academy',
    status: 'ready',
  },
  {
    id: 'cejm',
    short: 'CEJM',
    title: { en: 'Economics, law & management', fr: 'Culture économique, juridique et managériale' },
    blurb: { en: 'Coming next — send your course files to build it.', fr: 'Bientôt — envoie tes cours pour la construire.' },
    color: '#a78bfa',
    status: 'soon',
  },
  {
    id: 'maths',
    short: 'Maths',
    title: { en: 'Maths for computing', fr: 'Mathématiques pour l’informatique' },
    blurb: { en: 'Coming next — binary, logic, sets, probability.', fr: 'Bientôt — binaire, logique, ensembles, probabilités.' },
    color: '#34d399',
    status: 'soon',
  },
  {
    id: 'anglais',
    short: 'EN',
    title: { en: 'English', fr: 'Anglais' },
    blurb: { en: 'Coming next — IT vocabulary, oral and comprehension.', fr: 'Bientôt — vocabulaire IT, oral et compréhension.' },
    color: '#fbbf24',
    status: 'soon',
  },
  {
    id: 'bloc1',
    short: 'Bloc 1',
    title: { en: 'Block 1 — IT support & services', fr: 'Bloc 1 — Support et services informatiques' },
    blurb: { en: 'Coming next — tickets, inventory, user support.', fr: 'Bientôt — tickets, inventaire, support utilisateurs.' },
    color: '#60a5fa',
    status: 'soon',
  },
  {
    id: 'bloc3',
    short: 'Cyber',
    title: { en: 'Block 3 — Cybersecurity', fr: 'Bloc 3 — Cybersécurité' },
    blurb: { en: 'Coming next — threats, GDPR, securing services.', fr: 'Bientôt — menaces, RGPD, sécurisation des services.' },
    color: '#f87171',
    status: 'soon',
  },
]
