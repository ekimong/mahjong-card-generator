# Step 4: Add Filter Buttons + `selectedIndex` State

**Goal:** Make `MobileCategoryView` fully interactive — a horizontal-scrolling filter bar lets the user switch between all 8 categories.

## State + Refs to Add

```tsx
const [selectedIndex, setSelectedIndex] = useState(0)
const contentRef = useRef<HTMLDivElement>(null)

// Reset scroll when category changes
useEffect(() => {
  if (contentRef.current) contentRef.current.scrollTop = 0
}, [selectedIndex])
```

## Filter Bar UI

Insert between the suit key and category content sections:

```tsx
<div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
  <div style={{ display: 'flex', gap: '6px', padding: '10px 16px', whiteSpace: 'nowrap' }}>
    {categories.map((cat, i) => {
      const entryCount = cat.hands.reduce((s, h) => s + h.entries.length, 0)
      const isActive = i === selectedIndex
      return (
        <button
          key={cat.name}
          onClick={() => setSelectedIndex(i)}
          style={{
            padding: '5px 10px',
            borderRadius: '4px',
            fontSize: '11px',
            fontFamily: 'Arial, sans-serif',
            fontWeight: isActive ? '700' : '400',
            background: isActive ? '#1a3a6b' : 'white',
            color: isActive ? 'white' : '#1a3a6b',
            border: '1px solid #1a3a6b',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {cat.name} · {entryCount}
        </button>
      )
    })}
  </div>
</div>
```

## Category Render

Replace hardcoded `categories[0]` with:

```tsx
const displayCategory = categories[Math.min(selectedIndex, categories.length - 1)]
```

Wrap the content div with `ref={contentRef}` and add `overflowY: 'auto'`, `maxHeight: '70vh'`.

## Verification

1. Mobile view shows all 8 category names in the filter bar (scrolls horizontally on narrow screens)
2. Click each filter button → correct category content appears
3. Scroll down in a long category, then click another filter → scroll position resets
4. Works with partial categories during generation (fewer than 8 buttons, no crash)
5. Active button clearly distinct from inactive buttons

## Files

- **MODIFY** `components/MobileCategoryView.tsx`
