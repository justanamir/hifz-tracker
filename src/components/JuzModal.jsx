import { useState, useEffect } from 'react'
import { Modal, Button, Field, StarRating, RingBadge, ProgressBar, inputStyle } from './UI'
import { theme } from '../utils/theme'
import { JUZ_DATA, RING_CONSTANTS } from '../data/quranData'

export default function JuzModal({ isOpen, onClose, juzNumber, progress, onUpdate }) {
  const juz = JUZ_DATA.find(j => j.number === juzNumber)

  const [stars, setStars] = useState(0)
  const [ring, setRing] = useState(0)
  const [notes, setNotes] = useState('')
  const [memorizedDate, setMemorizedDate] = useState('')

  useEffect(() => {
    if (progress) {
      setStars(progress.stars || 0)
      setRing(progress.ring || 0)
      setNotes(progress.notes || '')
      setMemorizedDate(progress.memorizedDate ? progress.memorizedDate.slice(0, 10) : '')
    }
  }, [progress, juzNumber])

  if (!juz) return null

  function handleSave() {
    onUpdate(juzNumber, {
      stars,
      ring,
      notes: notes.trim(),
      memorizedDate: memorizedDate ? new Date(memorizedDate).toISOString() : null,
    })
    onClose()
  }

  const lastReviewedStr = progress?.lastReviewed
    ? new Date(progress.lastReviewed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Never'

  const memorizedStr = progress?.memorizedDate
    ? new Date(progress.memorizedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Juz ${juz.number} — ${juz.nameEnglish}`}
      maxWidth="540px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Arabic header */}
        <div style={{
          textAlign: 'center',
          padding: '20px',
          background: theme.colors.bgDeep,
          borderRadius: '10px',
          border: `1px solid ${theme.colors.border}`,
        }}>
          <div style={{
            fontFamily: theme.fonts.arabic,
            fontSize: '36px',
            color: theme.colors.gold,
            lineHeight: 1.4,
            direction: 'rtl',
          }}>
            {juz.nameArabic}
          </div>
          <div style={{
            fontSize: '13px',
            color: theme.colors.textMuted,
            marginTop: '6px',
            fontFamily: theme.fonts.body,
            letterSpacing: '0.04em',
          }}>
            {juz.start} — {juz.end}
          </div>
          <a
            href={juz.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginTop: '10px',
              fontSize: '12px',
              color: theme.colors.goldDim,
              textDecoration: 'none',
              border: `1px solid ${theme.colors.goldDim}55`,
              borderRadius: '4px',
              padding: '3px 10px',
            }}
          >
            Open on Quran.com ↗
          </a>
        </div>

        {/* Meta row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          fontSize: '13px',
          color: theme.colors.textMuted,
        }}>
          <div style={{
            background: theme.colors.bgDeep,
            borderRadius: '8px',
            padding: '12px',
            border: `1px solid ${theme.colors.border}`,
          }}>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
              Last Reviewed
            </div>
            <div style={{ color: theme.colors.text, fontSize: '14px' }}>{lastReviewedStr}</div>
          </div>
          <div style={{
            background: theme.colors.bgDeep,
            borderRadius: '8px',
            padding: '12px',
            border: `1px solid ${theme.colors.border}`,
          }}>
            <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>
              Memorized Date
            </div>
            <div style={{ color: theme.colors.text, fontSize: '14px' }}>{memorizedStr}</div>
          </div>
        </div>

        {/* Stars */}
        <Field label="Mastery Level">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <StarRating value={stars} onChange={setStars} size={28} />
            <span style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
              {['Not started', 'Beginner', 'Developing', 'Proficient', 'Advanced', 'Mastered'][stars]}
            </span>
          </div>
          <ProgressBar value={stars} max={5} height={5} />
        </Field>

        {/* Ring */}
        <Field label="Revision Ring">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[0, 1, 2, 3].map(r => {
              const info = theme.rings[r]
              const active = ring === r
              return (
                <button
                  key={r}
                  onClick={() => setRing(r)}
                  style={{
                    background: active ? info.bg : 'transparent',
                    border: `1px solid ${active ? info.color : theme.colors.border}`,
                    borderRadius: '8px',
                    padding: '8px 14px',
                    cursor: 'pointer',
                    color: active ? info.color : theme.colors.textMuted,
                    fontFamily: theme.fonts.body,
                    fontSize: '12px',
                    transition: 'all 0.15s',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{r === 0 ? 'None' : `Ring ${r}`}</div>
                  <div style={{ fontSize: '10px', opacity: 0.8, marginTop: '1px' }}>
                    {r === 0 ? 'Unassigned' : RING_CONSTANTS[r].reviewFreq}
                  </div>
                </button>
              )
            })}
          </div>
        </Field>

        {/* Memorized Date */}
        <Field label="Date Memorized">
          <input
            type="date"
            value={memorizedDate}
            onChange={e => setMemorizedDate(e.target.value)}
            style={{ ...inputStyle, colorScheme: 'dark' }}
          />
        </Field>

        {/* Notes */}
        <Field label="Personal Notes">
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Difficult ayat, common mistakes, teacher feedback…"
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
          />
        </Field>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </Modal>
  )
}
