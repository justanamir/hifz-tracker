import { theme } from '../utils/theme'
import { IslamicStar } from '../components/UI'

function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: theme.fonts.heading,
      fontSize: '18px',
      color: theme.colors.gold,
      letterSpacing: '0.08em',
      marginBottom: '16px',
      paddingBottom: '10px',
      borderBottom: `1px solid ${theme.colors.border}`,
    }}>
      {children}
    </h2>
  )
}

function StepCard({ number, title, body, color }) {
  return (
    <div style={{
      display: 'flex',
      gap: '14px',
      padding: '16px',
      background: theme.colors.bgCard,
      border: `1px solid ${theme.colors.border}`,
      borderRadius: '10px',
      marginBottom: '10px',
    }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '50%',
        background: (color || theme.colors.gold) + '22',
        border: `2px solid ${color || theme.colors.gold}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        fontFamily: theme.fonts.heading,
        fontSize: '14px',
        fontWeight: 700,
        color: color || theme.colors.gold,
      }}>
        {number}
      </div>
      <div>
        <div style={{
          fontFamily: theme.fonts.heading,
          fontSize: '14px',
          color: theme.colors.text,
          marginBottom: '4px',
          letterSpacing: '0.04em',
        }}>
          {title}
        </div>
        <div style={{ color: theme.colors.textMuted, fontSize: '13px', lineHeight: 1.6 }}>
          {body}
        </div>
      </div>
    </div>
  )
}

const RING_STEPS = [
  {
    ring: 1,
    title: 'Ring 1 — New Memorization',
    color: theme.colors.ring1,
    desc: 'Ayat you memorized within the last 7 days. Your memory of them is fresh but fragile.',
    rule: 'Review every single day until they move to Ring 2.',
    arabic: 'الجديد',
  },
  {
    ring: 2,
    title: 'Ring 2 — Consolidation',
    color: theme.colors.ring2,
    desc: 'Ayat you have been reviewing for 1–4 weeks. The neural pathways are forming.',
    rule: 'Review every other day (3× per week) to deepen retention.',
    arabic: 'التثبيت',
  },
  {
    ring: 3,
    title: 'Ring 3 — Established',
    color: theme.colors.ring3,
    desc: 'Ayat mastered over a month or more. The memory is stable and long-term.',
    rule: 'Review once a week as maintenance — never skip more than 10 days.',
    arabic: 'المتقن',
  },
]

const SEVEN_STEPS = [
  {
    title: 'Make wudu & set intention',
    body: 'Purify yourself physically and mentally. Silently make niyyah: "I memorize this for the sake of Allah alone." This frames your entire session as an act of \'ibadah.',
  },
  {
    title: 'Listen before you look',
    body: 'Play a high-quality reciter (e.g., Mishary Rashid, Mahmoud Khalil al-Husary) reciting the target ayat 3× while following along in the Mushaf. Let the sound pattern enter your ear first.',
  },
  {
    title: 'Read aloud slowly (3×)',
    body: 'Read each ayah with tajweed, pausing at each maqta\'. Do not rush. Correct pronunciation at this stage prevents bad habits from solidifying.',
  },
  {
    title: 'Memorize in 3–5 ayat chunks',
    body: 'Take a small chunk. Cover the Mushaf. Recite from memory. Check. Fix errors immediately. Repeat until you can recite without looking. Never move on until the chunk is solid.',
  },
  {
    title: 'Repeat from memory 20×',
    body: 'Once you know the chunk, recite it from memory 20 consecutive times — not counting on fingers, but with full concentration. Research on spaced repetition confirms this cements short-term recall.',
  },
  {
    title: 'Link new with old',
    body: 'After memorizing the new chunk, recite from the beginning of today\'s entire new portion all the way through. Then recite yesterday\'s portion + today\'s. Linking prevents isolated gaps.',
  },
  {
    title: 'Review before sleeping',
    body: 'The final review before sleep leverages memory consolidation that happens during the night. A short, focused recitation of the day\'s new material — without the Mushaf — locks it in.',
  },
]

export default function GuideTab() {
  return (
    <div style={{ padding: '24px 20px', maxWidth: '780px', margin: '0 auto' }}>

      {/* 3-Ring Method */}
      <section style={{ marginBottom: '40px' }}>
        <SectionTitle>THE 3-RING REVISION METHOD</SectionTitle>

        <p style={{
          color: theme.colors.textMuted,
          fontSize: '14px',
          lineHeight: 1.7,
          marginBottom: '24px',
        }}>
          The 3-Ring system is a time-tested hifz revision framework. Every portion of the Quran you memorize
          cycles through three concentric rings of review. Movement between rings is earned through consistent,
          quality revision — not just the passage of time.
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '28px',
          position: 'relative',
          height: '160px',
        }}>
          {/* Visual ring diagram */}
          {[3, 2, 1].map((r, i) => {
            const sizes = [160, 110, 64]
            const colors = [theme.colors.ring3, theme.colors.ring2, theme.colors.ring1]
            return (
              <div key={r} style={{
                position: 'absolute',
                width: sizes[i],
                height: sizes[i],
                borderRadius: '50%',
                border: `2px solid ${colors[i]}`,
                boxShadow: `0 0 ${20 - i * 4}px ${colors[i]}44`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {r === 1 && (
                  <span style={{
                    fontFamily: theme.fonts.heading,
                    fontSize: '11px',
                    color: theme.colors.ring1,
                    fontWeight: 700,
                  }}>NEW</span>
                )}
              </div>
            )
          })}
        </div>

        {RING_STEPS.map(r => (
          <div key={r.ring} style={{
            background: theme.colors.bgCard,
            border: `1px solid ${r.color}44`,
            borderLeft: `4px solid ${r.color}`,
            borderRadius: '10px',
            padding: '18px',
            marginBottom: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <IslamicStar size={22} color={r.color} />
              <div>
                <span style={{
                  fontFamily: theme.fonts.heading,
                  fontSize: '15px',
                  color: r.color,
                  letterSpacing: '0.04em',
                }}>
                  {r.title}
                </span>
                <span style={{
                  fontFamily: theme.fonts.arabic,
                  fontSize: '18px',
                  color: r.color + 'aa',
                  marginLeft: '12px',
                  direction: 'rtl',
                }}>
                  {r.arabic}
                </span>
              </div>
            </div>
            <p style={{ color: theme.colors.textMuted, fontSize: '13px', lineHeight: 1.6, marginBottom: '8px' }}>
              {r.desc}
            </p>
            <div style={{
              display: 'inline-block',
              background: r.color + '18',
              border: `1px solid ${r.color}44`,
              borderRadius: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              color: r.color,
              fontWeight: 600,
            }}>
              📌 {r.rule}
            </div>
          </div>
        ))}

        {/* Promotion rule */}
        <div style={{
          background: theme.colors.bgDeep,
          border: `1px solid ${theme.colors.borderLight}`,
          borderRadius: '10px',
          padding: '16px',
          marginTop: '16px',
        }}>
          <div style={{
            fontFamily: theme.fonts.heading,
            fontSize: '13px',
            color: theme.colors.gold,
            marginBottom: '8px',
            letterSpacing: '0.06em',
          }}>
            RING PROMOTION RULE
          </div>
          <p style={{ color: theme.colors.textMuted, fontSize: '13px', lineHeight: 1.6 }}>
            Promote a Juz to the next ring when you can recite it <strong style={{ color: theme.colors.text }}>
            perfectly from memory</strong> — without hesitation, with correct tajweed — for the required
            number of consecutive sessions. Demote immediately if you struggle significantly.
          </p>
        </div>
      </section>

      {/* 7-Step Technique */}
      <section>
        <SectionTitle>7-STEP DAILY MEMORIZATION TECHNIQUE</SectionTitle>
        <p style={{
          color: theme.colors.textMuted,
          fontSize: '14px',
          lineHeight: 1.7,
          marginBottom: '20px',
        }}>
          Follow these steps in order for each memorization session. Skipping steps — especially listening
          and repetition — significantly reduces long-term retention.
        </p>
        {SEVEN_STEPS.map((step, i) => (
          <StepCard
            key={i}
            number={i + 1}
            title={step.title}
            body={step.body}
          />
        ))}
      </section>
    </div>
  )
}
