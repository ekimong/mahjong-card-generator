const TILE_RULES = `TILES: Number tiles 1-9 in 3 suits (4 each). Winds N/E/W/S (4 each). Dragon tiles D - Red/Green/Soap (4 each type). Flowers F (8). Jokers (8). Total 166.

NOTATION: Digits 1-9 repeated = group size. D=Dragon. F=Flower. N/E/W/S=winds. NEWS=all 4 winds.
Prefix number tiles with [A][B][C] for different suits. Non-number tiles (D,F,N,E,W,S,NEWS) need no prefix.
Counting: each digit/letter = 1 tile. "2222"=4. "FF"=2. "NEWS"=4. "DDD"=3.
Valid groups: pair(2), pung(3), kong(4), quint(5-needs joker). Every hand = exactly 14 tiles.
C=concealed (wall only). X=open (may call discards). Jokers allowed in both.

NOTE FIELD: Only brief gameplay clarifications a player actually needs.
Good: "Any Wind", "Any even number", "Any 4 sequential numbers", "Kongs can be any same number", "Pair matches the run".
Never: suit counts ("Any 2 suits"), tile totals ("= 14"), or obvious info.
Omit note entirely if not needed.

CONCEALED (C) vs OPEN (X) — follow these rules strictly:
- X (open): player may call up a discarded tile to complete any group. Easier. DEFAULT for most hands.
- C (concealed): player may NOT call up any discard — every tile must be self-drawn. Harder.
- The presence of pairs or singles in a hand does NOT make it concealed. If the hand contains pungs or kongs that could be assembled by calling discards, it is X.
- Per category (except Singles & Pairs): assign MOSTLY X hands. Use 0, 1, or at most 2 C hands per category.
- C hands must carry the HIGHEST point value(s) in their category — concealed is harder and worth more.
- Singles & Pairs: ALL hands are always C (special rule for that category only).`

export interface CategoryConfig {
  name: string
  instruction: string
}

