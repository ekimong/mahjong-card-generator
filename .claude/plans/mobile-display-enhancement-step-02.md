# Step 2: Add View Toggle + Verify Desktop Unchanged

**Goal:** Add "Desktop / Mobile" toggle buttons to the complete state in page.tsx. Default to desktop. Mobile shows a placeholder. Prove existing desktop behavior is fully intact before building the mobile view.

## State to Add in `app/page.tsx`

```ts
const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop')
```

Reset to `'desktop'` when Regenerate is clicked (add `setViewMode('desktop')` inside `generateCard()`).

## Toggle UI

Place the toggle in the complete state block, in or near the `complete-header` div (around line 383). Two adjacent pill buttons:

```tsx
<div style={{ display: 'flex', gap: '4px', border: '1px solid #1a3a6b', borderRadius: '6px', overflow: 'hidden' }}>
  {(['desktop', 'mobile'] as const).map(mode => (
    <button
      key={mode}
      onClick={() => setViewMode(mode)}
      style={{
        padding: '6px 14px',
        fontSize: '12px',
        fontWeight: '500',
        background: viewMode === mode ? '#1a3a6b' : 'white',
        color: viewMode === mode ? 'white' : '#1a3a6b',
        border: 'none',
        cursor: 'pointer',
        textTransform: 'capitalize',
      }}
    >
      {mode}
    </button>
  ))}
</div>
```

## Card Conditional

```tsx
{viewMode === 'desktop' ? (
  <CardPreview card={card} />
) : (
  <div style={{ padding: '32px', textAlign: 'center', color: '#999' }}>
    Mobile view coming soon
  </div>
)}
```

## Verification

1. Load app → generate a card → "Desktop" button active, 3-column card renders as before
2. Click "Mobile" → placeholder text visible, card hidden
3. Click "Desktop" → 3-column card reappears
4. Click "Regenerate" → viewMode resets to desktop
5. Open print dialog in Desktop mode → card prints correctly
6. `npm run build` passes

## Files

- **MODIFY** `app/page.tsx`
- **MODIFY** `app/globals.css` (add `@media print` rule to hide toggle buttons)
