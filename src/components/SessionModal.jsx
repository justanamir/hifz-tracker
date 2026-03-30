import { useState } from 'react'
import { Modal, Button, Field, StarRating, inputStyle } from './UI'
import { theme } from '../utils/theme'
import { SURAH_DATA } from '../data/quranData'

const SESSION_TYPES = [
  { value: 'memorize', label: 'New Memorization', icon: '📖' },
  { value: 'sabaq',    label: 'Sabaq (Lesson)',    icon: '🎓' },
  { value: 'sabaqi',   label: 'Sabaqi (Recent)',   icon: '🔄' },
  { value: 'manzil',   label: 'Manzil (Full Rev)', icon: '🔁' },
  { value: 'test',     label: 'Self-Test',         icon: '✅' },
]

export default function SessionModal({ isOpen, onClose, onLog }) {
  const [surahNumbers, setSurahNumbers] = useState([])
  const [type, setType] = useState('sabaqi')
  const [duration, setDuration] = useState(30)
  const [quality, setQuality] = useState(3)
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  function toggleSurah(num) {
    setSurahNumbers(prev =>
      prev.includes(num) ? prev.filter(n => n !== num) : [...prev, num].sort((a, b) => a - b)
    )
  }

  function handleSubmit() {
    if (surahNumbers.length === 0) {
      setError('Select at least one Surah.')
      return
    }
    setError('')
    onLog({ surahNumbers, type, duration: Number(duration), quality, notes: notes.trim() })
    setSurahNumbers([])
    setType('sabaqi')
    setDuration(30)
    setQuality(3)
    setNotes('')
    setSearch('')
    onClose()
  }

  function handleClose() {
    setError('')
    setSearch('')
    onClose()
  }

  const filtered = search.trim()
    ? SURAH_DATA.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        String(s.number).includes(search.trim())
      )
    : SURAH_DATA

  const selectAllStyle = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: theme.colors.goldDim,
    fontSize: '11px',
    textDecoration: 'underline',
    padding: 0,
    fontFamily: theme.fonts.body,
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Log Session">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

        {/* Session Type */}
        <Field label="Session Type">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SESSION_TYPES.map(st => (
              <button
                key={st.value}
                onClick={() => setType(st.value)}
                style={{
                  background: type === st.value ? theme.colors.goldFaint : 'transparent',
                  border: `1px solid ${type === st.value ? theme.colors.gold : theme.colors.border}`,
                  borderRadius: '6px',
                  padding: '7px 14px',
                  cursor: 'pointer',
                  color: type === st.value ? theme.colors.gold : theme.colors.textMuted,
                  fontFamily: theme.fonts.body,
                  fontSize: '13px',
                  transition: 'all 0.15s',
                }}
              >
                {st.icon} {st.label}
              </button>
            ))}
          </div>
        </Field>

        {/* Surah Selection */}
        <Field label={`Surahs Reviewed (${surahNumbers.length} selected)`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search surah name or number…"
              style={{ ...inputStyle, flex: 1, padding: '6px 10px', fontSize: '12px' }}
            />
            <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
              <button style={selectAllStyle} onClick={() => setSurahNumbers(SURAH_DATA.map(s => s.number))}>
                All
              </button>
              <button style={selectAllStyle} onClick={() => setSurahNumbers([])}>
                Clear
              </button>
            </div>
          </div>
          <div style={{
            maxHeight: '220px',
            overflowY: 'auto',
            border: `1px solid ${theme.colors.border}`,
            borderRadius: '8px',
          }}>
            {filtered.map(surah => {
              const selected = surahNumbers.includes(surah.number)
              return (
                <button
                  key={surah.number}
                  onClick={() => toggleSurah(surah.number)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    background: selected ? theme.colors.goldFaint : 'transparent',
                    border: 'none',
                    borderBottom: `1px solid ${theme.colors.border}`,
                    padding: '8px 12px',
                    cursor: 'pointer',
                    color: selected ? theme.colors.gold : theme.colors.text,
                    fontFamily: theme.fonts.body,
                    fontSize: '13px',
                    textAlign: 'left',
                    transition: 'background 0.1s',
                  }}
                >
                  <span style={{
                    minWidth: '28px',
                    fontFamily: theme.fonts.heading,
                    fontSize: '11px',
                    color: selected ? theme.colors.gold : theme.colors.textFaint,
                    fontWeight: 700,
                  }}>
                    {surah.number}
                  </span>
                  <span style={{ flex: 1 }}>{surah.name}</span>
                  <span style={{
                    fontFamily: theme.fonts.arabic,
                    fontSize: '15px',
                    color: selected ? theme.colors.gold : theme.colors.textMuted,
                    direction: 'rtl',
                  }}>
                    {surah.arabicName}
                  </span>
                  {selected && (
                    <span style={{ color: theme.colors.gold, fontSize: '12px' }}>✓</span>
                  )}
                </button>
              )
            })}
            {filtered.length === 0 && (
              <div style={{ padding: '16px', textAlign: 'center', color: theme.colors.textMuted, fontSize: '13px' }}>
                No surahs match "{search}"
              </div>
            )}
          </div>
          {error && (
            <p style={{ color: theme.colors.danger, fontSize: '12px', marginTop: '4px' }}>{error}</p>
          )}
        </Field>

        {/* Duration + Quality */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Field label="Duration (minutes)">
            <input
              type="number"
              min={1}
              max={300}
              value={duration}
              onChange={e => setDuration(e.target.value)}
              style={inputStyle}
            />
          </Field>
          <Field label="Quality">
            <div style={{ paddingTop: '4px' }}>
              <StarRating value={quality} onChange={setQuality} size={24} />
              <div style={{ fontSize: '11px', color: theme.colors.textMuted, marginTop: '4px' }}>
                {['', 'Struggled', 'Rough', 'Decent', 'Good', 'Excellent'][quality]}
              </div>
            </div>
          </Field>
        </div>

        {/* Notes */}
        <Field label="Notes (optional)">
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Any observations, mistakes, or reminders…"
            rows={3}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
          />
        </Field>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit}>Log Session</Button>
        </div>
      </div>
    </Modal>
  )
}
