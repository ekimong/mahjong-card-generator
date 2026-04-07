# Step 1: Extract Shared Rendering Primitives → `CardShared.tsx`

**Goal:** Pure refactor — move shared rendering code out of CardPreview so MobileCategoryView can reuse it without duplication. No behavior change.

## What to Move

From `components/CardPreview.tsx` lines 1–160, extract into new `components/CardShared.tsx`:

| Symbol | Lines in CardPreview.tsx |
|--------|--------------------------|
| `SUIT_COLORS` | ~7 |
| `cleanNote()` | ~10–22 |
| `NotationToken` interface | ~25–28 |
| `parseNotation()` | ~30–46 |
| `HandRowProps` interface | ~48–52 |
| `HandRow` component | ~54–129 |
| `CategorySection` component | ~131–159 |

`CardShared.tsx` needs no `'use client'` directive — its consumers already have it.

## What Stays in CardPreview.tsx

- `distributeCategories()` (lines 162–185) — specific to the 3-panel layout, not shared
- All import statements for `useRef`, `useCallback`, `useState`, `html2canvas`, `jsPDF`
- The `CardPreviewProps` interface and `CardPreview` default export

## Changes to CardPreview.tsx

Replace the moved code blocks with a single import:
```ts
import { SUIT_COLORS, cleanNote, parseNotation, HandRow, CategorySection } from './CardShared'
import type { NotationToken, HandRowProps } from './CardShared'
```

## Verification

1. `npm run dev` — generate a card → desktop 3-column card renders identically
2. `npm run build` — no TypeScript errors, no unused-import warnings
3. No visual difference whatsoever

## Files

- **CREATE** `components/CardShared.tsx`
- **MODIFY** `components/CardPreview.tsx`
