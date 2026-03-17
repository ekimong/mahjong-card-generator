import type { HandEntry } from './types'

// Parse notation tokens (after removing [A][B][C] markers)
function countTilesInToken(token: string): number {
  if (!token || token.trim() === '') return 0
  token = token.trim()
  // NEWS = 4 tiles
  if (token === 'NEWS') return 4
  // RD, GD, WD = 1 tile each
  if (token === 'RD' || token === 'GD' || token === 'WD') return 1
  // Otherwise count each character (F, N, E, W, S, 0-9)
  return token.length
}

export function countTiles(notation: string): number {
  // Remove suit markers [A], [B], [C]
  const cleaned = notation.replace(/\[([ABC])\]/g, '')
  // Split by spaces
  const tokens = cleaned.trim().split(/\s+/).filter(Boolean)
  return tokens.reduce((sum, token) => sum + countTilesInToken(token), 0)
}

export function validateHand(entry: HandEntry): { valid: boolean; issues: string[] } {
  const issues: string[] = []

  const tileCount = countTiles(entry.notation)
  if (tileCount !== 14) {
    issues.push(`Tile count is ${tileCount}, expected 14`)
  }

  if (entry.points < 25) {
    issues.push(`Point value ${entry.points} is below minimum (25)`)
  }

  if (entry.concealed !== 'C' && entry.concealed !== 'X') {
    issues.push(`Invalid concealed designation: ${entry.concealed}`)
  }

  return { valid: issues.length === 0, issues }
}
