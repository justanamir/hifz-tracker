import { theme } from '../utils/theme'

const SCHEDULE_ITEMS = [
  {
    time: '0:00 – 2:00',
    duration: 2,
    title: 'Wudu, Intention & Opening Dua',
    detail: 'Purify yourself, make niyyah for the sake of Allah, and recite: "Allahumma infa\'ni bima \'allamtani wa \'allimni ma yanfa\'uni." (O Allah, benefit me with what You have taught me, and teach me what will benefit me.)',
    color: theme.colors.gold,
    icon: '🤲',
  },
  {
    time: '2:00 – 8:00',
    duration: 6,
    title: 'Ring 3 Review — Established Juz',
    detail: 'Recite one full Ring 3 Juz (or a portion) from memory without the Mushaf. Move steadily; do not stop at mistakes — note them and return later. Aim for flow and accuracy.',
    color: theme.colors.ring3,
    icon: '🔁',
  },
  {
    time: '8:00 – 16:00',
    duration: 8,
    title: 'Ring 2 Review — Consolidating Juz',
    detail: 'Focus on Ring 2 Juz. These need more attention than established portions. Recite with the Mushaf open for reference but try memory first. For every page with an error, repeat that page 5 times.',
    color: theme.colors.ring2,
    icon: '🔄',
  },
  {
    time: '16:00 – 22:00',
    duration: 6,
    title: 'Ring 1 Review — New Memorization',
    detail: 'Review the most recently memorized Ring 1 portions intensively. These need daily reinforcement. Recite each page with eyes closed; look only to confirm. Aim for zero hesitation.',
    color: theme.colors.ring1,
    icon: '📖',
  },
  {
    time: '22:00 – 28:00',
    duration: 6,
    title: 'New Memorization (Sabaq)',
    detail: 'Memorize new ayat using the 7-step technique. Start by listening 3× to the target ayat, then memorize in chunks of 3–5 ayat. Connect the new portion with yesterday\'s. Quality over quantity.',
    color: theme.colors.goldLight,
    icon: '✨',
  },
  {
    time: '28:00 – 30:00',
    duration: 2,
    title: 'Log Session & Closing Dua',
    detail: 'Open the Hifz Tracker, log your session with accurate details. Then close with: "Subhanaka Allahumma wa bihamdika, ashhadu an la ilaha illa anta, astaghfiruka wa atubu ilayk."',
    color: theme.colors.gold,
    icon: '📝',
  },
]

const TOTAL_MINS = 30

