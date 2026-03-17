'use client'

import { useRef, useCallback, useState } from 'react'
import type { CardData, HandEntry, Category } from '@/lib/types'

// Color palette for suit groups
const SUIT_COLORS = ['#c41e3a', '#1a7a1a', '#1a3fbf'] // red, green, blue

// Strip unhelpful auto-generated notes (tile counts, suit flexibility labels)
function cleanNote(note: string | undefined): string | undefined {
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
interface NotationToken {
  text: string
  color: string
}

function parseNotation(notation: string, suitCount: number): NotationToken[] {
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

interface HandRowProps {
  handNumber: string
  entry: HandEntry
  isVariant?: boolean
}

function HandRow({ handNumber, entry, isVariant }: HandRowProps) {
  const tokens = parseNotation(entry.notation, entry.suitCount)
  const label = entry.subLabel ? `${handNumber}${entry.subLabel}` : handNumber
  const note = cleanNote(entry.note)

  return (
    <div style={{
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      paddingTop: '2.5px',
      paddingBottom: '2.5px',
      gap: '2px',
      minHeight: '19px',
    }}>
      {/* Left: hand number + notation */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', flex: 1, minWidth: 0 }}>
        <span style={{
          fontSize: '9px',
          color: '#999',
          flexShrink: 0,
          minWidth: '16px',
          fontFamily: 'Arial, sans-serif',
        }}>
          {label}
        </span>
        {/* Notation tokens with clear spacing between groups */}
        <span style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: '11px',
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
            fontSize: '8px',
            color: '#777',
            fontStyle: 'italic',
            fontFamily: 'Arial, sans-serif',
            flexShrink: 0,
          }}>
            ({note})
          </span>
        )}
      </div>

      {/* Right: C/X + points */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px', flexShrink: 0 }}>
        <span style={{ fontSize: '8.5px', color: '#555', fontFamily: 'Arial, sans-serif' }}>
          {entry.concealed}
        </span>
        <span style={{
          fontSize: '10px',
          fontWeight: 'bold',
          color: '#1a3a6b',
          fontFamily: 'Arial, sans-serif',
          minWidth: '26px',
          textAlign: 'right',
        }}>
          {entry.points}
        </span>
      </div>
    </div>
  )
}

function CategorySection({ category, isFirst }: { category: Category; isFirst?: boolean }) {
  return (
    <div style={{ marginTop: isFirst ? 0 : '8px' }}>
      <div style={{
        background: '#1a3a6b',
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        padding: '3px 4px',
        marginBottom: '2px',
        fontSize: '9.5px',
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
            handNumber={hand.handNumber}
            entry={entry}
            isVariant={hand.entries.length > 1 && idx > 0}
          />
        ))
      )}
    </div>
  )
}

function distributeCategories(categories: Category[]): [Category[], Category[], Category[]] {
  // Aim for roughly equal hand counts across panels, not just equal category counts.
  // Count total entries per category to find good split points.
  const entryCounts = categories.map(cat =>
    cat.hands.reduce((sum, h) => sum + h.entries.length, 0)
  )
  const total = entryCounts.reduce((a, b) => a + b, 0)
  const target = total / 3

  let panel = 0
  let panelSum = 0
  const assignments: number[] = []
  for (let i = 0; i < categories.length; i++) {
    assignments.push(panel)
    panelSum += entryCounts[i]
    if (panel < 2 && panelSum >= target * (panel + 1)) panel++
  }

  return [
    categories.filter((_, i) => assignments[i] === 0),
    categories.filter((_, i) => assignments[i] === 1),
    categories.filter((_, i) => assignments[i] === 2),
  ]
}

interface CardPreviewProps {
  card: CardData
  hideDownload?: boolean
}

