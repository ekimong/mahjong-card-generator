# Step 1: Update Types

## Goal
Replace `CardData` and `GenerationStatus` with `RepositoryCard` to model the new static repository concept.

## Changes to `lib/types.ts`

Remove:
- `CardData` interface
- `GenerationStatus` type

Add:
```ts
export interface RepositoryCard {
  id: string
  name: string
  description: string
  createdOn: string    // ISO date string e.g. "2025-01-01"
  createdBy: string    // default "Mahjong CardCrafter"
  categories: Category[]
}
```

Keep unchanged:
- `HandEntry`
- `Hand`
- `Category`

## Files
- **MODIFY** `lib/types.ts`
