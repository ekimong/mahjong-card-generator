# Step 4: Update Component Signatures

## Goal
Update `CardPreview` and `MobileCategoryView` to accept `RepositoryCard` instead of `CardData`.

## Changes to `components/CardPreview.tsx`

- Change prop type: `card: CardData` → `card: RepositoryCard`
- Remove `card.year` references — replace with `card.name` where year was displayed in the header
- Remove import of `CardData` type, add import of `RepositoryCard`
- `hideDownload` prop stays unchanged

## Changes to `components/MobileCategoryView.tsx`

- Change props from `{ categories: Category[], year?: number }` to `{ card: RepositoryCard }`
- Replace `{year} MAHJONG CARD` in the mini header with `{card.name}`
- Update internal usage: `card.categories` instead of `categories` prop
- Update call sites in `app/page.tsx` accordingly

## Files
- **MODIFY** `components/CardPreview.tsx`
- **MODIFY** `components/MobileCategoryView.tsx`
