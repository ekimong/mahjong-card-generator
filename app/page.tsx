'use client'

import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import type { CardData, Category, GenerationStatus } from '@/lib/types'

const CardPreview = dynamic(() => import('@/components/CardPreview'), { ssr: false })
const MobileCategoryView = dynamic(() => import('@/components/MobileCategoryView'), { ssr: false })

const CATEGORY_ORDER = ['2025', '2468', 'Any Like Numbers', 'Quints', 'Consecutive Run', '13579', 'Winds & Dragons', '369', 'Singles & Pairs']

// Teal from the image
const TEAL = '#2e7d8c'
const TEAL_DARK = '#1f5f6b'
const TEAL_EDGE = '#174f5a'

// Ivory face tile colors
const IVORY_TOP = 'linear-gradient(170deg, #fdf8ee 0%, #f4ecd6 100%)'
const IVORY_EDGE = '#c8b98a'

interface TileConfig {
  kind: 'ivory' | 'teal'
  // ivory tile content
  topChar?: string
  topColor?: string
  dots?: number          // draw N dots for circle tiles
  stripes?: number       // draw N bamboo stripes
  rotate: number
  label: string
}

const SHOWCASE_TILES: TileConfig[] = [
  { kind: 'ivory', topChar: '中', topColor: '#c0392b',             rotate: -4, label: 'Red Dragon'    },
  { kind: 'teal',                                                   rotate:  3, label: 'Teal tile'     },
  { kind: 'ivory', topChar: '5', topColor: '#2e7d8c', dots: 5,     rotate: -3, label: '5 of Circles'  },
  { kind: 'ivory', topChar: 'W', topColor: '#2c3e50',              rotate:  5, label: 'West Wind'     },
  { kind: 'teal',                                                   rotate: -2, label: 'Teal tile'     },
  { kind: 'ivory', topChar: '發', topColor: '#1a6b3a',             rotate:  2, label: 'Green Dragon'  },
  { kind: 'ivory', topChar: '8', topColor: '#c0392b', stripes: 8,  rotate: -5, label: '8 of Bamboo'   },
  { kind: 'teal',                                                   rotate:  4, label: 'Teal tile'     },
  { kind: 'ivory', topChar: 'E', topColor: '#2c3e50',              rotate: -2, label: 'East Wind'     },
]

function Dots({ count }: { count: number }) {
  // Arrange dots in a grid pattern like real circle tiles
  const positions: [number, number][] = count === 1
    ? [[50, 50]]
    : count === 2
    ? [[50, 28], [50, 72]]
    : count === 3
    ? [[50, 22], [50, 50], [50, 78]]
    : count === 4
    ? [[28, 28], [72, 28], [28, 72], [72, 72]]
    : count === 5
    ? [[28, 22], [72, 22], [50, 50], [28, 78], [72, 78]]
    : count === 6
    ? [[28, 18], [72, 18], [28, 50], [72, 50], [28, 82], [72, 82]]
    : count === 7
    ? [[28, 16], [72, 16], [28, 46], [72, 46], [28, 76], [72, 76], [50, 90]]
    : count === 8
    ? [[25, 15], [50, 15], [75, 15], [25, 50], [75, 50], [25, 82], [50, 82], [75, 82]]
    : [[25, 15], [50, 15], [75, 15], [25, 47], [50, 47], [75, 47], [25, 79], [50, 79], [75, 79]]

  return (
    <svg viewBox="0 0 100 100" width="30" height="30" style={{ position: 'absolute' }}>
      {positions.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={9} fill="none" stroke="#2e7d8c" strokeWidth="3" />
      ))}
    </svg>
  )
}

function Stripes({ count }: { count: number }) {
  const num = Math.min(count, 9)
  return (
    <div style={{
      position: 'absolute',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      gap: '2px', height: '42px', width: '28px',
    }}>
      {Array.from({ length: num }).map((_, i) => (
        <div key={i} style={{
          height: '3px', borderRadius: '2px',
          background: i % 2 === 0 ? '#2d6a35' : '#888',
          flexShrink: 0,
        }} />
      ))}
    </div>
  )
}

