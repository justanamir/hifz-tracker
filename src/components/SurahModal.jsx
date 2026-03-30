import { useState, useEffect } from 'react'
import { Modal, Button, Field, StarRating, RingBadge, ProgressBar, inputStyle } from './UI'
import { theme } from '../utils/theme'
import { SURAH_DATA, RING_CONSTANTS } from '../data/quranData'

export default function SurahModal({ isOpen, onClose, surahNumber, progress, onUpdate }) {
  const surah = SURAH_DATA.find(s => s.number === surahNumber)

  const [mastery, setMastery] = useState(0)
  const [ring, setRing] = useState(0)
  const [memorizedFrom, setMemorizedFrom] = useState('')
  const [memorizedTo, setMemorizedTo] = useState('')
  const [notes, setNotes] = useState('')
  const [dateStarted, setDateStarted] = useState('')

  useEffect(() => {
    if (progress) {
      setMastery(progress.mastery || 0)
      setRing(progress.ring || 0)
      setMemorizedFrom(progress.memorizedFrom != null ? String(progress.memorizedFrom) : '')
      setMemorizedTo(progress.memorizedTo != null ? String(progress.memorizedTo) : '')
      setNotes(progress.notes || '')
      setDateStarted(progress.dateStarted ? progress.dateStarted.slice(0, 10) : '')
    }
  }, [progress, surahNumber])

  if (!surah) return null

  function handleSave() {
    onUpdate(surahNumber, {
      mastery,
      ring,
      memorizedFrom: memorizedFrom !== '' ? Number(memorizedFrom) : null,
      memorizedTo: memorizedTo !== '' ? Number(memorizedTo) : null,
      notes: notes.trim(),
      dateStarted: dateStarted ? new Date(dateStarted).toISOString() : null,
    })
    onClose()
  }

  const lastReviewedStr = progress?.lastReviewed
    ? new Date(progress.lastReviewed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Never'

  const fromVal = memorizedFrom !== '' ? Number(memorizedFrom) : 1
  const liveUrl = `${surah.quranComUrl}/${fromVal}`

  const progressPct = progress?.memorizedTo
    ? Math.round((progress.memorizedTo / surah.totalAyahs) * 100)
    : 0

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${surah.number}. ${surah.name}`}
      maxWidth="560px"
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
            fontSize: '38px',
            color: theme.colors.gold,
            lineHeight: 1.4,
            direction: 'rtl',
          }}>
            {surah.arabicName}
          </div>
          <div style={{
            fontSize: '13px',
            color: theme.colors.textMuted,
            marginTop: '6px',
            fontFamily: theme.fonts.body,
          }}>
            {surah.totalAyahs} ayahs · Juz {surah.juzStart}
          </div>
          {progressPct > 0 && (
            <div style={{ marginTop: '10px', padding: '0 20px' }}>
              <ProgressBar value={progressPct} max={100} height={4} />
              <div style={{ fontSize: '11px', color: theme.colors.textMuted, marginTop: '4px' }}>
                {progress.memorizedTo} of {surah.totalAyahs} ayahs ({progressPct}%)
              </div>
            </div>
          )}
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
              Date Started
            </div>
            <input
              type="date"
              value={dateStarted}
              onChange={e => setDateStarted(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: theme.colors.text,
                fontSize: '13px',
                fontFamily: theme.fonts.body,
                padding: 0,
                cursor: 'pointer',
                colorScheme: 'dark',
                width: '100%',
              }}
            />
          </div>
        </div>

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
                  <div style={{ fontWeight: 600 }}>{r === 0 ? 'Not Started' : `Ring ${r}`}</div>
                  <div style={{ fontSize: '10px', opacity: 0.8, marginTop: '1px' }}>
                    {r === 0 ? 'Unassigned' : RING_CONSTANTS[r].reviewFreq}
                  </div>
                </button>
              )
            })}
          </div>
        </Field>

        {/* Mastery */}
        <Field label="Mastery Level">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <StarRating value={mastery} onChange={setMastery} size={28} />
            <span style={{ color: theme.colors.textMuted, fontSize: '13px' }}>
              {['Not started', 'Beginner', 'Developing', 'Proficient', 'Advanced', 'Mastered'][mastery]}
            </span>
          </div>
          <ProgressBar value={mastery} max={5} height={5} />
        </Field>

        {/* Ayah range */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Memorizing from Ayah">
            <input
              type="number"
              min={1}
              max={surah.totalAyahs}
              value={memorizedFrom}
              onChange={e => setMemorizedFrom(e.target.value)}
              placeholder="1"
              style={inputStyle}
            />
          </Field>
          <Field label={`Memorized up to Ayah (of ${surah.totalAyahs})`}>
            <input
              type="number"
              min={1}
              max={surah.totalAyahs}
              value={memorizedTo}
              onChange={e => setMemorizedTo(e.target.value)}
              placeholder={String(surah.totalAyahs)}
              style={inputStyle}
            />
          </Field>
        </div>

        {/* Live Quran.com link */}
        <div style={{
          background: theme.colors.bgDeep,
          borderRadius: '8px',
          padding: '12px 14px',
          border: `1px solid ${theme.colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}>
          <span style={{ fontSize: '12px', color: theme.colors.textMuted }}>
            Open at Ayah {memorizedFrom || 1}
          </span>
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '12px',
              color: theme.colors.goldDim,
              textDecoration: 'none',
              border: `1px solid ${theme.colors.goldDim}55`,
              borderRadius: '4px',
              padding: '4px 12px',
              whiteSpace: 'nowrap',
            }}
          >
            ▶ Open Quran.com ↗
          </a>
        </div>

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
