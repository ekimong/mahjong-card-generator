# Plan: Mobile Display Enhancement

## Overview
Add a user-controlled "Desktop / Mobile" view toggle to the complete state. Desktop is default (unchanged behavior). Mobile view shows one category at a time with a horizontal filter bar.

## Steps
- [Step 1: Extract shared primitives → CardShared.tsx](mobile-display-enhancement-step-01.md)
- [Step 2: Add view toggle + verify desktop unchanged](mobile-display-enhancement-step-02.md)
- [Step 3: Create MobileCategoryView (static)](mobile-display-enhancement-step-03.md)
- [Step 4: Add filter buttons + selectedIndex state](mobile-display-enhancement-step-04.md)
- [Step 5: Wire MobileCategoryView into toggle; finalize](mobile-display-enhancement-step-05.md)
- [Step 6: ARIA accessibility](mobile-display-enhancement-step-06.md)

## Critical Files
- [components/CardPreview.tsx](../../mahjong-card-generator/components/CardPreview.tsx)
- `components/CardShared.tsx` — CREATE in Step 1
- `components/MobileCategoryView.tsx` — CREATE in Step 3
- [app/page.tsx](../../mahjong-card-generator/app/page.tsx)
- [app/globals.css](../../mahjong-card-generator/app/globals.css)
