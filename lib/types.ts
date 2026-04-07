export interface HandEntry {
  subLabel: string // "" for simple hands, "A" or "B" for variants
  notation: string // notation string with [A][B][C] suit group markers
  points: number
  concealed: 'C' | 'X'
  suitCount: 1 | 2 | 3
  note?: string // e.g. "Any 1 suit", "Any 2 suits"
}

export interface Hand {
  handNumber: string // "1", "2", etc.
  entries: HandEntry[] // usually 1 entry, sometimes 2 for A/B variants
}

export interface Category {
  name: string
  hands: Hand[]
}

export interface RepositoryCard {
  id: string
  name: string
  description: string
  createdOn: string    // ISO date string e.g. "2025-01-01"
  createdBy: string    // default "Mahjong CardCrafter"
  categories: Category[]
}
