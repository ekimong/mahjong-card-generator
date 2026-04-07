# Step 3: Create `MobileCategoryView` (Static, First Category Only)

**Goal:** Build the shell of the mobile view component — full-width layout with header, suit key, and one hardcoded category section. No interactivity yet.

## Component Skeleton

**File:** `components/MobileCategoryView.tsx`

```tsx
'use client'

import type { Category } from '@/lib/types'
import { CategorySection } from './CardShared'

interface MobileCategoryViewProps {
  categories: Category[]
  year?: number
}

export default function MobileCategoryView({ categories, year = 2026 }: MobileCategoryViewProps) {
  if (categories.length === 0) return null

  return (
    <div style={{ background: '#fffdf7', border: '1px solid #ccd', borderRadius: '8px', overflow: 'hidden', maxWidth: '100%' }}>
      {/* Mini header */}
      <div style={{ background: '#1a3a6b', color: 'white', padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '13px', fontWeight: 'bold', letterSpacing: '0.04em' }}>
          {year} MAHJONG CARD
        </span>
        <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '10px', letterSpacing: '0.04em' }}>
          C = CONCEALED | X = OPEN
        </span>
      </div>

      {/* Suit color key */}
      <div style={{ display: 'flex', gap: '12px', padding: '8px 16px', borderBottom: '1px solid #e0ddd0', flexWrap: 'wrap' }}>
        {[
          { label: 'BLACK', color: '#333333' },
          { label: 'RED', color: '#c41e3a' },
          { label: 'GREEN', color: '#1a7a1a' },
          { label: 'BLUE', color: '#1a3fbf' },
        ].map(({ label, color }) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', fontFamily: 'Arial, sans-serif' }}>
            <span style={{ width: '10px', height: '10px', background: color, borderRadius: '2px', display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>

      {/* Category content — hardcoded first category for now */}
      <div style={{ padding: '12px 16px' }}>
        <CategorySection category={categories[0]} isFirst />
      </div>
    </div>
  )
}
```

## Temporary Wiring in `page.tsx`

Temporarily replace the "Mobile view coming soon" placeholder with:

```tsx
const MobileCategoryView = dynamic(() => import('@/components/MobileCategoryView'), { ssr: false })

// In mobile branch:
<MobileCategoryView categories={card.categories} year={card.year} />
```

Revert to placeholder after verifying (permanent wiring happens in Step 5).

## Verification

1. Toggle to "Mobile" view → component renders without horizontal overflow
2. Mini header and suit key display correctly
3. First category's hands render with correct notation colors and points
4. Toggle back to "Desktop" → normal card reappears
5. No TypeScript errors

## Files

- **CREATE** `components/MobileCategoryView.tsx`
- **MODIFY** `app/page.tsx` (temporary wire-up, reverted after verification)
