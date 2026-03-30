import { useState } from 'react'
import { theme } from '../utils/theme'
import { IslamicStar, Button } from '../components/UI'

const PRINCIPLES = [
  {
    number: 1,
    title: 'Ikhlas — Sincerity',
    arabic: 'الإخلاص',
    icon: '🤍',
    summary: 'Memorize solely for the pleasure of Allah.',
    body: `The foundation of all \'ibadah is sincerity. Before every session, renew your intention: this memorization is not for status, praise, or certificate — it is between you and Allah. The Prophet ﷺ said: "Actions are by intentions." A single ayah memorized with pure ikhlas outweighs a Juz memorized for show.`,
    hadith: '"Indeed, actions are judged by intentions." — Sahih al-Bukhari 1',
  },
  {
    number: 2,
    title: 'Consistency — The Small That Continues',
    arabic: 'المداومة',
    icon: '🌙',
    summary: 'A little every day beats a lot once a week.',
    body: `The Prophet ﷺ said the most beloved deeds to Allah are those done consistently, even if small. Set a fixed daily time — even 20 minutes — that you protect like prayer time. Missing a day creates a gap in memory that costs three days to repair. The hifz journey is measured in years; daily consistency is the only path.`,
    hadith: '"The most beloved of deeds to Allah are those done consistently, even if small." — Sahih al-Bukhari 6464',
  },
  {
    number: 3,
    title: 'Understanding — Know What You Say',
    arabic: 'الفهم',
    icon: '📚',
    summary: 'Understand the meaning of what you memorize.',
    body: `Reading the tafsir of each ayah you memorize creates a semantic anchor in your memory. When you understand that an ayah is about Fir\'awn drowning or Ibrahim's argument, you remember it contextually — not just as a sequence of sounds. Translation alone is sufficient to start; deep tafsir comes with time.`,
    hadith: '"A Book We have revealed to you, blessed, that they might reflect upon its verses." — Qur\'an 38:29',
  },
  {
    number: 4,
    title: 'Patience — The Long Game',
    arabic: 'الصبر',
    icon: '⏳',
    summary: 'Hifz cannot be rushed. Trust the process.',
    body: `Average completion of 30 Juz takes 3–10 years. There will be weeks where nothing seems to stick, days of frustration, and moments of doubt. This is the sunnah of hifz. Scholars would memorize the same page for weeks. Allah has honored the Quran by making it difficult to hold — the reward is proportional to the effort.`,
    hadith: '"And seek help through patience and prayer." — Qur\'an 2:45',
  },
  {
    number: 5,
    title: 'Tajweed — Recite Correctly',
    arabic: 'التجويد',
    icon: '🎵',
    summary: 'Memorize with correct pronunciation from day one.',
    body: `Mistakes memorized are extremely hard to unlearn. A bad habit in tajweed — an incorrect madd, a missing ghunnah — becomes reinforced with every repetition. Find a qualified teacher or use verified audio from established reciters. The Quran was revealed with tajweed and is to be transmitted with tajweed.`,
    hadith: '"Recite the Quran with tarteel (measured recitation)." — Qur\'an 73:4',
  },
  {
    number: 6,
    title: 'Recite in Prayer',
    arabic: 'التلاوة في الصلاة',
    icon: '🕌',
    summary: 'Use your memorized portions in salah.',
    body: `Reciting memorized ayat in your daily prayers, particularly in Fajr and Tahajjud, serves three purposes: it keeps the memory active, it transforms hifz into \'ibadah in the truest sense, and it provides daily testing in a high-stakes environment (you cannot peek at the Mushaf mid-prayer). This is the original purpose of hifz.`,
    hadith: '"Recite as much of the Quran as you have memorized." — Sahih Muslim 910',
  },
  {
    number: 7,
    title: 'Find a Teacher',
    arabic: 'اتخذ شيخاً',
    icon: '🎓',
    summary: 'The Quran is transmitted through the chest, not the book.',
    body: `The isnad — the chain of transmission — of the Quran goes back to the Prophet ﷺ through human teachers. A qualified teacher (sheikh/ustadh) corrects your tajweed in real time, holds you accountable, motivates you during low periods, and eventually grants you ijazah. Even remote teachers via video call are far better than no teacher.`,
    hadith: '"I am leaving among you two weighty things..." — Sahih Muslim 2408',
  },
  {
    number: 8,
    title: 'Dua — Ask Allah for Help',
    arabic: 'الدعاء',
    icon: '🤲',
    summary: 'Hifz is a gift from Allah. Ask for it constantly.',
    body: `Begin and end every session with dua. Ask Allah to make the Quran the light of your heart, the cure of your chest, and the companion of your grave. The huffaz of history were not necessarily the most intelligent — they were the most sincere and the most persistent in asking Allah. He is Al-Hafiz; ask the One who preserves all things to preserve His words in your heart.`,
    hadith: '"O Allah, make the Quran the spring of my heart..." — Ahmad 3712 (Hasan)',
  },
]

