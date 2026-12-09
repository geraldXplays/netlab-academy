import { buildVars, applyIdentity } from './apply'
import type { Palette } from './identities'
import type { IdentityId, Mode } from './identities'

/**
 * The CGE world: an old-masters gallery. Walnut walls, parchment text,
 * gilded accents, oxblood and terracotta — and classical serif type.
 */
const CGE_PALETTE: Palette = {
  bg: '#17110b',
  bg2: '#21180f',
  bg3: '#2c2015',
  surface: 'rgb(44 32 21 / 0.72)',
  text: '#f4e8cf',
  muted: '#d3bf9a',
  dim: '#a08a69',
  a1: '#d9a945',
  a2: '#c0703e',
  a3: '#9a3b34',
  success: '#9bbf6a',
  warning: '#e0a74a',
  danger: '#d0624f',
}
const CGE_FONTS = {
  display: "'Cormorant Garamond Variable', Georgia, serif",
  body: "'EB Garamond Variable', Georgia, serif",
}

/** Apply the right look for the chosen world. IT keeps the learner's own identity. */
export function applyWorld(world: 'it' | 'cge' | null, identity: IdentityId, mode: Mode) {
  const root = document.documentElement
  if (world === 'cge') {
    const vars = buildVars(CGE_PALETTE, 'dark', CGE_FONTS)
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v)
    root.dataset.world = 'cge'
    root.dataset.theme = 'dark'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CGE_PALETTE.bg)
  } else {
    delete root.dataset.world
    applyIdentity(identity, mode)
  }
}
