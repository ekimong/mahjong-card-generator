# Step 6: ARIA Accessibility

**Goal:** Make the category filter bar conform to the ARIA tabs pattern so screen readers and keyboard users can navigate categories.

## ARIA Changes in `MobileCategoryView`

### Filter bar container
```tsx
<div role="tablist" aria-label="Mahjong categories" onKeyDown={handleKeyDown}>
```

### Each filter button
```tsx
<button
  role="tab"
  aria-selected={i === selectedIndex}
  aria-controls="mobile-category-panel"
  id={`mobile-tab-${i}`}
  ...
>
```

### Category content div
```tsx
<div
  role="tabpanel"
  id="mobile-category-panel"
  aria-labelledby={`mobile-tab-${selectedIndex}`}
  ref={contentRef}
  ...
>
```

## Keyboard Handler

```tsx
function handleKeyDown(e: React.KeyboardEvent) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    setSelectedIndex(i => (i + 1) % categories.length)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    setSelectedIndex(i => (i - 1 + categories.length) % categories.length)
  } else if (e.key === 'Home') {
    e.preventDefault()
    setSelectedIndex(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    setSelectedIndex(categories.length - 1)
  }
}
```

## Verification

1. Lighthouse accessibility audit → no ARIA violations
2. Tab into the filter bar with keyboard → focused button gets visible focus ring
3. Press ArrowRight/ArrowLeft → selected category cycles with wrapping
4. Press Home/End → jumps to first/last category

## Files

- **MODIFY** `components/MobileCategoryView.tsx`
