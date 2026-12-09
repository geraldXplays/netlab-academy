/** Public-domain paintings (via Wikimedia Commons) used as CGE wallpapers, each tied to the theme. */
export type Painting = { id: string; file: string; title: string; artist: string; year: string; place: string; theme: string; focus: string }

export const PAINTINGS: Painting[] = [
  { id: 'latour', file: 'latour.webp', title: 'Le Tricheur à l’as de carreau', artist: 'Georges de La Tour', year: 'vers 1636-1638', place: 'Musée du Louvre, Paris', theme: 'Un joueur cache un as dans son dos : le mensonge se lit dans les regards échangés.', focus: '50% 40%' },
  { id: 'ciseri', file: 'ciseri.webp', title: 'Ecce Homo', artist: 'Antonio Ciseri', year: '1871', place: 'Galerie d’art moderne, Florence', theme: 'Pilate présente le prisonnier à la foule : la vérité face à l’opinion. Dans l’Évangile, il demande « Qu’est-ce que la vérité ? ».', focus: '45% 45%' },
  { id: 'holbein', file: 'holbein.webp', title: 'Les Ambassadeurs', artist: 'Hans Holbein le Jeune', year: '1533', place: 'National Gallery, Londres', theme: 'La forme étrange au sol est un crâne déformé, visible seulement de biais : une illusion d’optique (anamorphose).', focus: '50% 88%' },
  { id: 'caravaggio', file: 'caravaggio.webp', title: 'Les Tricheurs', artist: 'Le Caravage', year: 'vers 1594', place: 'Kimbell Art Museum, Fort Worth', theme: 'Un jeune homme naïf se fait duper : un complice lit ses cartes par-dessus son épaule.', focus: '50% 40%' },
  { id: 'raphael', file: 'raphael.webp', title: 'L’École d’Athènes', artist: 'Raphaël', year: '1509-1511', place: 'Palais du Vatican, Rome', theme: 'Platon et Aristote au centre : la philosophie est née de la recherche de la vérité.', focus: '50% 45%' },
  { id: 'socrates', file: 'socrates.webp', title: 'La Mort de Socrate', artist: 'Jacques-Louis David', year: '1787', place: 'Metropolitan Museum of Art, New York', theme: 'Socrate préfère mourir plutôt que de renoncer à dire ce qu’il croit vrai.', focus: '55% 45%' },
  { id: 'friedrich', file: 'friedrich.webp', title: 'Le Voyageur contemplant une mer de nuages', artist: 'Caspar David Friedrich', year: 'vers 1818', place: 'Kunsthalle de Hambourg', theme: 'Le brouillard cache le paysage : ce que l’on voit n’est jamais qu’une partie du réel.', focus: '50% 35%' },
]

export const paintingUrl = (p: Painting) => `${import.meta.env.BASE_URL}cge/${p.file}`
