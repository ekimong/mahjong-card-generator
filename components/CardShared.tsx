import type { HandEntry, Category } from '@/lib/types'

// Color palette for suit groups
export const SUIT_COLORS = ['#c41e3a', '#1a7a1a', '#1a3fbf'] // red, green, blue

// Strip unhelpful auto-generated notes (tile counts, suit flexibility labels)
export function cleanNote(note: string | undefined): string | undefined {
  if (!note) return undefined
  const stripped = note
    .replace(/=\s*\d+\s*(tiles?)?/gi, '')
    .replace(/\d+\s*tiles?\s*(total)?/gi, '')
    .replace(/total:?\s*\d+/gi, '')
    .replace(/any\s+\d+\s+suits?/gi, '')
    .replace(/\d+\s+suits?/gi, '')
    .trim()
    .replace(/^[,;.\s]+|[,;.\s]+$/g, '')
    .trim()
  return stripped.length > 0 ? stripped : undefined
}

// Parse notation into token groups for rendering
export interface NotationToken {
  text: string
  color: string
}

export function parseNotation(notation: string, suitCount: number): NotationToken[] {
  const tokens: NotationToken[] = []
  const parts = notation.trim().split(/\s+/).filter(Boolean)

  for (const part of parts) {
    const groupMatch = part.match(/^\[([ABC])\](.+)$/)
    if (groupMatch) {
      const groupIndex = ['A', 'B', 'C'].indexOf(groupMatch[1])
      const color = suitCount > 1 ? (SUIT_COLORS[groupIndex] ?? '#333333') : '#333333'
      tokens.push({ text: groupMatch[2], color })
    } else {
      tokens.push({ text: part, color: '#333333' })
    }
  }

  return tokens
}

export interface HandRowProps {
  entry: HandEntry
  isVariant?: boolean
  size?: 'normal' | 'large'
}

export function HandRow({ entry, isVariant, size = 'normal' }: HandRowProps) {
  const tokens = parseNotation(entry.notation, entry.suitCount)
  const note = cleanNote(entry.note)
  const lg = size === 'large'

  return (
    <div style={{
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      paddingTop: lg ? '5px' : '2.5px',
      paddingBottom: lg ? '5px' : '2.5px',
      gap: '2px',
      minHeight: lg ? '30px' : '19px',
    }}>
      {/* Left: C/X indicator + notation */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', flex: 1, minWidth: 0 }}>
        <span style={{
          fontSize: lg ? '14px' : '9px',
          color: '#555',
          flexShrink: 0,
          minWidth: lg ? '24px' : '16px',
          fontFamily: 'Arial, sans-serif',
        }}>
          {entry.concealed}
        </span>
        {/* Notation tokens with clear spacing between groups */}
        <span style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: lg ? '18px' : '11px',
          fontWeight: '700',
          lineHeight: '1.3',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: '3px',
          paddingLeft: isVariant ? '10px' : '0',
        }}>
          {tokens.map((tok, i) => (
            <span key={i} style={{ color: tok.color, letterSpacing: '0.02em' }}>
              {tok.text}
            </span>
          ))}
        </span>
        {note && (
          <span style={{
            fontSize: lg ? '13px' : '8px',
            color: '#777',
            fontStyle: 'italic',
            fontFamily: 'Arial, sans-serif',
            flexShrink: 0,
          }}>
            ({note})
          </span>
        )}
      </div>

      {/* Right: points */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', flexShrink: 0 }}>
        <span style={{
          fontSize: lg ? '16px' : '10px',
          fontWeight: 'bold',
          color: '#1a3a6b',
          fontFamily: 'Arial, sans-serif',
          minWidth: lg ? '38px' : '26px',
          textAlign: 'right',
        }}>
          {entry.points}
        </span>
      </div>
    </div>
  )
}

export function CategorySection({ category, isFirst, size = 'normal' }: { category: Category; isFirst?: boolean; size?: 'normal' | 'large' }) {
  const lg = size === 'large'
  return (
    <div style={{ marginTop: isFirst ? 0 : '8px' }}>
      <div style={{
        background: '#1a3a6b',
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        padding: lg ? '5px 4px' : '3px 4px',
        marginBottom: '2px',
        fontSize: lg ? '16px' : '9.5px',
        letterSpacing: '0.06em',
        fontFamily: 'Arial, sans-serif',
        borderRadius: '2px',
      }}>
        {category.name.toUpperCase()}
      </div>
      {category.hands.map((hand) =>
        hand.entries.map((entry, idx) => (
          <HandRow
            key={`${hand.handNumber}-${idx}`}
            entry={entry}
            isVariant={hand.entries.length > 1 && idx > 0}
            size={size}
          />
        ))
      )}
    </div>
  )
}
