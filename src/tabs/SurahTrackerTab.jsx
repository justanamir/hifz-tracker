import { useState } from 'react'
import { theme } from '../utils/theme'
import { StarRating, RingBadge } from '../components/UI'
import { SURAH_DATA } from '../data/quranData'

const FILTERS = [
  { key: 'all',    label: 'All' },
  { key: 'active', label: 'In Progress' },
  { key: 'ring1',  label: 'Ring 1' },
  { key: 'ring2',  label: 'Ring 2' },
  { key: 'ring3',  label: 'Ring 3' },
  { key: 'none',   label: 'Not Started' },
]

function filterList(surahList, filter) {
  switch (filter) {
    case 'active': return surahList.filter(({ progress: p }) => p?.ring > 0)
    case 'ring1':  return surahList.filter(({ progress: p }) => p?.ring === 1)
    case 'ring2':  return surahList.filter(({ progress: p }) => p?.ring === 2)
    case 'ring3':  return surahList.filter(({ progress: p }) => p?.ring === 3)
    case 'none':   return surahList.filter(({ progress: p }) => !p?.ring)
    default:       return surahList
  }
}

function SurahCard({ surah, progress, onClick }) {
  const [hovered, setHovered] = useState(false)
  const ring = progress?.ring || 0
  const mastery = progress?.mastery || 0
  const ringInfo = theme.rings[ring]

  const memorizedFrom = progress?.memorizedFrom
  const memorizedTo = progress?.memorizedTo
  const progressPct = memorizedTo ? Math.round((memorizedTo / surah.totalAyahs) * 100) : 0
  const hasProgress = memorizedTo != null && memorizedTo > 0

  const quranUrl = memorizedFrom
    ? `${surah.quranComUrl}/${memorizedFrom}`
    : surah.quranComUrl

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? theme.colors.bgCardHover : theme.colors.bgCard,
        border: `1px solid ${ring > 0 ? ringInfo.color + '55' : theme.colors.border}`,
        borderRadius: '10px',
        padding: '14px 16px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        transform: hovered ? 'translateY(-1px)' : 'none',
        boxShadow: hovered && ring > 0
          ? `0 4px 16px ${ringInfo.color}22`
          : hovered
          ? '0 3px 10px rgba(0,0,0,0.4)'
          : 'none',
      }}
    >
      {/* Top row: number + name + Arabic + ring badge */}
      <div
        onClick={onClick}
        style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <span style={{
          fontFamily: theme.fonts.heading,
          fontSize: '15px',
          fontWeight: 700,
          color: ring > 0 ? ringInfo.color : theme.colors.textFaint,
          minWidth: '28px',
          lineHeight: 1,
        }}>
          {surah.number}
        </span>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: '14px',
            fontFamily: theme.fonts.body,
            color: theme.colors.text,
            fontWeight: ring > 0 ? 600 : 400,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {surah.name}
          </div>
          {mastery > 0 && (
            <div style={{ marginTop: '3px' }}>
              <StarRating value={mastery} readonly size={12} />
            </div>
          )}
        </div>

        <div style={{
          fontFamily: theme.fonts.arabic,
          fontSize: '18px',
          color: ring > 0 ? theme.colors.gold : theme.colors.textMuted,
          direction: 'rtl',
          lineHeight: 1.4,
          flexShrink: 0,
        }}>
          {surah.arabicName}
        </div>

        {ring > 0 && (
          <div style={{ flexShrink: 0 }}>
            <RingBadge ring={ring} />
          </div>
        )}
      </div>

      {/* Progress row */}
      {hasProgress && (
        <div onClick={onClick}>
          <div style={{
            fontSize: '11px',
            color: theme.colors.textMuted,
            marginBottom: '5px',
          }}>
            Ayah {memorizedFrom || 1} → {memorizedTo} of {surah.totalAyahs}
          </div>
          <div style={{
            height: '4px',
            background: theme.colors.bgDeep,
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${progressPct}%`,
              background: ring > 0 ? ringInfo.color : theme.colors.gold,
              borderRadius: '2px',
              transition: 'width 0.3s',
            }} />
          </div>
        </div>
      )}

      {/* Quran.com button */}
      <a
        href={quranUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={e => e.stopPropagation()}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          alignSelf: 'flex-start',
          fontSize: '11px',
          color: theme.colors.goldDim,
          textDecoration: 'none',
          border: `1px solid ${theme.colors.goldDim}44`,
          borderRadius: '4px',
          padding: '3px 9px',
          transition: 'border-color 0.15s',
        }}
      >
        ▶ Open Quran.com
      </a>
    </div>
  )
}

// Group surahs by juzStart, returning [{juz, surahs}]
function groupByJuz(surahList) {
  const map = new Map()
  for (const item of surahList) {
    const juz = item.surah.juzStart
    if (!map.has(juz)) map.set(juz, [])
    map.get(juz).push(item)
  }
  return Array.from(map.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([juz, items]) => ({ juz, items }))
}

export default function SurahTrackerTab({ state, onOpenSurah }) {
  const [filter, setFilter] = useState('all')

  const surahWithProgress = SURAH_DATA.map(surah => ({
    surah,
    progress: state.surahProgress.find(s => s.surahNumber === surah.number),
  }))

  const filtered = filterList(surahWithProgress, filter)

  const counts = {
    all:    surahWithProgress.length,
    active: surahWithProgress.filter(({ progress: p }) => p?.ring > 0).length,
    ring1:  surahWithProgress.filter(({ progress: p }) => p?.ring === 1).length,
    ring2:  surahWithProgress.filter(({ progress: p }) => p?.ring === 2).length,
    ring3:  surahWithProgress.filter(({ progress: p }) => p?.ring === 3).length,
    none:   surahWithProgress.filter(({ progress: p }) => !p?.ring).length,
  }

  const groups = groupByJuz(filtered)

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
          SURAH TRACKER
        </h2>
        <p style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
          Tap any surah to set your ring, mastery, and track ayah progress.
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
              {f.label} ({counts[f.key]})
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

      {/* Grouped list */}
      {filtered.length === 0 ? (
        <div style={{
          color: theme.colors.textMuted,
          textAlign: 'center',
          padding: '48px 0',
          fontSize: '15px',
        }}>
          No surahs match this filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {groups.map(({ juz, items }) => (
            <div key={juz}>
              {/* Juz header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '12px',
              }}>
                <div style={{
                  fontFamily: theme.fonts.heading,
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  color: theme.colors.goldDim,
                  textTransform: 'uppercase',
                }}>
                  Juz {juz}
                </div>
                <div style={{
                  flex: 1,
                  height: '1px',
                  background: theme.colors.border,
                }} />
                <div style={{
                  fontSize: '11px',
                  color: theme.colors.textFaint,
                }}>
                  {items.length} surah{items.length !== 1 ? 's' : ''}
                </div>
              </div>

              {/* Surah cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '10px',
              }}>
                {items.map(({ surah, progress }) => (
                  <SurahCard
                    key={surah.number}
                    surah={surah}
                    progress={progress}
                    onClick={() => onOpenSurah(surah.number)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
