import { useState } from 'react'
import { motion } from 'motion/react'
import { useReducedMotionPref } from '@/hooks/useReducedMotion'

export type Banner = { file: string; fallback?: string; pos: string; title: string; quote: string; who: string }

const CREDITS: Record<string, string> = {
  'fragonard.webp': 'Fragonard, Jeune fille lisant, vers 1769',
  'spitzweg.webp': 'Carl Spitzweg, Le Rat de bibliothèque, vers 1850',
  'raphael.webp': 'Raphaël, L’École d’Athènes, 1509-1511',
  'socrates.webp': 'Jacques-Louis David, La Mort de Socrate, 1787',
  'caravaggio.webp': 'Le Caravage, Les Tricheurs, vers 1594',
  'friedrich.webp': 'C. D. Friedrich, Le Voyageur contemplant une mer de nuages, vers 1818',
  'holbein.webp': 'Hans Holbein le Jeune, Les Ambassadeurs, 1533',
  'latour.webp': 'Georges de La Tour, Le Tricheur à l’as de carreau, vers 1636-1638',
}

/** A wide painted band that opens each section, slowly panning like a museum film. */
export function TabBanner({ b }: { b: Banner }) {
  const reduced = useReducedMotionPref()
  const [file, setFile] = useState(b.file)
  const base = `${import.meta.env.BASE_URL}cge/`
  return (
    <figure className="relative mb-8 h-56 overflow-hidden rounded-3xl sm:h-64" style={{ boxShadow: 'inset 0 0 0 1px rgb(217 169 69 / 0.35), 0 24px 50px -28px #000' }}>
      <motion.img
        key={file}
        src={base + file}
        onError={() => b.fallback && file !== b.fallback && setFile(b.fallback)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: b.pos }}
        initial={{ scale: 1.15, x: '-2%' }}
        animate={reduced ? { scale: 1.1 } : { scale: [1.15, 1.22, 1.15], x: ['-2%', '2%', '-2%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
        draggable={false}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(16_10_5/0.9),rgb(16_10_5/0.55)_55%,rgb(16_10_5/0.15))]" />
      <div className="cge-backdrop-grain absolute inset-0 opacity-40" />
      <div className="absolute inset-x-6 top-3 h-px bg-gradient-to-r from-transparent via-[#d9a945]/70 to-transparent" />
      <div className="absolute inset-x-6 bottom-3 h-px bg-gradient-to-r from-transparent via-[#d9a945]/70 to-transparent" />
      <figcaption className="relative flex h-full max-w-2xl flex-col justify-center px-6 sm:px-10">
        <p className="hud-label">{b.title}</p>
        <blockquote className="mt-2 font-display text-2xl leading-snug text-[#f6ead2] italic sm:text-3xl">« {b.quote} »</blockquote>
        <p className="mt-2 text-[#e8d5ae]/80">— {b.who}</p>
      </figcaption>
      <p className="absolute right-4 bottom-4 text-[0.65rem] text-[#f4e8cf]/50">{CREDITS[file]} · domaine public</p>
    </figure>
  )
}
