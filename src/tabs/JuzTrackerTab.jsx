import { useState } from 'react'
import { theme } from '../utils/theme'
import { StarRating, RingBadge, IslamicStar } from '../components/UI'
import { JUZ_DATA } from '../data/quranData'

const FILTERS = [
  { key: 'all',    label: 'All (30)' },
  { key: 'active', label: 'In Progress' },
  { key: 'ring1',  label: 'Ring 1' },
  { key: 'ring2',  label: 'Ring 2' },
  { key: 'ring3',  label: 'Ring 3' },
  { key: 'none',   label: 'Not Started' },
]

function filterProgress(juzList, filter) {
  switch (filter) {
    case 'active': return juzList.filter(({ progress: p }) => p?.stars > 0)
    case 'ring1':  return juzList.filter(({ progress: p }) => p?.ring === 1)
    case 'ring2':  return juzList.filter(({ progress: p }) => p?.ring === 2)
    case 'ring3':  return juzList.filter(({ progress: p }) => p?.ring === 3)
    case 'none':   return juzList.filter(({ progress: p }) => !p?.stars)
    default:       return juzList
  }
}

function JuzCard({ juz, progress, onClick }) {
  const [hovered, setHovered] = useState(false)
  const ring = progress?.ring || 0
  const stars = progress?.stars || 0
  const ringInfo = theme.rings[ring]

  const isStarted = stars > 0
  const ringAccent = ring > 0 ? ringInfo.color : null

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? theme.colors.bgCardHover : theme.colors.bgCard,
        border: `1px solid ${ring > 0 ? ringInfo.color + '55' : theme.colors.border}`,
        borderRadius: '10px',
        padding: '14px 12px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        position: 'relative',
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: hovered && ring > 0
          ? `0 6px 20px ${ringInfo.color}22`
          : hovered
          ? '0 4px 12px rgba(0,0,0,0.4)'
          : 'none',
      }}
    >
      {/* Juz number + ring indicator */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{
          fontFamily: theme.fonts.heading,
          fontSize: '20px',
          fontWeight: 700,
          color: isStarted ? ringAccent || theme.colors.gold : theme.colors.textFaint,
          lineHeight: 1,
        }}>
          {juz.number}
        </span>
        {ring > 0 && (
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: ringInfo.color,
            boxShadow: `0 0 6px ${ringInfo.color}88`,
          }} />
        )}
      </div>

      {/* Arabic name */}
      <div style={{
        fontFamily: theme.fonts.arabic,
        fontSize: '18px',
        color: isStarted ? theme.colors.text : theme.colors.textMuted,
        direction: 'rtl',
        lineHeight: 1.3,
        textAlign: 'center',
        minHeight: '26px',
      }}>
        {juz.nameArabic}
      </div>

      {/* English transliteration */}
      <div style={{
        fontSize: '10px',
        color: theme.colors.textMuted,
        fontStyle: 'italic',
        textAlign: 'center',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {juz.nameEnglish}
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <StarRating value={stars} readonly size={14} />
      </div>

      {/* Ring badge */}
      {ring > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <RingBadge ring={ring} />
        </div>
      )}

      {/* Start range */}
      <div style={{
        fontSize: '10px',
        color: theme.colors.textFaint,
        textAlign: 'center',
      }}>
        {juz.start}
      </div>
    </div>
  )
}

export default function JuzTrackerTab({ state, onOpenJuz }) {
  const [filter, setFilter] = useState('all')

  const juzWithProgress = JUZ_DATA.map(juz => ({
    juz,
    progress: state.juzProgress.find(j => j.juzNumber === juz.number),
  }))

  const filtered = filterProgress(
    juzWithProgress,
    filter
  )

  // Label counts for filter buttons
  const counts = {
    all: 30,
    active: juzWithProgress.filter(({ progress: p }) => p?.stars > 0).length,
    ring1: juzWithProgress.filter(({ progress: p }) => p?.ring === 1).length,
    ring2: juzWithProgress.filter(({ progress: p }) => p?.ring === 2).length,
    ring3: juzWithProgress.filter(({ progress: p }) => p?.ring === 3).length,
    none: juzWithProgress.filter(({ progress: p }) => !p?.stars).length,
  }

  return (
    <div style={{ padding: '24px 20px', maxWidth: '1000px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{
          fontFamily: theme.fonts.heading,
          fontSize: '20px',
          color: theme.colors.gold,
          letterSpacing: '0.08em',
          marginBottom: '6px',
        }}>
          JUZ TRACKER
        </h2>
        <p style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
          Click any Juz to view details, set mastery stars, and assign a revision ring.
        </p>
      </div>

      {/* Filter bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '20px',
        paddingBottom: '16px',
        borderBottom: `1px solid ${theme.colors.border}`,
      }}>
        {FILTERS.map(f => {
          const active = filter === f.key
          const ringColor = f.key.startsWith('ring')
            ? theme.rings[Number(f.key.slice(-1))].color
            : null
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                background: active
                  ? (ringColor ? ringColor + '22' : theme.colors.goldFaint)
                  : 'transparent',
                border: `1px solid ${active ? (ringColor || theme.colors.gold) : theme.colors.border}`,
                borderRadius: '20px',
                padding: '5px 14px',
                cursor: 'pointer',
                color: active ? (ringColor || theme.colors.gold) : theme.colors.textMuted,
                fontFamily: theme.fonts.body,
                fontSize: '12px',
                fontWeight: active ? 600 : 400,
                transition: 'all 0.15s',
              }}
            >
              {f.label.split(' ')[0]} {counts[f.key] !== undefined ? `(${counts[f.key]})` : ''}
            </button>
          )
        })}
      </div>

      {/* Ring legend */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '20px',
        fontSize: '12px',
        color: theme.colors.textMuted,
      }}>
        {[1, 2, 3].map(r => (
          <span key={r} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: theme.rings[r].color, display: 'inline-block', flexShrink: 0,
            }} />
            Ring {r} — {theme.rings[r].desc}
          </span>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{
          color: theme.colors.textMuted,
          textAlign: 'center',
          padding: '48px 0',
          fontSize: '15px',
        }}>
          No Juz match this filter.
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
          gap: '12px',
        }}>
          {filtered.map(({ juz, progress }) => (
            <JuzCard
              key={juz.number}
              juz={juz}
              progress={progress}
              onClick={() => onOpenJuz(juz.number)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