function Tile({ tile }: { tile: TileConfig }) {
  const isTeal = tile.kind === 'teal'

  return (
    <div
      title={tile.label}
      style={{
        width: '52px', height: '70px',
        background: isTeal
          ? `linear-gradient(170deg, ${TEAL} 0%, ${TEAL_DARK} 100%)`
          : IVORY_TOP,
        borderRadius: '7px',
        transform: `rotate(${tile.rotate}deg)`,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        cursor: 'default', userSelect: 'none',
        position: 'relative',
        // Physical tile depth: bottom edge + drop shadow
        boxShadow: isTeal
          ? `0 5px 0 ${TEAL_EDGE}, 0 7px 16px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.15)`
          : `0 5px 0 ${IVORY_EDGE}, 0 7px 16px rgba(0,0,0,0.22), 0 2px 4px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.9)`,
        border: isTeal ? 'none' : '1px solid #ddd0b0',
      }}
    >
      {/* Inner frame on ivory tiles */}
      {!isTeal && (
        <div style={{
          position: 'absolute', inset: '4px',
          border: '1px solid #e0d4b0',
          borderRadius: '4px', pointerEvents: 'none',
        }} />
      )}

      {tile.dots ? (
        <Dots count={tile.dots} />
      ) : tile.stripes ? (
        <>
          <Stripes count={tile.stripes} />
          <span style={{
            position: 'absolute', bottom: '7px',
            fontSize: '9px', fontWeight: '700',
            color: '#2d6a35', fontFamily: 'Arial, sans-serif',
          }}>{tile.topChar}</span>
        </>
      ) : tile.topChar ? (
        <span style={{
          fontSize: isTeal ? '24px' : '28px',
          lineHeight: 1,
          color: isTeal ? 'rgba(255,255,255,0.9)' : tile.topColor,
          fontFamily: 'Georgia, serif',
          fontWeight: '700',
          textShadow: isTeal ? '0 1px 4px rgba(0,0,0,0.4)' : 'none',
          zIndex: 1,
        }}>
          {tile.topChar}
        </span>
      ) : null}
    </div>
  )
}

function TileShowcase() {
  return (
    <div className="tile-showcase">
      {SHOWCASE_TILES.map((tile, i) => <Tile key={i} tile={tile} />)}
    </div>
  )
}

