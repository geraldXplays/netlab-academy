import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PAINTINGS, paintingUrl } from '@/content/subjects/paintings'
import { useReducedMotionPref } from '@/hooks/useReducedMotion'
import { LivingPainting } from './LivingPainting'
import { cn } from '@/lib/cn'

const SLIDE_MS = 12000

/**
 * Animated museum hero: public-domain paintings with a slow Ken Burns zoom,
 * cross-fades, mouse parallax, floating gold dust and candle light.
 */
export function GalleryHero({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const p = PAINTINGS[i]
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 18 })
  const sy = useSpring(my, { stiffness: 40, damping: 18 })
  const bgX = useTransform(sx, (v) => v * -18)
  const bgY = useTransform(sy, (v) => v * -12)
  const fgX = useTransform(sx, (v) => v * 10)
  const fgY = useTransform(sy, (v) => v * 6)

  // preload the next painting
  useEffect(() => {
    const img = new Image()
    img.src = paintingUrl(PAINTINGS[(i + 1) % PAINTINGS.length])
  }, [i])
  useEffect(() => {
    if (reduced || paused) return
    const id = window.setTimeout(() => setI((v) => (v + 1) % PAINTINGS.length), SLIDE_MS)
    return () => window.clearTimeout(id)
  }, [i, reduced, paused])

  const go = (d: number) => setI((v) => (v + d + PAINTINGS.length) % PAINTINGS.length)

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
    >
      {/* paintings */}
      <motion.div className="absolute -inset-8" style={reduced ? undefined : { x: bgX, y: bgY }}>
        <AnimatePresence initial={false}>
          <motion.div key={p.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2.2, ease: 'easeInOut' }}>
            <motion.div
              role="img"
              aria-label={`${p.title}, ${p.artist}, ${p.year}`}
              className="absolute inset-0"
              initial={{ scale: 1.04 }}
              animate={reduced ? { scale: 1.04 } : { scale: 1.12, x: i % 2 ? -20 : 20 }}
              transition={{ duration: SLIDE_MS / 1000 + 2.5, ease: 'linear' }}
            >
              <LivingPainting p={p} still={reduced} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* varnish, candle light, vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(16_10_5/0.92)_0%,rgb(16_10_5/0.72)_38%,rgb(16_10_5/0.15)_70%,rgb(16_10_5/0.35)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(16_10_5/0.55),transparent_25%,transparent_70%,var(--bg)_100%)]" />
      {!reduced && <motion.div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(45% 55% at 22% 45%, rgb(255 190 110 / 0.16), transparent 70%)' }} animate={{ opacity: [0.7, 1, 0.8, 0.95, 0.75] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />}
      <div className="cge-backdrop-grain pointer-events-none absolute inset-0 opacity-40" />
      {!reduced && <GoldDust />}

      {/* content */}
      <motion.div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pt-28 pb-8 sm:px-8 sm:pb-44" style={reduced ? undefined : { x: fgX, y: fgY }}>
        {children}
      </motion.div>

      {/* cartel + controls */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 pb-10 sm:absolute sm:inset-x-0 sm:bottom-6 sm:px-8 sm:pb-0">
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.6 }} className="cge-paper max-w-md p-4">
            <p className="cge-paper-label text-lg leading-tight">{p.title}</p>
            <p className="text-sm opacity-75">
              {p.artist}, {p.year} · {p.place}
            </p>
            <p className="mt-2 text-[0.95rem] leading-snug">
              <b>Lien avec le thème : </b>
              {p.theme}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center gap-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <button onClick={() => go(-1)} aria-label="Tableau précédent" className="grid size-10 place-items-center rounded-full border border-[#f4e8cf]/30 bg-black/40 text-[#f4e8cf] backdrop-blur hover:bg-black/60">
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-1.5 rounded-full bg-black/40 px-3 py-2.5 backdrop-blur">
            {PAINTINGS.map((x, k) => (
              <button key={x.id} onClick={() => setI(k)} aria-label={x.title} className={cn('h-2 rounded-full transition-all', k === i ? 'w-6 bg-cyan' : 'w-2 bg-[#f4e8cf]/40 hover:bg-[#f4e8cf]/70')} />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Tableau suivant" className="grid size-10 place-items-center rounded-full border border-[#f4e8cf]/30 bg-black/40 text-[#f4e8cf] backdrop-blur hover:bg-black/60">
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
      <p className="absolute right-4 bottom-1 z-10 text-[0.65rem] text-[#f4e8cf]/50 sm:right-8">Œuvres du domaine public · Wikimedia Commons</p>
    </section>
  )
}

/** Floating gold dust, like specks in a sunbeam in an old gallery. */
function GoldDust() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const N = Math.round(Math.min(110, (w * h) / 14000))
    const ps = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 2.2,
      vy: 0.12 + Math.random() * 0.45,
      ph: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.6,
    }))
    let raf = 0
    let t = 0
    const tick = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y -= p.vy
        p.x += Math.sin(t * 0.8 + p.ph) * 0.25
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        const tw = 0.6 + 0.4 * Math.sin(t * 2 + p.ph)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        g.addColorStop(0, `rgba(255, 222, 150, ${p.a * tw})`)
        g.addColorStop(1, 'rgba(255, 200, 120, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen" />
}
