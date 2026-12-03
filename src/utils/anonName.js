// Generates a stable, anonymous display name from a user's id.
// The same user always gets the same name, and their email is never shown.

const adjectives = [
  'Silent', 'Crimson', 'Midnight', 'Velvet', 'Golden', 'Neon', 'Cosmic', 'Lucky',
  'Sneaky', 'Mellow', 'Daring', 'Cozy', 'Electric', 'Mystic', 'Rowdy', 'Dapper'
]

const nouns = [
  'Popcorn', 'Reel', 'Projector', 'Marquee', 'Cameo', 'Trailer', 'Premiere', 'Sequel',
  'Encore', 'Matinee', 'Director', 'Critic', 'Scene', 'Spotlight', 'Blockbuster', 'Screenplay'
]

export function anonName(userId) {
  const id = String(userId?._id || userId || '')
  if (!id) return 'Guest'

  // FNV-1a hash of the id
  let h = 2166136261
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  h >>>= 0

  const adjective = adjectives[h % adjectives.length]
  const noun = nouns[(h >>> 4) % nouns.length]
  const tag = String((h >>> 8) % 100).padStart(2, '0')
  return `${adjective} ${noun} #${tag}`
}