function ProgressBar({ completed, total, categoryNames, doneNames }: {
  completed: number
  total: number
  categoryNames: string[]
  doneNames: Set<string>
}) {
  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', padding: '48px 16px' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p style={{ fontSize: '13px', color: '#888', margin: '0 0 6px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Generating
        </p>
        <p style={{ fontSize: '28px', fontWeight: '300', color: '#111', margin: 0 }}>
          {completed} <span style={{ color: '#bbb' }}>/</span> {total}
        </p>
      </div>

      <div style={{ background: '#f0f0f0', borderRadius: '2px', height: '2px', marginBottom: '28px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          background: '#111',
          width: `${total > 0 ? (completed / total) * 100 : 0}%`,
          transition: 'width 0.4s ease',
        }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {categoryNames.map(name => {
          const done = doneNames.has(name)
          return (
            <div key={name} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 14px',
              border: `1px solid ${done ? '#d4d4d4' : '#ebebeb'}`,
              borderRadius: '6px',
              transition: 'all 0.2s ease',
              background: done ? '#fafafa' : 'white',
            }}>
              <span style={{ fontSize: '13px', color: done ? '#111' : '#aaa', fontWeight: done ? '500' : '400' }}>
                {name}
              </span>
              <span style={{ fontSize: '12px', color: done ? '#111' : '#ddd' }}>
                {done ? '✓' : '·'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Home() {
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [card, setCard] = useState<CardData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [partialCategories, setPartialCategories] = useState<Category[]>([])
  const [totalCategories, setTotalCategories] = useState(0)
  const [allCategoryNames, setAllCategoryNames] = useState<string[]>([])
  const [doneNames, setDoneNames] = useState<Set<string>>(new Set())
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('mobile')

  const generateCard = useCallback(async () => {
    setStatus('generating')
    setError(null)
    setCard(null)
    setPartialCategories([])
    setDoneNames(new Set())
    setViewMode('mobile')

    try {
      const res = await fetch('/api/generate', { method: 'POST' })
      if (!res.ok || !res.body) throw new Error('Server error')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let cardId = ''
      const accumulated: Category[] = []

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          try {
            const event = JSON.parse(line.slice(6))

            if (event.type === 'start') {
              setTotalCategories(event.total)
              setAllCategoryNames(event.categoryNames ?? CATEGORY_ORDER)

            } else if (event.type === 'category') {
              accumulated.push(event.category)
              const sorted = [...accumulated].sort(
                (a, b) => CATEGORY_ORDER.indexOf(a.name) - CATEGORY_ORDER.indexOf(b.name)
              )
              setPartialCategories(sorted)
              setDoneNames(prev => new Set([...prev, event.category.name]))

            } else if (event.type === 'complete') {
              cardId = event.cardId

            } else if (event.type === 'error') {
              throw new Error(event.error)
            }
          } catch (parseErr) {
            if (parseErr instanceof SyntaxError) continue
            throw parseErr
          }
        }
      }

      if (accumulated.length === 0) throw new Error('No categories were generated')

      const sorted = [...accumulated].sort(
        (a, b) => CATEGORY_ORDER.indexOf(a.name) - CATEGORY_ORDER.indexOf(b.name)
      )

      setCard({
        year: 2026,
        categories: sorted,
        generatedAt: new Date().toISOString(),
        cardId,
      })
      setStatus('complete')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setStatus('error')
    }
  }, [])

  const totalHandCount = card
    ? card.categories.reduce((sum, cat) => sum + cat.hands.reduce((s, h) => s + h.entries.length, 0), 0)
    : 0

  return (
    <div style={{ minHeight: '100vh', background: '#fff', color: '#111' }}>
      {/* Header */}
      <header className="page-header">
        <button
          onClick={() => { setStatus('idle'); setCard(null); setError(null) }}
          style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '-0.01em', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#111' }}
        >
          Mahjong CardCraft
        </button>
        <span style={{ fontSize: '12px', color: '#aaa' }}>American Mahjong</span>
      </header>

      <main className="page-main">

        {/* Idle or error state */}
        {(status === 'idle' || status === 'error') && (
          <div>
            {/* Hero */}
            <div style={{ maxWidth: '640px', margin: '0 auto', padding: '40px 0 56px', textAlign: 'center' }}>
              <TileShowcase />
              <h1 className="hero-title">
                Mahjong CardCraft
              </h1>
              <p style={{ fontSize: '14px', color: '#666', margin: '0 0 40px', lineHeight: '1.6', fontWeight: '300' }}>
                Generate a complete American Mahjong card with original hands across all 8 categories.
              </p>

              {status === 'error' && error && (
                <div style={{ margin: '0 0 28px', padding: '14px 18px', border: '1px solid #fca5a5', borderRadius: '8px', background: '#fff5f5', textAlign: 'left' }}>
                  <p style={{ color: '#b91c1c', fontSize: '13px', margin: 0 }}>{error}</p>
                </div>
              )}

              <button
                onClick={generateCard}
                style={{
                  display: 'inline-block',
                  padding: '13px 36px',
                  borderRadius: '8px',
                  fontWeight: '500', fontSize: '15px', color: 'white',
                  background: '#111',
                  border: 'none', cursor: 'pointer',
                  letterSpacing: '-0.01em',
                }}
              >
                Generate Card
              </button>
            </div>

          </div>
        )}

        {/* Generating state */}
        {status === 'generating' && (
          <div>
            <ProgressBar
              completed={doneNames.size}
              total={totalCategories || 8}
              categoryNames={allCategoryNames.length > 0 ? allCategoryNames : CATEGORY_ORDER}
              doneNames={doneNames}
            />
            {partialCategories.length > 0 && (
              <div style={{ marginTop: '16px', opacity: 0.75 }}>
                <p style={{ textAlign: 'center', fontSize: '12px', color: '#bbb', marginBottom: '16px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Preview
                </p>
                <CardPreview
                  card={{
                    year: 2026,
                    categories: partialCategories,
                    generatedAt: new Date().toISOString(),
                    cardId: 'preview',
                  }}
                  hideDownload
                />
              </div>
            )}
          </div>
        )}

        {/* Complete state */}
        {status === 'complete' && card && (
          <div>
            <div className="complete-header">
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '400', color: '#111', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                  Mahjong CardCraft
                </h2>
                <p style={{ fontSize: '13px', color: '#aaa', margin: 0 }}>
                  {totalHandCount} hands · {card.categories.length} categories
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="view-toggle" style={{ display: 'flex', gap: '4px', border: '1px solid #1a3a6b', borderRadius: '6px', overflow: 'hidden' }}>
                  {(['mobile', 'desktop'] as const).map(mode => (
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
                <button
                  onClick={generateCard}
                  style={{
                    padding: '8px 18px', borderRadius: '6px', fontSize: '13px', fontWeight: '500',
                    background: 'white', color: '#111',
                    border: '1px solid #d4d4d4', cursor: 'pointer',
                  }}
                >
                  Regenerate
                </button>
              </div>
            </div>
            {viewMode === 'desktop' ? (
              <CardPreview card={card} />
            ) : (
              <MobileCategoryView categories={card.categories} year={card.year} />
            )}
          </div>
        )}
      </main>

      <footer className="page-footer">
        <p style={{ margin: 0, fontSize: '12px', color: '#ccc' }}>Mahjong CardCraft</p>
      </footer>
    </div>
  )
}