export const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    name: '2468',
    instruction: `Generate 8 hands using ONLY even number tiles: 2, 4, 6, 8. No odd numbers. Flowers OK.
Mix single-suit and multi-suit hands. Use A/B variants for some hands (1-suit vs 2-suit versions; A=25pts, B=30pts).
Example valid hand: FF [A]2222 [A]4444 [A]66 [A]88 = 2+4+4+2+2=14 ✓
Example A/B variant:
  A: [A]22 [A]4444 [A]66 [A]8888 = 2+4+2+4=12... wrong
  Better: [A]2222 [A]44 [A]6666 [A]88 = 4+2+4+2=12... wrong
  Correct: FF [A]2222 [A]4444 [B]6666 = 2+4+4+4=14 ✓`
  },
  {
    name: 'Any Like Numbers',
    instruction: `Generate 4 hands where the same number is repeated in 2 or 3 different suits.
Example: FF [A]7777 [B]7777 [A]77 = 2+4+4+2=12... need 2 more
Better: [A]7777 [B]7777 [C]7777 [A]77 = 4+4+4+2=14 ✓ (note: needs 3 suits, 10 sevens total — valid with jokers for quint-style hands? No — 4+4+4=12 sevens across 3 suits, each suit only uses 4, valid!)
Or: FF [A]777 [B]777 [C]777 [A]77 = 2+3+3+3+2=13... wrong
FF [A]7777 [B]7777 [A]77 [B]77 = 2+4+4+2+2=14 ✓ (2 suits)
Points 25-35.`
  },
  {
    name: 'Quints',
    instruction: `Generate 4 hands each with at least one quint (5 of a kind — shown as 5 repeated digits, requires a joker in play).
The remaining 9 tiles must form valid complete groups.
Example: FF [A]22222 [B]4444 [A]444 = 2+5+4+3=14 ✓
Example: [A]33333 [B]33333 [C]33 [A]22 = 5+5+2+2=14 ✓ (two quints)
Points 40-50. Assign 3 hands as X and 1 hand as C (the highest-point hand in the category).`
  },
  {
    name: 'Consecutive Run',
    instruction: `Generate 8 hands using consecutive number sequences (numbers must be in a row: 1-2-3, 3-4-5-6, 5-6-7-8-9, etc.).
Mix single-suit and multi-suit. Add a note like "Any 4 sequential numbers" when the specific numbers can shift.
Example: [A]1111 [A]2222 [A]333 [A]44 = 4+4+3+2=13... wrong
Better: FF [A]123 [A]456 [A]789 [A]12 = 2+3+3+3+2=13... wrong
Correct: [A]1111 [A]2222 [A]3333 [A]44 = 4+4+4+2=14 ✓ (consecutive 1,2,3,4)
Or: FF [A]111 [A]222 [A]333 [A]444 = 2+3+3+3+3=14 ✓
Points 25-35. Assign 6-7 hands as X and 1-2 hands as C (the highest-point hands).`
  },
  {
    name: '13579',
    instruction: `Generate 9 hands using ONLY odd number tiles: 1, 3, 5, 7, 9. No even numbers. Flowers OK.
Mix 1-suit, 2-suit, and 3-suit hands. Use A/B variants where appropriate.
Example: FF [A]1111 [A]3333 [A]55 [A]77 = 2+4+4+2+2=14 ✓
Points 25-35.`
  },
  {
    name: 'Winds & Dragons',
    instruction: `Generate 8 hands using ONLY dragon tiles (D), wind tiles (N, E, W, S, NEWS), and flowers (F). NO number tiles.
Add note "Any Wind" when the player can substitute any wind.
Example: FF NNNN EEEE SSSS = 2+4+4+4=14 ✓
Example: NNNN DDDD EEEE WW = 4+4+4+2=14 ✓
Example: FF DDD NEWS NNNN = 2+3+4+4=13... wrong
Example: FF DDDD NEWS NNNN = 2+4+4+4=14 ✓
Points 25-35.`
  },
  {
    name: '369',
    instruction: `Generate 6 hands using ONLY number tiles 3, 6, 9. No other numbers. Flowers OK.
Mix 1-suit and multi-suit. Use A/B variants for some.
Example: FF [A]3333 [A]6666 [A]33 [A]99 = 2+4+4+2+2=14 ✓
Points 25-35.`
  },
  {
    name: 'Singles & Pairs',
    instruction: `Generate 6 hands each consisting of exactly 7 pairs = 14 tiles total. ALL must be concealed (C). ALL must be 50+ points.
Include EXACTLY ONE hand worth 75 points (the highest-value hand on the entire card).
Pairs can be: number tiles [A]11, [B]33, wind pairs NN, EE, WW, SS, dragon pairs DD, flower pairs FF.
Note: Flowers are unique tiles — FF counts as 2 flowers (a pair), valid.
Example: [A]11 [A]33 [A]55 [A]77 [A]99 [B]11 [B]33 = 2+2+2+2+2+2+2=14 ✓ (7 pairs)
Example with winds: NN EE WW SS [A]11 [A]33 DD = 2+2+2+2+2+2+2=14 ✓
Points 50, 50, 55, 60, 65, 75.`
  },
]

export function buildCategoryPrompt(config: CategoryConfig): string {
  return `${TILE_RULES}

TASK: Generate hands for the "${config.name}" category only.
${config.instruction}

Return ONLY this JSON object (no prose, no markdown, no explanation):
{
  "name": "${config.name}",
  "hands": [
    {
      "handNumber": "1",
      "entries": [
        {
          "subLabel": "",
          "notation": "FF [A]2222 [A]4444 [A]66 [A]88",
          "points": 25,
          "concealed": "X",
          "suitCount": 1,
          "note": ""
        }
      ]
    }
  ]
}`
}
