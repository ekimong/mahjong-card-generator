'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import type { RepositoryCard } from '@/lib/types'
import { CARD_REPOSITORY } from '@/lib/cardRepository'

const CardPreview = dynamic(() => import('@/components/CardPreview'), { ssr: false })
const MobileCategoryView = dynamic(() => import('@/components/MobileCategoryView'), { ssr: false })

function CardTile({ card, onClick }: { card: RepositoryCard; onClick: () => void }) {
  const totalHands = card.categories.reduce(
    (sum, cat) => sum + cat.hands.reduce((s, h) => s + h.entries.length, 0),
    0
  )

  return (
    <button
      onClick={onClick}
      style={{
        background: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '10px',
        overflow: 'hidden',
        textAlign: 'left',
        cursor: 'pointer',
        padding: 0,
        width: '100%',
        transition: 'box-shadow 0.15s ease, transform 0.15s ease',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.12)'
        ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'
        ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
      }}
    >
      {/* Card header */}
      <div style={{
        background: '#1a3a6b',
        color: 'white',
        padding: '14px 18px',
        fontFamily: 'Arial, sans-serif',
        fontWeight: 'bold',
        fontSize: '15px',
        letterSpacing: '0.04em',
      }}>
        {card.name}
      </div>

      {/* Card body */}
      <div style={{ padding: '14px 18px' }}>
        <p style={{
          margin: '0 0 12px',
          fontSize: '13px',
          color: '#555',
          fontFamily: 'Arial, sans-serif',
          lineHeight: '1.5',
        }}>
          {card.description}
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          color: '#999',
          fontFamily: 'Arial, sans-serif',
          borderTop: '1px solid #f0f0f0',
          paddingTop: '10px',
          marginTop: '4px',
        }}>
          <span>{card.categories.length} categories · {totalHands} hands</span>
          <span>{card.createdBy} · {card.createdOn}</span>
        </div>
      </div>
    </button>
  )
}

function CardPicker({ onSelect }: { onSelect: (card: RepositoryCard) => void }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 32px 64px' }}>
      <h1 style={{
        fontSize: '32px',
        fontWeight: '300',
        letterSpacing: '-0.02em',
        color: '#111',
        margin: '0 0 8px',
      }}>
        Card Library
      </h1>
      <p style={{ fontSize: '14px', color: '#888', margin: '0 0 36px', fontFamily: 'Arial, sans-serif' }}>
        Select a card to view
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
      }}>
        {CARD_REPOSITORY.map(card => (
          <CardTile key={card.id} card={card} onClick={() => onSelect(card)} />
        ))}
      </div>
    </div>
  )
}

function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = () => {
    if (value.toLowerCase() === 'cards') {
      onUnlock()
    } else {
      setError(true)
      setValue('')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
    }}>
      <h1 style={{ fontSize: '24px', fontWeight: '300', letterSpacing: '-0.02em', color: '#111', margin: '0 0 8px' }}>
        Mahjong CardCraft
      </h1>
      <p style={{ fontSize: '13px', color: '#aaa', margin: '0 0 32px' }}>Enter the password to continue</p>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '260px' }}>
        <input
          type="password"
          value={value}
          onChange={e => { setValue(e.target.value); setError(false) }}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="Password"
          autoFocus
          style={{
            width: '100%',
            padding: '10px 14px',
            fontSize: '14px',
            border: error ? '1px solid #d9534f' : '1px solid #d4d4d4',
            borderRadius: '6px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        {error && (
          <p style={{ margin: 0, fontSize: '12px', color: '#d9534f' }}>Incorrect password. Try again.</p>
        )}
        <button
          onClick={submit}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '14px',
            fontWeight: '500',
            background: '#1a3a6b',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Enter
        </button>
      </div>
    </div>
  )
}

export default function Home() {
  const [authenticated, setAuthenticated] = useState(false)
  const [card, setCard] = useState<RepositoryCard | null>(null)
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile')

  const totalHandCount = card
    ? card.categories.reduce((sum, cat) => sum + cat.hands.reduce((s, h) => s + h.entries.length, 0), 0)
    : 0

  if (!authenticated) {
    return <PasswordGate onUnlock={() => setAuthenticated(true)} />
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fff', color: '#111' }}>
      {/* Header */}
      <header style={{ padding: '24px 32px', borderBottom: '1px solid #ebebeb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => setCard(null)}
          style={{ fontSize: '15px', fontWeight: '600', letterSpacing: '-0.01em', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#111' }}
        >
          Mahjong CardCraft
        </button>
        <span style={{ fontSize: '12px', color: '#aaa' }}>American Mahjong</span>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px 64px' }}>

        {/* Card picker */}
        {!card && (
          <CardPicker onSelect={c => { setCard(c); setViewMode('mobile') }} />
        )}

        {/* Card viewer */}
        {card && (
          <div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              flexWrap: 'wrap', gap: '12px',
              padding: '32px 0 20px', borderBottom: '1px solid #ebebeb', marginBottom: '24px',
            }}>
              <div>
                <h2 style={{ fontSize: '20px', fontWeight: '400', color: '#111', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                  {card.name}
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
                  onClick={() => setCard(null)}
                  style={{
                    padding: '8px 18px', borderRadius: '6px', fontSize: '13px', fontWeight: '500',
                    background: 'white', color: '#111',
                    border: '1px solid #d4d4d4', cursor: 'pointer',
                  }}
                >
                  ← Back
                </button>
              </div>
            </div>

            {viewMode === 'desktop' ? (
              <CardPreview card={card} />
            ) : (
              <MobileCategoryView categories={card.categories} year={2025} />
            )}
          </div>
        )}
      </main>

      <footer style={{ borderTop: '1px solid #ebebeb', padding: '20px 32px', textAlign: 'center' }}>
        <p style={{ margin: 0, fontSize: '12px', color: '#ccc' }}>Mahjong CardCraft</p>
      </footer>
    </div>
  )
}
