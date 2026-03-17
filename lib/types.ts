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

export interface CardData {
  year: number
  categories: Category[]
  generatedAt: string
  cardId: string
}

export type GenerationStatus =
  | 'idle'
  | 'generating'
  | 'complete'
  | 'error'
