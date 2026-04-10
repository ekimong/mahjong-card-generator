import type { RepositoryCard } from './types'

export const CARD_REPOSITORY: RepositoryCard[] = [
  {
    id: 'cc-2026',
    name: 'CardCraft 2026 Card',
    description: 'CardCraft Test Card for 2026.',
    createdOn: '2026-01-01',
    createdBy: 'Mahjong CardCrafter',
    categories: [
      {
        name: '2026',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: '[A]222 [B]000 [C]2222 [C]6666', points: 25, concealed: 'X', suitCount: 3, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]2026 [A]DDD [C]2026 [C]DDD', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits w Matching Dragons, Kong 2 or 6' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[B]FFF [A]2026 [C]222 [B]6666', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]22 [B]00 [C]222 [C]666 [B]NEWS', points: 25, concealed: 'X', suitCount: 3, note: 'Any 2 Suits' }],
          },
        ],
      },
      {
        name: '2468',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[B]222 [B]444 [B]6666 [B]8888', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' },
              { subLabel: 'B', notation: '[A]222 [A]444 [C]6666 [C]8888', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' },
            ],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[B]FF [A]2222 [C]44 [C]66 [C]8888', points: 30, concealed: 'X', suitCount: 3, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[B]EE [B]22 [B]444 [B]66 [B]88 [B]WW', points: 30, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, East and West Only' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]2222 [A]DDD [C]8888 [C]DDD', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits w Matching Dragons, These Nos. Only' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[B]FFF [B]22 [B]44 [B]666 [B]8888', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[A]2468 [C]2222 [C]D [B]2222 [B]D', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Like Kongs 2,4,6 or 8 w Matching Dragon' }],
          },
          {
            handNumber: '7',
            entries: [{ subLabel: '', notation: '[B]FFF [A]2468 [B]FFF [C]2222', points: 30, concealed: 'X', suitCount: 3, note: 'Any 2 Suits, Kong 2,4,6 or 8' }],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[B]FF [A]246 [A]888 [C]246 [C]888', points: 30, concealed: 'C', suitCount: 3, note: 'Any 2 Suits' }],
          },
        ],
      },
      {
        name: 'Any Like Numbers',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: '[A]1111 [B]FFFFFF [C]1111', points: 30, concealed: 'X', suitCount: 3, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]1111 [A]D [C]111 [C]D [B]1111 [B]D', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits w Matching Dragon' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[B]FF [A]1111 [C]11 [B]1111 [A]DD', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits w any Dragon' }],
          },
        ],
      },
      {
        name: 'Quints',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: '[A]11111 [C]1111 [B]11111', points: 40, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Any Like Nos.' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[B]FF [B]11111 [B]22 [B]33333', points: 45, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 3 Consec Nos.' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]11111 [A]44444 [C]DDDD', points: 50, concealed: 'X', suitCount: 2, note: 'Any 2 Nos. in Any 1 Suit w Opp. Dragon' }],
          },
        ],
      },
      {
        name: 'Consecutive Run',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[B]11 [B]222 [B]33 [B]444 [B]5555', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, These Nos. Only' },
              { subLabel: 'B', notation: '[B]55 [B]666 [B]77 [B]888 [B]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, These Nos. Only' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: '[B]FFF [B]1111 [B]234 [B]5555', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, , Any 5 Consec. Nos.' },
              { subLabel: 'B', notation: '[B]FFF [A]1111 [C]234 [A]5555', points: 25, concealed: 'X', suitCount: 3, note: 'Any 2 Suits, , Any 5 Consec. Nos.' },
            ],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[A]11 [A]22 [C]111 [C]222 [B]3333', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Any 3 Consec. Nos.' }],
          },
          {
            handNumber: '4',
            entries: [
              { subLabel: 'A', notation: '[B]111 [B]222 [B]3333 [B]4444', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, , Any 4 Consec. Nos.' },
              { subLabel: 'B', notation: '[A]111 [A]222 [A]3333 [A]4444', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, , Any 4 Consec. Nos.' },
            ],
          },
          {
            handNumber: '5',
            entries: [
              { subLabel: 'A', notation: '[B]FFF [B]11 [B]22 [B]333 [B]DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any 2 Suits,Any Run,Ds Match Middle No.' },
              { subLabel: 'B', notation: '[B]FFF [A]11 [A]22 [A]333 [A]DDDD', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits,Any Run,Ds Match Middle No.' },
            ],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[B]1111 [B]FFFFFF [B]2222', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, Any 2 Consec Nos.' }],
          },
          {
            handNumber: '7',
            entries: [
              { subLabel: 'A', notation: '[B]FF [B]1111 [B]2222 [B]3333', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, , Any 3 Consec Nos.' },
              { subLabel: 'B', notation: '[B]FF [B]1111 [C]2222 [B]3333', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits, , Any 3 Consec Nos.' },
            ],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[A]1 [A]22 [A]333 [C]1 [C]22 [C]333 [B]44', points: 35, concealed: 'C', suitCount: 3, note: 'Any 3 Suits, Any 4 Consec. Nos.' }],
          },
        ],
      },
      {
        name: '13579',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[B]11 [B]333 [B]55 [B]777 [B]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' },
              { subLabel: 'B', notation: '[A]11 [A]333 [C]55 [C]777 [B]9999', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' },
            ],
          },
          {
            handNumber: '2',
            entries: [
              { subLabel: 'A', notation: '[A]111 [A]333 [C]3333 [C]5555', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' },
              { subLabel: 'B', notation: '[A]555 [A]777 [C]7777 [C]9999', points: 25, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' },
            ],
          },
          {
            handNumber: '3',
            entries: [
              { subLabel: 'A', notation: '[B]NN [B]1111 [B]33 [B]5555 [B]SS', points: 30, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, North and South Only' },
              { subLabel: 'B', notation: '[B]NN [B]5555 [B]77 [B]9999 [B]SS', points: 30, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, North and South Only' },
            ],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]113579 [C]1111 [B]1111', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Pair Any Odd No., Kongs Match Pair' }],
          },
          {
            handNumber: '5',
            entries: [
              { subLabel: 'A', notation: '[B]FFF [B]11 [B]333 [B]555 [B]DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit w Matching Dragon' },
              { subLabel: 'B', notation: '[B]FFF [B]55 [B]77 [B]999 [B]DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit w Matching Dragon' },
            ],
          },
          {
            handNumber: '6',
            entries: [
              { subLabel: 'A', notation: '[A]11 [A]33 [C]11 [C]333 [B]5555', points: 30, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' },
              { subLabel: 'B', notation: '[A]55 [A]77 [C]555 [C]777 [B]9999', points: 30, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' },
            ],
          },
          {
            handNumber: '7',
            entries: [
              { subLabel: 'A', notation: '[B]1111 [B]33 [B]55 [B]77 [B]9999', points: 30, concealed: 'X', suitCount: 1, note: 'Any 1 Suit' },
              { subLabel: 'B', notation: '[A]1111 [C]33 [C]55 [C]77 [A]9999', points: 30, concealed: 'X', suitCount: 2, note: 'Any 2 Suits' },
            ],
          },
          {
            handNumber: '8',
            entries: [
              { subLabel: 'A', notation: '[B]FF [A]11 [A]33 [A]55 [C]111 [B]111', points: 30, concealed: 'C', suitCount: 3, note: 'Any 3 Suit, These Nos. Only' },
              { subLabel: 'B', notation: '[B]FF [A]55 [A]77 [A]99 [C]555 [B]555', points: 30, concealed: 'C', suitCount: 3, note: 'Any 3 Suit, These Nos. Only' },
            ],
          },
          {
            handNumber: '9',
            entries: [{ subLabel: '', notation: '[B]FF [A]135 [A]777 [A]999 [C]DDD', points: 30, concealed: 'C', suitCount: 3, note: 'Any 1 Suit w Opp. Dragon' }],
          },
        ],
      },
      {
        name: 'Winds - Dragons',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[B]NNNN [B]EEE [B]WWW [B]SSSS', points: 25, concealed: 'X', suitCount: 1 },
              { subLabel: 'B', notation: '[B]NNN [B]EEEE [B]WWWW [B]SSS', points: 25, concealed: 'X', suitCount: 1 },
            ],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[B]1234 [A]DDD [C]DDD [B]DDDD', points: 25, concealed: 'X', suitCount: 3, note: 'Any 4 Consec. Nos. in Any 1 Suit, Any 3 Dragons' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[B]NNN [A]1111 [C]1111 [B]SSS', points: 25, concealed: 'X', suitCount: 3, note: 'Any Like Odd Nos. in Any 2 Suits' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[B]EEE [A]2222 [C]2222 [B]WWW', points: 25, concealed: 'X', suitCount: 3, note: 'Any Like Even Nos. in Any 2 Suits' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[B]FFF [B]NNNN [B]FFF [B]DDDD', points: 25, concealed: 'X', suitCount: 1, note: 'Any Wind, Any Dragon' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[B]1 [B]N [B]2 [B]EE [B]3 [B]WWW [B]4 [B]SSSS', points: 25, concealed: 'X', suitCount: 1, note: 'Any 1 Suit, These Nos. Only' }],
          },
          {
            handNumber: '7',
            entries: [
              { subLabel: 'A', notation: '[B]FF [B]NNNN [B]SSSS [A]DD [C]DD', points: 25, concealed: 'X', suitCount: 3, note: 'Any 2 Dragons' },
              { subLabel: 'B', notation: '[B]FF [B]EEEE [B]WWWW [A]DD [C]DD', points: 25, concealed: 'X', suitCount: 3, note: 'Any 2 Dragons' },
            ],
          },
          {
            handNumber: '8',
            entries: [{ subLabel: '', notation: '[B]NN [B]EEE [B]2026 [B]WWW [B]SS', points: 30, concealed: 'C', suitCount: 1, note: '2026 Any 1 Suit' }],
          },
        ],
      },
      {
        name: '369',
        hands: [
          {
            handNumber: '1',
            entries: [
              { subLabel: 'A', notation: '[A]333 [A]666 [A]6666 [A]9999', points: 25, concealed: 'X', suitCount: 1, note: 'Any 2 Suit' },
              { subLabel: 'B', notation: '[A]333 [A]666 [C]6666 [B]9999', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' },
            ],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]33 [A]66 [C]333 [C]666 [B]9999', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits' }],
          },
          {
            handNumber: '3',
            entries: [
              { subLabel: 'A', notation: '[B]FFF [B]33 [B]666 [B]99 [B]DDDD', points: 25, concealed: 'X', suitCount: 1, note: '1 Suit w Matching or Opp. Dragon' },
              { subLabel: 'B', notation: '[B]FFF [A]33 [A]666 [A]99 [C]DDDD', points: 25, concealed: 'X', suitCount: 3, note: '1 Suit w Matching or Opp. Dragon' },
            ],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[A]33 [A]66 [C]666 [C]999 [B]NEWS', points: 30, concealed: 'X', suitCount: 3, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[B]FF [A]3369 [C]3333 [B]3333', points: 25, concealed: 'X', suitCount: 3, note: 'Any 3 Suits, Pair 3, 6, or 9, Kongs Match Pair' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[B]FF [A]333 [A]666 [A]999 [C]369', points: 30, concealed: 'C', suitCount: 3, note: 'Any 2 Suits' }],
          },
        ],
      },
      {
        name: 'Singles and Pairs',
        hands: [
          {
            handNumber: '1',
            entries: [{ subLabel: '', notation: '[B]NN [B]EEE [B]WW [B]SS [A]1D [C]1D [B]1D', points: 50, concealed: 'X', suitCount: 3, note: 'Any Like No. w Matching Dragon, C 50' }],
          },
          {
            handNumber: '2',
            entries: [{ subLabel: '', notation: '[A]2 [A]46 [A]88 [C]2 [C]46 [C]88 [B]88', points: 50, concealed: 'C', suitCount: 3, note: 'Any 3 Suits, These Nos. Only' }],
          },
          {
            handNumber: '3',
            entries: [{ subLabel: '', notation: '[B]FF [A]3369 [C]3369 [B]3699', points: 50, concealed: 'C', suitCount: 3, note: 'Any 3 Suits' }],
          },
          {
            handNumber: '4',
            entries: [{ subLabel: '', notation: '[B]11 [B]22 [B]33 [B]44 [B]55 [B]66 [B]77', points: 50, concealed: 'C', suitCount: 1, note: 'Any 1 Suit, Any 7 Consec. Nos.' }],
          },
          {
            handNumber: '5',
            entries: [{ subLabel: '', notation: '[A]11 [A]357 [A]99 [C]11 [C]357 [C]99', points: 50, concealed: 'C', suitCount: 2, note: 'Any 2 Suits' }],
          },
          {
            handNumber: '6',
            entries: [{ subLabel: '', notation: '[B]FF [A]2026 [C]2026 [B]2026', points: 75, concealed: 'C', suitCount: 3, note: 'Any 3 Suits' }],
          },
        ],
      },
    ],
  },
]
