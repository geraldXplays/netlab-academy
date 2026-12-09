import { useEffect, useRef, useState } from 'react'
import { motion, type TargetAndTransition } from 'motion/react'
import type { Painting, Zone } from '@/content/subjects/paintings'
import { paintingUrl } from '@/content/subjects/paintings'

/**
 * "Living painting": the real artwork, covering its container like
 * object-fit: cover, with soft-edged copies of each character's area
 * that breathe, sway or drift on top of it. When the painting has an
 * AI-animated video, the video plays instead.
 */
export function LivingPainting({ p, still }: { p: Painting; still?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number; x: number; y: number } | null>(null)
  const [videoOk, setVideoOk] = useState(true)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const [fx, fy] = p.focus.split(' ').map((v) => parseFloat(v) / 100)
    const fit = () => {
      const W = el.clientWidth
      const H = el.clientHeight
      // cover: scale the painting so it fills the box, then position by its focus point
      const w = Math.max(W, H * p.ratio)
      const h = w / p.ratio
      setSize({ w, h, x: (W - w) * fx, y: (H - h) * fy })
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [p])

  const src = paintingUrl(p)
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      {size && (
        <div className="absolute" style={{ left: size.x, top: size.y, width: size.w, height: size.h }}>
          {p.video && videoOk && !still ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={`${import.meta.env.BASE_URL}cge/${p.video}`}
              poster={src}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoOk(false)}
            />
          ) : (
            <>
              <img src={src} alt="" className="absolute inset-0 h-full w-full select-none" draggable={false} />
              {!still && p.zones.map((z, k) => <LivingZone key={k} z={z} src={src} />)}
            </>
          )}
        </div>
      )}
    </div>
  )
}

const MOVES: Record<Zone['move'], TargetAndTransition> = {
  // chest rising and falling
  breathe: { scaleY: [1, 1.018, 1], scaleX: [1, 1.006, 1], y: ['0%', '-0.35%', '0%'] },
  // a slow lean from side to side
  sway: { rotate: [0, 0.7, 0, -0.5, 0], x: ['0%', '0.3%', '0%', '-0.25%', '0%'] },
  // a glance: small turn of the head and shoulders
  turn: { rotate: [0, -0.9, -0.9, 0.4, 0], x: ['0%', '-0.35%', '-0.35%', '0.15%', '0%'], scale: [1, 1.008, 1.008, 1, 1] },
  // clouds, fog, a murmuring crowd
  drift: { x: ['0%', '1.2%', '0%', '-1%', '0%'], scaleY: [1, 1.01, 1] },
}
const DURATION: Record<Zone['move'], number> = { breathe: 4.2, sway: 7, turn: 8, drift: 14 }

function LivingZone({ z, src }: { z: Zone; src: string }) {
  // soft-edged mask so the moving copy melts into the still painting
  const mask = `radial-gradient(ellipse ${z.rx}% ${z.ry}% at ${z.x}% ${z.y}%, #000 62%, transparent 100%)`
  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden
      draggable={false}
      className="absolute inset-0 h-full w-full select-none"
      style={{ WebkitMaskImage: mask, maskImage: mask, transformOrigin: `${z.x}% ${Math.min(100, z.y + z.ry)}%`, willChange: 'transform' }}
      animate={MOVES[z.move]}
      transition={{ duration: DURATION[z.move], delay: z.delay ?? 0, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}
