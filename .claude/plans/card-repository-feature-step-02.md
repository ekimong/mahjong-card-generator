# Step 2: Create Card Repository

## Goal
Create the static repository data file with the first card, migrated from `lib/sampleData.ts`.

## Create `lib/cardRepository.ts`

```ts
import type { RepositoryCard } from './types'

export const CARD_REPOSITORY: RepositoryCard[] = [
  {
    id: 'nmjl-2025',
    name: '2025 NMJL Card',
    description: 'National Mah Jongg League official card for 2025.',
    createdOn: '2025-01-01',
    createdBy: 'Mahjong CardCrafter',
    categories: [ /* all 9 categories from SAMPLE_CATEGORIES in lib/sampleData.ts */ ]
  }
]
```

## Also
- Delete `lib/sampleData.ts` (data is now in `cardRepository.ts`)

## Files
- **CREATE** `lib/cardRepository.ts`
- **DELETE** `lib/sampleData.ts`
