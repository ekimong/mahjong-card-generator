# Step 5: Wire `MobileCategoryView` into Toggle; Finalize

**Goal:** Replace the placeholder with the real component. Clean up all temporary wiring from Steps 3–4. End-to-end verification of the complete feature.

## Changes to `app/page.tsx`

1. Add permanent dynamic import at top of file (alongside existing `CardPreview` import):
   ```ts
   const MobileCategoryView = dynamic(() => import('@/components/MobileCategoryView'), { ssr: false })
   ```

2. Complete state — final card conditional:
   ```tsx
   {viewMode === 'desktop' ? (
     <CardPreview card={card} />
   ) : (
     <MobileCategoryView categories={card.categories} year={card.year} />
   )}
   ```

3. Remove any placeholder divs or temporary `MobileCategoryView` wires added in Steps 3–4.

4. Confirm `setViewMode('desktop')` is called inside `generateCard()` so Regenerate resets the view.

## End-to-End Verification Checklist

| Scenario | Expected |
|----------|----------|
| Generate card, page loads | "Desktop" active, 3-column card shown |
| Click "Mobile" | Filter bar + first category visible |
| Click each filter button | Correct category content swaps in |
| Scroll category, switch filter | Scroll resets to top |
| Click "Desktop" | 3-column card reappears |
| Click "Regenerate" | viewMode resets to desktop |
| Download PDF (desktop mode) | PDF generated correctly, no mobile UI in output |
| Print (desktop mode) | 3-column card prints, toggle buttons hidden |
| `npm run build` | No errors or warnings |

## Files

- **MODIFY** `app/page.tsx`