function TimelineItem({ item, index, isLast }) {
  const widthPct = (item.duration / TOTAL_MINS) * 100

  return (
    <div style={{ display: 'flex', gap: '16px', paddingBottom: isLast ? 0 : '4px' }}>

      {/* Left: time column */}
      <div style={{ width: '90px', flexShrink: 0, paddingTop: '14px' }}>
        <div style={{
          fontSize: '11px',
          color: item.color,
          fontFamily: theme.fonts.mono,
          textAlign: 'right',
          letterSpacing: '0.04em',
        }}>
          {item.time}
        </div>
        <div style={{
          fontSize: '10px',
          color: theme.colors.textMuted,
          textAlign: 'right',
          marginTop: '2px',
        }}>
          {item.duration} min
        </div>
      </div>

      {/* Middle: connector */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '24px', flexShrink: 0 }}>
        <div style={{
          width: '16px', height: '16px', borderRadius: '50%',
          background: item.color + '33',
          border: `2px solid ${item.color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          marginTop: '12px',
          zIndex: 1,
          fontSize: '9px',
        }}>
        </div>
        {!isLast && (
          <div style={{
            flex: 1,
            width: '2px',
            background: `linear-gradient(${item.color}44, ${SCHEDULE_ITEMS[index + 1]?.color}44)`,
            marginTop: '2px',
            minHeight: '40px',
          }} />
        )}
      </div>

      {/* Right: content */}
      <div style={{
        flex: 1,
        background: theme.colors.bgCard,
        border: `1px solid ${item.color}33`,
        borderLeft: `3px solid ${item.color}`,
        borderRadius: '0 10px 10px 0',
        padding: '14px 16px',
        marginBottom: isLast ? 0 : '8px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span style={{ fontSize: '16px' }}>{item.icon}</span>
          <span style={{
            fontFamily: theme.fonts.heading,
            fontSize: '14px',
            color: theme.colors.text,
            letterSpacing: '0.03em',
          }}>
            {item.title}
          </span>
        </div>
        <p style={{
          color: theme.colors.textMuted,
          fontSize: '13px',
          lineHeight: 1.65,
        }}>
          {item.detail}
        </p>

        {/* Duration bar */}
        <div style={{ marginTop: '10px' }}>
          <div style={{
            height: '3px',
            background: theme.colors.border,
            borderRadius: '3px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${widthPct}%`,
              background: item.color,
              borderRadius: '3px',
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ScheduleTab() {
  return (
    <div style={{ padding: '24px 20px', maxWidth: '720px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{
          fontFamily: theme.fonts.heading,
          fontSize: '18px',
          color: theme.colors.gold,
          letterSpacing: '0.08em',
          marginBottom: '6px',
        }}>
          30-MINUTE DAILY SCHEDULE
        </h2>
        <p style={{ color: theme.colors.textMuted, fontSize: '13px', lineHeight: 1.6 }}>
          A structured 30-minute session covering all three revision rings plus new memorization.
          Adapt the proportions to your current stage — early in the journey, spend more time on
          new memorization; later, more time on Ring 2 and Ring 3.
        </p>
      </div>

      {/* Overview bar */}
      <div style={{
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        padding: '16px',
        marginBottom: '28px',
      }}>
        <div style={{
          fontSize: '11px',
          color: theme.colors.textMuted,
          letterSpacing: '0.08em',
          marginBottom: '10px',
          textTransform: 'uppercase',
        }}>
          TIME ALLOCATION (30 minutes total)
        </div>
        <div style={{ display: 'flex', height: '24px', borderRadius: '6px', overflow: 'hidden' }}>
          {SCHEDULE_ITEMS.map((item, i) => (
            <div
              key={i}
              title={`${item.title}: ${item.duration} min`}
              style={{
                flex: item.duration,
                background: item.color,
                opacity: 0.8,
                borderRight: i < SCHEDULE_ITEMS.length - 1 ? '1px solid #0d0a07' : 'none',
              }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
          {SCHEDULE_ITEMS.map((item, i) => (
            <span key={i} style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              fontSize: '11px', color: theme.colors.textMuted,
            }}>
              <span style={{
                width: '10px', height: '10px', borderRadius: '2px',
                background: item.color, display: 'inline-block', flexShrink: 0,
              }} />
              {item.icon} {item.duration}m
            </span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        {SCHEDULE_ITEMS.map((item, i) => (
          <TimelineItem
            key={i}
            item={item}
            index={i}
            isLast={i === SCHEDULE_ITEMS.length - 1}
          />
        ))}
      </div>

      {/* Tips */}
      <div style={{
        marginTop: '32px',
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        padding: '20px',
      }}>
        <div style={{
          fontFamily: theme.fonts.heading,
          fontSize: '14px',
          color: theme.colors.gold,
          letterSpacing: '0.06em',
          marginBottom: '14px',
        }}>
          SCHEDULING TIPS
        </div>
        {[
          { icon: '🌅', tip: 'Best time: After Fajr salah. The mind is clearest and the house is quiet.' },
          { icon: '📵', tip: 'Phone in another room. Notifications destroy the deep focus hifz requires.' },
          { icon: '🔊', tip: 'Recite aloud — even in a low voice. Silent reading does not build oral memory.' },
          { icon: '📐', tip: 'Adjust the ring review times based on how many Juz you have in each ring.' },
          { icon: '🌙', tip: 'Add a 5-minute review before bed. Sleep consolidates the day\'s memorization.' },
        ].map(({ icon, tip }, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: '10px',
            marginBottom: i < 4 ? '10px' : 0,
            fontSize: '13px',
            color: theme.colors.textMuted,
            lineHeight: 1.55,
          }}>
            <span style={{ flexShrink: 0, fontSize: '16px' }}>{icon}</span>
            <span>{tip}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
