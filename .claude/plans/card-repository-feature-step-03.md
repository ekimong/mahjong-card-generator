# Step 3: Build Card Picker Home Screen

## Goal
Replace the current idle/generating/error hero with a card picker grid. Users browse repository cards and click one to view it.

## Changes to `app/page.tsx`

### Remove
- `status`, `error`, `partialCategories`, `totalCategories`, `allCategoryNames`, `doneNames` state
- `generateCard` callback
- `ProgressBar` component
- All `status === 'generating'` and `status === 'idle'` / `status === 'error'` JSX blocks
- `TileShowcase` and tile-related components/constants (or move to separate file if reusable later)
- Import of `GenerationStatus` type

### Add
- Import `CARD_REPOSITORY` from `lib/cardRepository`
- `card` state changes type from `CardData | null` to `RepositoryCard | null`
- `CardPickerScreen` component (inline or extracted) — renders a grid of `CardTile` items

### `CardTile` component
Each tile shows:
- Dark blue header with card name
- Description text
- "Created by [createdBy] · [createdOn]" footer
- Hand count and category count (derived from `card.categories`)
- Hover state (subtle border/shadow lift)
- `onClick` → sets `card` state, transitions to viewer

### Screen flow
```
card === null  →  Card Picker grid (home)
card !== null  →  Card Viewer (existing complete-state UI with Back button)
```

### Card Viewer header changes
- Replace `{card.year} Mahjong CardCraft` heading with `{card.name}`
- Replace Regenerate button with `← Back` button that sets `card = null`
- Keep Mobile | Desktop toggle and `viewMode` state

## Files
- **MODIFY** `app/page.tsx`