export default function CardPreview({ card, hideDownload = false }: CardPreviewProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [leftCats, centerCats, rightCats] = distributeCategories(card.categories)
  const [printing, setPrinting] = useState(false)

  const handlePrint = useCallback(async () => {
    if (!cardRef.current) return
    setPrinting(true)
    const { default: html2canvas } = await import('html2canvas')

    const canvas = await html2canvas(cardRef.current, {
      scale: 4,
      useCORS: true,
      backgroundColor: '#fffdf7',
      windowWidth: cardRef.current.scrollWidth,
      windowHeight: cardRef.current.scrollHeight,
    })

    const dataUrl = canvas.toDataURL('image/jpeg', 0.95)
    const win = window.open('', '_blank')
    if (!win) { setPrinting(false); return }
    win.document.write(`<!DOCTYPE html><html><head><title>Mahjong Card</title><style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: white; }
      img { max-width: 100%; height: auto; }
      @media print { body { margin: 0; } img { width: 100%; } @page { size: landscape; margin: 0.25in; } }
    </style></head><body>
      <img src="${dataUrl}" />
      <script>window.onload = function() { window.print(); window.onafterprint = function() { window.close(); }; }<\/script>
    </body></html>`)
    win.document.close()
    setPrinting(false)
  }, [])

  const handleDownloadPDF = useCallback(async () => {
    if (!cardRef.current) return
    const { default: html2canvas } = await import('html2canvas')
    const { jsPDF } = await import('jspdf')

    const canvas = await html2canvas(cardRef.current, {
      scale: 4,
      useCORS: true,
      backgroundColor: '#fffdf7',
      windowWidth: cardRef.current.scrollWidth,
      windowHeight: cardRef.current.scrollHeight,
    })

    // Standard landscape letter: 11" × 8.5"
    // Card fills 9" of the 11" width, height from natural aspect ratio, centered.
    const PAGE_W = 11
    const PAGE_H = 8.5
    const cardImgW = 9
    const cardImgH = cardImgW * (canvas.height / canvas.width)

    // Center on page
    const xOffset = (PAGE_W - cardImgW) / 2
    const yOffset = (PAGE_H - cardImgH) / 2

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'in',
      format: 'letter',
    })

    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', xOffset, yOffset, cardImgW, cardImgH)
    pdf.save(`cardcraft-${new Date().toISOString().slice(0, 10)}-${card.cardId}.pdf`)
  }, [card.cardId])


  const panelStyle: React.CSSProperties = {
    padding: '8px 9px',
    background: '#fffdf7',
    flex: 1,
    minWidth: 0,
  }

  return (
    <div>
      {/* Download toolbar */}
      {!hideDownload && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', marginBottom: '12px' }}>
          <button
            onClick={handlePrint}
            disabled={printing}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '7px 14px', borderRadius: '6px',
              fontWeight: '500', fontSize: '13px', color: 'white',
              background: '#111', border: '1px solid #111',
              cursor: printing ? 'wait' : 'pointer', letterSpacing: '-0.01em',
              opacity: printing ? 0.6 : 1,
            }}
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.7 }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-10 0h8v4H6v-4z" />
            </svg>
            {printing ? 'Preparing…' : 'Print'}
          </button>
          <button
            onClick={handleDownloadPDF}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '7px 14px', borderRadius: '6px',
              fontWeight: '500', fontSize: '13px', color: '#111',
              background: 'white', border: '1px solid #d4d4d4',
              cursor: 'pointer', letterSpacing: '-0.01em',
            }}
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ opacity: 0.6 }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            PDF
          </button>
        </div>
      )}

      {/* Scrollable wrapper for browser preview */}
      <div style={{ overflowX: 'auto', paddingBottom: '8px' }}>
        {/* Card — auto-height so nothing gets clipped */}
        <div
          ref={cardRef}
          style={{
            width: '1100px',
            background: '#fffdf7',
            fontFamily: 'Georgia, serif',
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid #aaa',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          }}
        >
          {/* Header */}
          <div style={{
            background: '#1a3a6b', color: 'white',
            padding: '7px 14px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexShrink: 0,
          }}>
            <div style={{ fontSize: '13px', fontWeight: 'bold', letterSpacing: '0.12em', fontFamily: 'Arial, sans-serif' }}>
              {card.year} MAHJONG CARD
            </div>
            <div style={{ fontSize: '10px', color: '#aac', fontFamily: 'Arial, sans-serif' }}>
              C = CONCEALED &nbsp;|&nbsp; X = OPEN
            </div>
            <div style={{ fontSize: '10px', color: '#aac', fontFamily: 'Arial, sans-serif' }}>
              2026 EDITION
            </div>
          </div>

          {/* Suit color key */}
          <div style={{
            background: '#eef2f8', borderBottom: '1px solid #ccd',
            padding: '4px 14px',
            display: 'flex', gap: '18px', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: '8.5px', color: '#555', fontFamily: 'Arial, sans-serif' }}>SUIT KEY:</span>
            {[
              { color: '#333', label: 'Black = any 1 suit' },
              { color: '#c41e3a', label: 'Red = suit A' },
              { color: '#1a7a1a', label: 'Green = suit B' },
              { color: '#1a3fbf', label: 'Blue = suit C' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <div style={{ width: '10px', height: '10px', background: item.color, borderRadius: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '8px', color: '#555', fontFamily: 'Arial, sans-serif' }}>{item.label}</span>
              </div>
            ))}
          </div>

          {/* Three panels — auto height */}
          <div style={{ display: 'flex', flex: 1 }}>
            <div style={{ ...panelStyle, borderRight: '1px solid #bbb' }}>
              {leftCats.map((cat, idx) => (
                <CategorySection key={cat.name} category={cat} isFirst={idx === 0} />
              ))}
            </div>
            <div style={{ ...panelStyle, borderRight: '1px solid #bbb' }}>
              {centerCats.map((cat, idx) => (
                <CategorySection key={cat.name} category={cat} isFirst={idx === 0} />
              ))}
            </div>
            <div style={{ ...panelStyle }}>
              {rightCats.map((cat, idx) => (
                <CategorySection key={cat.name} category={cat} isFirst={idx === 0} />
              ))}
            </div>
          </div>

          {/* Footer */}
          <div style={{
            background: '#1a3a6b', color: '#aac',
            textAlign: 'center', padding: '5px',
            fontSize: '8px', fontFamily: 'Arial, sans-serif',
            flexShrink: 0,
          }}>
            Mahjong CardCraft • Card ID: {card.cardId}
          </div>
        </div>
      </div>

    </div>
  )
}
