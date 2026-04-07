import type { RepositoryCard } from './types'

export const CARD_REPOSITORY: RepositoryCard[] = [
  {
    id: 'nmjl-2025',
    name: '2025 NMJL Card',
    description: 'National Mah Jongg League official card for 2025.',
    createdOn: '2025-01-01',
    createdBy: 'Mahjong CardCrafter',
    categories: [
      {
        name: '2025',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: 'FFFF [A]2025 [A]222 [B]222', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Like Pungs 2s or 5s in Opp. Suits' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]222 [A]0000 [A]222 [B]5555', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]2025 [A]222 [B]555 DDDD', points: 30, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: 'FF [A]222 [A]000 [A]222 [B]555', points: 30, concealed: 'C', suitCount: 3, note: 'Any 3 Suits' }],
          },
        ],
      },
      {
        name: '2468',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]222 [A]4444 [A]666 [A]8888', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' },
              { subLabel: 'B', notation: '[A]222 [A]4444 [B]666 [B]8888', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: 'FF [A]2222 [A]4444 [A]6666', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Suits' },
              { subLabel: 'B', notation: 'FF [A]2222 [A]6666 [A]8888', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Suits' },
            ],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]22 [A]444 [A]66 [A]888 DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: 'FFFF [A]2468 [A]222 [B]222', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Like Pungs Any Even No.' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: 'FF [A]22 [A]444 [A]66 [A]888', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[A]222 [A]4444 [A]666 [B]88 [B]88', points: 25, concealed: 'X', suitCount: 2, note: 'Any 3 Suits, Pairs 8s Only' }],
          },
          {
            handNumber: '7',
            entries: [{ subLabel: '', notation: 'FF [A]2222 DDDD [A]2222', points: 25, concealed: 'X', suitCount: 1, note: 'Any Kongs Any Even No.' }],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[A]22 [A]44 [A]66 [A]88 [B]222 [B]222', points: 30, concealed: 'C', suitCount: 2, note: 'Any 3 Suits, Like Pungs Any Even No.' }],
          },
        ],
      },
      {
        name: 'Any Like Numbers',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: 'FF [A]1111 D [B]1111 D [C]11', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: 'FFFF [A]11 [A]111 [B]111 [B]11', points: 30, concealed: 'X', suitCount: 2, note: 'Any 3 Suits, Pairs Must Be Same Suit' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: 'FF [A]111 [B]111 [C]111 DDD', points: 30, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Any Dragon' }],
          },
        ],
      },
      {
        name: 'Quints',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]11 [A]222 [A]3333 [A]444 [A]55', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 3 Consec. Nos.' },
              { subLabel: 'B', notation: '[A]55 [A]666 [A]7777 [A]888 [A]99', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 3 Consec. Nos.' },
            ],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]11111 NNNN [B]22222', points: 45, concealed: 'X', suitCount: 2, note: 'Any 2 Suits, Any 2 Consec. Nos., Any Wind' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]11111 [B]11111 [C]11111', points: 45, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Any Like Nos.' }],
          },
        ],
      },
      {
        name: 'Consecutive Run',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]111 [A]222 [A]3333 [A]444', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 4 Consec. Nos.' },
              { subLabel: 'B', notation: '[A]555 [A]666 [A]7777 [A]888', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 4 Consec. Nos.' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: 'FFFF [A]1111 [A]22 [A]3333', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 or 3 Suits, Any 3 Consec. Nos.' },
              { subLabel: 'B', notation: 'FFFF [A]5555 [A]66 [A]7777', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 or 3 Suits, Any 3 Consec. Nos.' },
            ],
          },
          {
            handNumber: '3',
            entries: [
              { subLabel: 'A', notation: 'FF [A]1234 [A]4444 [A]5555', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Suits, Any 5 Consec. Nos.' },
              { subLabel: 'B', notation: 'FF [A]5678 [A]8888 [A]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Suits, Any 5 Consec. Nos.' },
            ],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]11 [A]222 [A]3333 DD [A]44', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Suits, Any 3 Consec. Nos.' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[A]11 [A]22 [A]333 [B]11 [B]22 [B]333', points: 25, concealed: 'X', suitCount: 2 }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: 'FF [A]12 [A]333 [B]1 [B]22 [B]333', points: 25, concealed: 'X', suitCount: 2 }],
          },
          {
            handNumber: '7',
            entries: [{ subLabel: '', notation: '[A]12345 [A]1111 [A]11111', points: 30, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[A]1111 [B]2222 [C]3333 [A]44', points: 35, concealed: 'C', suitCount: 3, note: 'Any 4 Consec. Nos.' }],
          },
        ],
      },
      {
        name: '13579',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]111 [A]333 [A]5555 [A]777', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 5 Consec. Odd Nos.' },
              { subLabel: 'B', notation: '[A]555 [A]777 [A]9999 [A]333', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 5 Consec. Odd Nos.' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: 'FFFF [A]1111 [A]33 [A]5555', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 or 3 Suits, Any 3 Consec. Odd Nos.' },
              { subLabel: 'B', notation: 'FFFF [A]5555 [A]77 [A]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 or 3 Suits, Any 3 Consec. Odd Nos.' },
            ],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: 'FFF NN EE [A]13 [A]57 [A]99', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '4',
            entries: [
              { subLabel: 'A', notation: '[A]1111 [A]3333 [A]5555 [A]77', points: 25, concealed: 'X', suitCount: 1 },
              { subLabel: 'B', notation: '[A]1111 [B]3333 [A]5555 [B]77', points: 25, concealed: 'X', suitCount: 2 },
            ],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: 'FF [A]1111 [A]3333 [A]5555', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[A]11 [A]333 [A]5 [B]55 [B]777 [B]99', points: 25, concealed: 'X', suitCount: 2 }],
          },
          {
            handNumber: '7',
            entries: [{ subLabel: '', notation: 'FF [A]13579 [B]13579', points: 25, concealed: 'X', suitCount: 2 }],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[A]1111 [B]1111 [C]1111 [A]99', points: 35, concealed: 'C', suitCount: 3, note: 'Any Odd No.' }],
          },
        ],
      },
      {
        name: 'Winds & Dragons',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: 'NNNN EEE WWW SSSS', points: 25, concealed: 'X', suitCount: 1 },
              { subLabel: 'B', notation: 'NNN EEEE WWWW SSS', points: 25, concealed: 'X', suitCount: 1 },
            ],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: 'FF [A]123 DD DDD DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any 3 Consec. Nos. in Any 1 Suit, Any 3 Dragons' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: 'FFF NN EE [A]11 [A]11 SSSS', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: 'FFFF DDD NEWS DDD', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: 'FF NN EE [A]2 [A]22 [A]222 WWWW', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: 'NN EEE [A]2 [A]22 [A]222 WWWW', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '7',
            entries: [{ subLabel: '', notation: 'NN EE WW SS [A]222 [A]2222', points: 25, concealed: 'X', suitCount: 1 }],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: 'NEWS NEWS [A]111 [A]1', points: 30, concealed: 'C', suitCount: 1 }],
          },
        ],
      },
      {
        name: '369',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]333 [A]6666 [B]666 [B]9999', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 or 3 Suits' },
              { subLabel: 'B', notation: '[A]333 [A]6666 [A]666 [A]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 2 or 3 Suits' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: 'FF [A]3333 [A]6666 [A]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 2 Suits, Like Kongs 3, 6 or 9 w Matching Dragons' },
              { subLabel: 'B', notation: 'FF [A]3333 [B]6666 [B]9999', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits, Like Kongs 3, 6 or 9 w Matching Dragons' },
            ],
          },
          {
            handNumber: '3',
            entries: [
              { subLabel: 'A', notation: '[A]3333 DDD [B]3333 DDD', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits, Like Kongs 3, 6 or 9 w Matching Dragons' },
              { subLabel: 'B', notation: '[A]6666 DDD [B]6666 DDD', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits, Like Kongs 3, 6 or 9 w Matching Dragons' },
            ],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]33 [A]66 [A]99 [B]3333 [C]3333', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Like Kongs 3, 6, or 9' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[A]33 [A]333 D [B]666 D [C]999 D', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits w Matching Dragons' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: 'FF [A]333 D [B]666 D [C]999 D', points: 30, concealed: 'C', suitCount: 3 }],
          },
        ],
      },
      {
        name: 'Singles & Pairs',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: 'NN EW SS [A]11 [A]22 [A]33 [A]44', points: 50, concealed: 'C', suitCount: 1, note: 'Any 1 Suit, Any 4 Consec. Nos.' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: 'FF [A]2468 DD [B]2468 DD', points: 50, concealed: 'C', suitCount: 2, note: 'Any 2 Suits w Matching Dragons' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]336699 [B]336699 [C]33', points: 50, concealed: 'C', suitCount: 3, note: 'Any 2 Suits, Pair 3, 6, or 9 in Third Suit' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: 'FF [A]11 [A]22 [B]11 [B]22 [C]11 [C]22', points: 50, concealed: 'C', suitCount: 3, note: 'Any 3 Suits, Any 2 Consec. Nos.' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[A]11 [A]33 [A]55 [A]77 [A]99 [B]11 [B]11', points: 50, concealed: 'C', suitCount: 2, note: 'Any 3 Suits, Pairs Like Odd Nos. in Opp. Suits' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: 'FF [A]2025 [B]2025 [C]2025', points: 75, concealed: 'C', suitCount: 3, note: 'Any 3 Suits' }],
          },
        ],
      },
    ],
  },
]