export default function PrinciplesTab() {
  const [current, setCurrent] = useState(0)

  const principle = PRINCIPLES[current]

  function prev() { setCurrent(c => Math.max(0, c - 1)) }
  function next() { setCurrent(c => Math.min(PRINCIPLES.length - 1, c + 1)) }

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
          8 PRINCIPLES OF HIFZ
        </h2>
        <p style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
          Foundational wisdom drawn from classical scholars and modern hifz programs.
        </p>
      </div>

      {/* Dot navigation */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
        {PRINCIPLES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === current ? theme.colors.gold : theme.colors.border,
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.2s',
            }}
            aria-label={`Principle ${i + 1}`}
          />
        ))}
      </div>

      {/* Card */}
      <div style={{
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.borderLight}`,
        borderRadius: '14px',
        padding: '32px',
        minHeight: '440px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 ${theme.colors.gold}18`,
      }}>

        {/* Principle number + Arabic */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '44px', height: '44px',
              borderRadius: '50%',
              background: theme.colors.goldFaint,
              border: `1px solid ${theme.colors.gold}55`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: theme.fonts.heading,
              fontSize: '18px',
              color: theme.colors.gold,
              fontWeight: 700,
              flexShrink: 0,
            }}>
              {principle.number}
            </div>
            <span style={{ fontSize: '28px' }}>{principle.icon}</span>
          </div>
          <div style={{
            fontFamily: theme.fonts.arabic,
            fontSize: '28px',
            color: theme.colors.goldDim,
            direction: 'rtl',
          }}>
            {principle.arabic}
          </div>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: theme.fonts.heading,
          fontSize: '22px',
          color: theme.colors.text,
          letterSpacing: '0.04em',
          marginBottom: '8px',
        }}>
          {principle.title}
        </h3>

        {/* Summary */}
        <p style={{
          color: theme.colors.gold,
          fontSize: '14px',
          fontStyle: 'italic',
          marginBottom: '16px',
        }}>
          {principle.summary}
        </p>

        {/* Body */}
        <p style={{
          color: theme.colors.textMuted,
          fontSize: '14px',
          lineHeight: 1.75,
          flex: 1,
        }}>
          {principle.body}
        </p>

        {/* Hadith / Quote */}
        <div style={{
          marginTop: '20px',
          padding: '12px 16px',
          background: theme.colors.bgDeep,
          borderLeft: `3px solid ${theme.colors.gold}`,
          borderRadius: '0 8px 8px 0',
        }}>
          <p style={{
            fontSize: '13px',
            color: theme.colors.textMuted,
            fontStyle: 'italic',
            lineHeight: 1.5,
          }}>
            {principle.hadith}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '20px',
      }}>
        <Button
          variant="secondary"
          onClick={prev}
          disabled={current === 0}
        >
          ← Previous
        </Button>

        <span style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
          {current + 1} / {PRINCIPLES.length}
        </span>

        <Button
          variant="secondary"
          onClick={next}
          disabled={current === PRINCIPLES.length - 1}
        >
          Next →
        </Button>
      </div>

      {/* All principles mini-list */}
      <div style={{
        marginTop: '32px',
        background: theme.colors.bgCard,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: '10px',
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '12px 16px',
          borderBottom: `1px solid ${theme.colors.border}`,
          fontFamily: theme.fonts.heading,
          fontSize: '12px',
          color: theme.colors.textMuted,
          letterSpacing: '0.08em',
        }}>
          ALL PRINCIPLES
        </div>
        {PRINCIPLES.map((p, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              width: '100%',
              padding: '11px 16px',
              background: i === current ? theme.colors.goldFaint : 'transparent',
              border: 'none',
              borderBottom: i < PRINCIPLES.length - 1 ? `1px solid ${theme.colors.border}` : 'none',
              cursor: 'pointer',
              textAlign: 'left',
              color: i === current ? theme.colors.gold : theme.colors.textMuted,
              fontFamily: theme.fonts.body,
              fontSize: '13px',
              transition: 'background 0.15s',
            }}
          >
            <span style={{ fontSize: '16px', width: '24px', textAlign: 'center' }}>{p.icon}</span>
            <span>{p.number}. {p.title}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
