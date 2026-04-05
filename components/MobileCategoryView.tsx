'use client'

import { useState, useRef, useEffect } from 'react'
import type { Category } from '@/lib/types'
import { CategorySection } from './CardShared'

interface MobileCategoryViewProps {
  categories: Category[]
  year?: number
}

export default function MobileCategoryView({ categories, year = 2026 }: MobileCategoryViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hasScrollRight, setHasScrollRight] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const filterScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [selectedIndex])

  useEffect(() => {
    const el = filterScrollRef.current
    if (!el) return

    function checkScroll() {
      if (!el) return
      setHasScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }

    checkScroll()
    el.addEventListener('scroll', checkScroll)
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [categories])

  if (categories.length === 0) return null

  const displayCategory = categories[Math.min(selectedIndex, categories.length - 1)]

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSelectedIndex(i => (i + 1) % categories.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSelectedIndex(i => (i - 1 + categories.length) % categories.length)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSelectedIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSelectedIndex(categories.length - 1)
    }
  }

  return (
    <div style={{ background: '#fffdf7', border: '1px solid #ccd', borderRadius: '8px', overflow: 'hidden', maxWidth: '100%' }}>
      {/* Mini header */}
      <div style={{ background: '#1a3a6b', color: 'white', padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '13px', fontWeight: 'bold', letterSpacing: '0.04em' }}>
          {year} MAHJONG CARD
        </span>
        <span style={{ fontFamily: 'Arial, sans-serif', fontSize: '10px', letterSpacing: '0.04em' }}>
          C = CONCEALED | X = OPEN
        </span>
      </div>

      {/* Filter bar with scroll fade indicator */}
      <div style={{ position: 'relative', borderBottom: '1px solid #e0ddd0' }}>
        <div
          ref={filterScrollRef}
          style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}
        >
          <div
            role="tablist"
            aria-label="Mahjong categories"
            onKeyDown={handleKeyDown}
            style={{ display: 'flex', gap: '6px', padding: '10px 16px', whiteSpace: 'nowrap' }}
          >
            {categories.map((cat, i) => {
              const isActive = i === selectedIndex
              return (
                <button
                  key={cat.name}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="mobile-category-panel"
                  id={`mobile-tab-${i}`}
                  onClick={() => setSelectedIndex(i)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontFamily: 'Arial, sans-serif',
                    fontWeight: isActive ? '700' : '400',
                    background: isActive ? '#1a3a6b' : 'white',
                    color: isActive ? 'white' : '#1a3a6b',
                    border: '1px solid #1a3a6b',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right-edge fade + chevron when more buttons are off-screen */}
        {hasScrollRight && (
          <div style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '48px',
            background: 'linear-gradient(to right, transparent, #fffdf7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            paddingRight: '6px',
            pointerEvents: 'none',
          }}>
            <span style={{ fontSize: '14px', color: '#1a3a6b', opacity: 0.7 }}>›</span>
          </div>
        )}
      </div>

      {/* Category content */}
      <div
        role="tabpanel"
        id="mobile-category-panel"
        aria-labelledby={`mobile-tab-${selectedIndex}`}
        ref={contentRef}
        style={{ padding: '12px 16px', overflowY: 'auto', maxHeight: '70vh' }}
      >
        <CategorySection category={displayCategory} isFirst />
      </div>
    </div>
  )
}
