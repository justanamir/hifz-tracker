import { theme } from '../utils/theme'
import { StatCard, ProgressBar, RingBadge, Button, IslamicStar } from '../components/UI'
import { SURAH_DATA } from '../data/quranData'

function formatDate(isoStr) {
  if (!isoStr) return '—'
  return new Date(isoStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function sessionTypeLabel(type) {
  const map = {
    memorize: 'New Memorization',
    sabaq: 'Sabaq',
    sabaqi: 'Sabaqi',
    manzil: 'Manzil',
    test: 'Self-Test',
  }
  return map[type] || type
}

function surahLabel(surahNumbers) {
  if (!surahNumbers || surahNumbers.length === 0) return 'General'
  if (surahNumbers.length <= 3) {
    return surahNumbers.map(n => {
      const s = SURAH_DATA.find(s => s.number === n)
      return s ? `${n}. ${s.name}` : `Surah ${n}`
    }).join(', ')
  }
  const first = SURAH_DATA.find(s => s.number === surahNumbers[0])
  return `${first ? first.name : `Surah ${surahNumbers[0]}`} +${surahNumbers.length - 1} more`
}

function SessionRow({ session }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'auto 1fr auto',
      gap: '12px',
      alignItems: 'start',
      padding: '12px 0',
      borderBottom: `1px solid ${theme.colors.border}`,
    }}>
      {/* Type pill */}
      <span style={{
        padding: '3px 9px',
        borderRadius: '4px',
        background: theme.colors.goldFaint,
        color: theme.colors.gold,
        fontSize: '11px',
        fontFamily: theme.fonts.body,
        whiteSpace: 'nowrap',
        fontWeight: 600,
        letterSpacing: '0.04em',
      }}>
        {sessionTypeLabel(session.type)}
      </span>

      {/* Middle info */}
      <div>
        <div style={{ color: theme.colors.text, fontSize: '13px' }}>
          {surahLabel(session.surahNumbers)}
        </div>
        {session.notes && (
          <div style={{ color: theme.colors.textMuted, fontSize: '12px', marginTop: '2px' }}>
            {session.notes}
          </div>
        )}
      </div>

      {/* Right: duration + quality + date */}
      <div style={{ textAlign: 'right', fontSize: '12px', color: theme.colors.textMuted }}>
        <div>{session.duration} min</div>
        <div>{'★'.repeat(session.quality || 0)}</div>
        <div style={{ fontSize: '11px', marginTop: '2px' }}>{formatDate(session.date)}</div>
      </div>
    </div>
  )
}

export default function DashboardTab({ state, stats, onLogSession }) {
  const { sessions, streak } = state

  const ringData = [
    { ring: 1, count: stats.ring1Count, label: 'New', color: theme.colors.ring1 },
    { ring: 2, count: stats.ring2Count, label: 'Consolidating', color: theme.colors.ring2 },
    { ring: 3, count: stats.ring3Count, label: 'Established', color: theme.colors.ring3 },
  ]

  return (
    <div style={{ padding: '24px 20px', maxWidth: '900px', margin: '0 auto' }}>

      {/* Bismillah header */}
      <div style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{
          fontFamily: theme.fonts.arabic,
          fontSize: '28px',
          color: theme.colors.gold,
          direction: 'rtl',
          marginBottom: '4px',
        }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </div>
        <div style={{ color: theme.colors.textMuted, fontSize: '13px', fontStyle: 'italic' }}>
          In the name of Allah, the Most Gracious, the Most Merciful
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <StatCard
          label="Surahs Active"
          value={`${stats.totalActive}/114`}
          sub={`${stats.completionPct}% Ring 3`}
          icon="📖"
        />
        <StatCard
          label="Ring 3 Mastered"
          value={stats.totalMastered}
          sub="Established surahs"
          icon="⭐"
        />
        <StatCard
          label="Day Streak"
          value={streak}
          sub={streak >= 7 ? '🔥 Keep going!' : 'Days consecutive'}
          icon="🌙"
          accent={streak >= 7 ? theme.colors.ring1 : undefined}
        />
        <StatCard
          label="Total Sessions"
          value={state.totalSessions}
          sub={`${stats.sessionsToday} today`}
          icon="📝"
        />
      </div>

      {/* Overall progress bar */}
      <div style={{
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        padding: '18px 20px',
        marginBottom: '24px',
      }}>
        <div style={{
          fontFamily: theme.fonts.heading,
          fontSize: '14px',
          color: theme.colors.gold,
          marginBottom: '12px',
          letterSpacing: '0.06em',
        }}>
          OVERALL PROGRESS
        </div>
        <ProgressBar
          value={stats.ring3Count}
          max={114}
          label={`${stats.ring3Count} of 114 surahs in Ring 3`}
          height={10}
        />
      </div>

      {/* 3-Ring summary */}
      <div style={{
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        padding: '18px 20px',
        marginBottom: '24px',
      }}>
        <div style={{
          fontFamily: theme.fonts.heading,
          fontSize: '14px',
          color: theme.colors.gold,
          marginBottom: '14px',
          letterSpacing: '0.06em',
        }}>
          3-RING REVISION STATUS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {ringData.map(r => (
            <div key={r.ring} style={{
              textAlign: 'center',
              padding: '16px 8px',
              background: theme.colors.bgDeep,
              borderRadius: '8px',
              border: `1px solid ${r.color}44`,
            }}>
              <IslamicStar size={24} color={r.color} style={{ margin: '0 auto 8px' }} />
              <div style={{
                fontSize: '28px',
                fontFamily: theme.fonts.heading,
                color: r.color,
                fontWeight: 700,
                lineHeight: 1,
              }}>
                {r.count}
              </div>
              <div style={{ fontSize: '11px', color: theme.colors.textMuted, marginTop: '4px' }}>
                Ring {r.ring} — {r.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Log session CTA */}
      <div style={{
        background: `linear-gradient(135deg, ${theme.colors.bgCard}, ${theme.colors.bgCardHover})`,
        border: `1px solid ${theme.colors.borderLight}`,
        borderRadius: '10px',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
        marginBottom: '24px',
      }}>
        <div>
          <div style={{
            fontFamily: theme.fonts.heading,
            fontSize: '16px',
            color: theme.colors.text,
            marginBottom: '4px',
          }}>
            Did you review today?
          </div>
          <div style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
            Log your session to keep your streak alive.
          </div>
        </div>
        <Button variant="primary" size="lg" onClick={onLogSession}>
          + Log Session
        </Button>
      </div>

      {/* Recent sessions */}
      <div style={{
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        padding: '18px 20px',
      }}>
        <div style={{
          fontFamily: theme.fonts.heading,
          fontSize: '14px',
          color: theme.colors.gold,
          marginBottom: '4px',
          letterSpacing: '0.06em',
        }}>
          RECENT SESSIONS
        </div>
        {sessions.length === 0 ? (
          <div style={{ color: theme.colors.textMuted, fontSize: '14px', padding: '24px 0', textAlign: 'center' }}>
            No sessions logged yet — start your journey today.
          </div>
        ) : (
          <div>
            {sessions.slice(0, 10).map(s => (
              <SessionRow key={s.id} session={s} />
            ))}
            {sessions.length > 10 && (
              <div style={{ color: theme.colors.textMuted, fontSize: '12px', paddingTop: '10px', textAlign: 'center' }}>
                + {sessions.length - 10} older sessions
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
