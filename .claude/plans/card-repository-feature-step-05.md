# Step 5: Clean Up AI Generation & Verify

## Goal
Stub out the generate API route, clean up unused imports, and verify the full build.

## Changes to `app/api/generate/route.ts`
Replace all contents with a minimal 501 stub to preserve the route for the future AI iteration:
```ts
export async function POST() {
  return new Response(
    JSON.stringify({ error: 'AI card generation is not available in this version.' }),
    { status: 501, headers: { 'Content-Type': 'application/json' } }
  )
}
```

## Keep (do not delete)
- `lib/categoryPrompts.ts` — needed for future AI generation iteration
- `lib/validator.ts` — needed for future card editing feature

## Cleanup
- Remove `USE_SAMPLE_DATA` references in `.env.local` and anywhere in code
- Remove `maxDuration` export from route (no longer needed)
- Verify no remaining imports of `sampleData`, `CardData`, or `GenerationStatus` anywhere

## Verification Checklist
| Scenario | Expected |
|----------|----------|
| Home screen loads | Card picker grid shows with "2025 NMJL Card" tile |
| Click card tile | Card viewer opens with correct name and categories |
| Mobile view | Filter bar sticky, categories navigable |
| Desktop view | 3-column card renders correctly |
| Back button | Returns to card picker grid |
| Mobile \| Desktop toggle | Switches views correctly |
| `npm run build` | No errors or type warnings |

## Files
- **MODIFY** `app/api/generate/route.ts`
- **MODIFY** `.env.local` (remove USE_SAMPLE_DATA)
