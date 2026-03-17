// Simplified blocklist of commonly known hand patterns to check against.
// This prevents reproducing well-known published hands.
// The full blocklist would be maintained separately and updated annually.
const KNOWN_HANDS: string[] = [
  // Common NMJL-style patterns (generalized)
  '2222 4444 6666 8888',
  '1111 3333 5555 7777',
  'FFFF 2222 4444 6666',
  'NEWS 1111 9999',
  'NNNN EEEE WWWW SS',
  '1111 2222 3333 4444',
  '1234 5678 9',
  'FFFF NNNN EEEE WW',
  '1111 9999 1111 9999',
  '2222 6666 2222 6666',
]

// Normalize a notation string for comparison
function normalize(notation: string): string {
  return notation
    .replace(/\[([ABC])\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
}

export function checkSimilarity(notation: string): boolean {
  const normalized = normalize(notation)
  return KNOWN_HANDS.some((known) => {
    const normalizedKnown = normalize(known)
    return normalized === normalizedKnown
  })
}
