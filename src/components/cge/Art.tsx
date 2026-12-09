import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Procedural "old master" painting: a misty pastoral landscape with a hill-top
 * castle, dark trees and a lake, in warm varnished tones. Pure SVG filters
 * (turbulence for clouds, foliage, brush wobble and canvas grain) — no images.
 */
export function OilPainting({ variant = 'castle', className, seed = 3 }: { variant?: 'castle' | 'dusk' | 'storm' | 'fresco'; className?: string; seed?: number }) {
  const u = useId().replace(/:/g, '')
  const sky =
    variant === 'storm'
      ? ['#2b2a2a', '#5b5247', '#a38d6a', '#d6b98a']
      : variant === 'fresco'
        ? ['#2f5f9a', '#5f8fc6', '#e8bfae', '#f7e1c0']
        : variant === 'dusk'
        ? ['#3a2418', '#8a4a2a', '#d98d4a', '#f2cf8e']
        : ['#4b4a44', '#8d8a72', '#d7c79c', '#f3e3b8']
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className={cn('block h-full w-full', className)} role="img" aria-label="Paysage peint à l’huile">
      <defs>
        <linearGradient id={`sky${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="0.35" stopColor={sky[1]} />
          <stop offset="0.62" stopColor={sky[2]} />
          <stop offset="0.8" stopColor={sky[3]} />
        </linearGradient>
        <radialGradient id={`sun${u}`} cx="0.68" cy="0.58" r="0.45">
          <stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hill${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d7a5e" />
          <stop offset="1" stopColor="#4c4a36" />
        </linearGradient>
        <linearGradient id={`water${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8c79a" />
          <stop offset="1" stopColor="#6d6650" />
        </linearGradient>
        <radialGradient id={`vig${u}`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0f05" stopOpacity="0.75" />
        </radialGradient>
        <filter id={`cloud${u}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.022" numOctaves="5" seed={seed} />
          <feColorMatrix values="0 0 0 0 0.98  0 0 0 0 0.93  0 0 0 0 0.8  0 0 0 1.6 -0.75" />
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
        <filter id={`foliage${u}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed={seed + 4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
        </filter>
        <filter id={`brush${u}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed + 1} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
        </filter>
        <filter id={`haze${u}`}>
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={`grain${u}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed + 7} />
          <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.1  0 0 0 0.55 0" />
        </filter>
      </defs>

      <g filter={`url(#brush${u})`}>
        <rect width="400" height="260" fill={`url(#sky${u})`} />
        <rect width="400" height="200" fill={`url(#sun${u})`} />
        <rect width="400" height="170" filter={`url(#cloud${u})`} opacity={variant === 'storm' ? 0.75 : 0.9} />

        {/* far mountains */}
        <path d="M0 150 L40 128 L85 140 L130 112 L175 135 L230 118 L290 138 L340 120 L400 134 V180 H0 Z" fill="#a49c7c" opacity="0.6" filter={`url(#haze${u})`} />
        {/* castle hill */}
        <path d="M120 170 Q190 120 260 150 T400 160 V200 H0 V180 Z" fill={`url(#hill${u})`} opacity="0.85" filter={`url(#haze${u})`} />
        {variant !== 'storm' && (
          <g fill="#5a5340" opacity="0.85" filter={`url(#haze${u})`}>
            <rect x="196" y="118" width="7" height="22" />
            <rect x="203" y="126" width="22" height="14" />
            <rect x="222" y="112" width="6" height="28" />
            <path d="M195 118 l4.5 -8 l4.5 8 Z M221 112 l4 -9 l4 9 Z" />
          </g>
        )}
        {/* lake */}
        <path d="M0 196 Q120 186 230 192 T400 190 V222 H0 Z" fill={`url(#water${u})`} opacity="0.85" />
        <path d="M60 200 h80 M170 205 h60 M260 199 h70" stroke="#f6e7bd" strokeOpacity="0.5" strokeWidth="1.2" />
        {/* foreground bank */}
        <path d="M0 215 Q80 205 160 220 T320 222 Q370 218 400 226 V260 H0 Z" fill="#2f2a1c" />
        {/* trees */}
        <g filter={`url(#foliage${u})`}>
          <g fill="#2e3020">
            <circle cx="40" cy="120" r="34" />
            <circle cx="70" cy="95" r="30" />
            <circle cx="20" cy="85" r="28" />
            <circle cx="88" cy="140" r="26" />
            <circle cx="350" cy="150" r="24" />
            <circle cx="375" cy="130" r="26" />
          </g>
          <g fill="#4a4a2c" opacity="0.8">
            <circle cx="62" cy="90" r="14" />
            <circle cx="36" cy="110" r="12" />
            <circle cx="368" cy="125" r="10" />
          </g>
        </g>
        <path d="M52 150 Q56 190 50 222 M58 150 Q62 190 64 222" stroke="#241d12" strokeWidth="5" fill="none" />
        <path d="M360 168 L362 224" stroke="#241d12" strokeWidth="4" />
        {/* tiny figures, like in pastoral paintings */}
        <g fill="#3b2a1a">
          <circle cx="150" cy="222" r="2" />
          <rect x="148.5" y="224" width="3" height="7" rx="1" fill="#7a2c24" />
          <circle cx="160" cy="223" r="1.8" />
          <rect x="158.7" y="225" width="2.6" height="6" rx="1" fill="#2e3b52" />
        </g>
      </g>

      {/* varnish, canvas grain and vignette */}
      <rect width="400" height="260" fill="#c28a3a" opacity="0.12" style={{ mixBlendMode: 'multiply' }} />
      <rect width="400" height="260" filter={`url(#grain${u})`} />
      <rect width="400" height="260" fill={`url(#vig${u})`} />
    </svg>
  )
}

/** Carved gilded frame with an optional museum label underneath. */
export function GildedFrame({ children, label, className }: { children: ReactNode; label?: string; className?: string }) {
  return (
    <figure className={cn('cge-frame', className)}>
      <div className="cge-frame-inner">{children}</div>
      {label && <figcaption className="cge-cartel">{label}</figcaption>}
    </figure>
  )
}

/** Full-page painted-canvas backdrop for the CGE world. */
export function CgeBackdrop() {
  return (
    <div aria-hidden className="cge-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="cge-backdrop-dico"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}cge/dictionnaire.svg)` }}
      />
      <div className="cge-backdrop-light" />
      <div className="cge-backdrop-grain" />
      <div className="cge-backdrop-vignette" />
    </div>
  )
}
