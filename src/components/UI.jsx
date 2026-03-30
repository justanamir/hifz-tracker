import { useEffect } from 'react'
import { theme } from '../utils/theme'

/* ─── Islamic 8-pointed Star ────────────────────────────────────── */
export function IslamicStar({ size = 28, color = theme.colors.gold, style }) {
  const pts =
    '50,8 56.9,33.4 79.7,20.3 66.6,43.1 92,50 66.6,56.9 79.7,79.7 56.9,66.6 ' +
    '50,92 43.1,66.6 20.3,79.7 33.4,56.9 8,50 33.4,43.1 20.3,20.3 43.1,33.4'
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ flexShrink: 0, ...style }}
    >
      <polygon points={pts} fill={color} />
      <circle cx="50" cy="50" r="14" fill="transparent" />
      <circle cx="50" cy="50" r="8" fill={color} />
    </svg>
  )
}

/* ─── Star Rating ────────────────────────────────────────────────── */
export function StarRating({ value = 0, onChange, readonly = false, size = 20 }) {
  return (
    <span style={{ display: 'inline-flex', gap: '3px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          onClick={readonly ? undefined : () => onChange(value === n ? 0 : n)}
          style={{
            fontSize: size,
            cursor: readonly ? 'default' : 'pointer',
            color: n <= value ? theme.colors.starFill : theme.colors.starEmpty,
            transition: 'color 0.15s',
            userSelect: 'none',
            lineHeight: 1,
          }}
          title={readonly ? undefined : `${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </span>
      ))}
    </span>
  )
}

/* ─── Ring Badge ─────────────────────────────────────────────────── */
export function RingBadge({ ring, size = 'sm' }) {
  const info = theme.rings[ring] || theme.rings[0]
  const padding = size === 'lg' ? '5px 12px' : '2px 8px'
  const fontSize = size === 'lg' ? '13px' : '11px'
  return (
    <span
      style={{
        display: 'inline-block',
        padding,
        fontSize,
        fontFamily: theme.fonts.body,
        fontWeight: 600,
        color: info.color,
        background: info.bg,
        border: `1px solid ${info.color}44`,
        borderRadius: '20px',
        whiteSpace: 'nowrap',
        letterSpacing: '0.02em',
      }}
    >
      {ring ? `Ring ${ring}` : '—'}
    </span>
  )
}

/* ─── Modal ──────────────────────────────────────────────────────── */
export function Modal({ isOpen, onClose, title, children, maxWidth = '560px' }) {
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: theme.colors.bgOverlay,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000,
        padding: '16px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: theme.colors.bgCard,
          border: `1px solid ${theme.colors.borderLight}`,
          borderRadius: '12px',
          width: '100%',
          maxWidth,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: `0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px ${theme.colors.gold}22`,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '20px 24px 16px',
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <h2 style={{
            fontFamily: theme.fonts.heading,
            fontSize: '18px',
            color: theme.colors.gold,
            fontWeight: 600,
            letterSpacing: '0.05em',
          }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: theme.colors.textMuted, fontSize: '22px', lineHeight: 1,
              padding: '0 4px',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => e.target.style.color = theme.colors.text}
            onMouseLeave={e => e.target.style.color = theme.colors.textMuted}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        {/* Body */}
        <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

/* ─── Button ─────────────────────────────────────────────────────── */
export function Button({ onClick, variant = 'primary', children, style, disabled, type = 'button', size = 'md' }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
    fontFamily: theme.fonts.heading,
    fontWeight: 600,
    letterSpacing: '0.06em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    borderRadius: '6px',
    opacity: disabled ? 0.5 : 1,
    transition: 'background 0.15s, transform 0.1s, opacity 0.15s',
    padding: size === 'sm' ? '6px 14px' : size === 'lg' ? '12px 28px' : '9px 20px',
    fontSize: size === 'sm' ? '12px' : size === 'lg' ? '16px' : '13px',
    textTransform: 'uppercase',
  }

  const variants = {
    primary: {
      background: theme.colors.gold,
      color: theme.colors.bg,
    },
    secondary: {
      background: 'transparent',
      color: theme.colors.gold,
      border: `1px solid ${theme.colors.gold}66`,
    },
    ghost: {
      background: theme.colors.goldFaint,
      color: theme.colors.gold,
    },
    danger: {
      background: theme.colors.danger,
      color: '#fff',
    },
  }

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

/* ─── StatCard ───────────────────────────────────────────────────── */
export function StatCard({ label, value, sub, accent, icon }) {
  return (
    <div style={{
      background: theme.colors.bgCard,
      border: `1px solid ${theme.colors.border}`,
      borderRadius: '10px',
      padding: '18px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      flex: '1 1 140px',
      minWidth: 0,
    }}>
      {icon && (
        <span style={{ fontSize: '20px', marginBottom: '2px' }}>{icon}</span>
      )}
      <div style={{
        fontSize: '28px',
        fontFamily: theme.fonts.heading,
        color: accent || theme.colors.gold,
        fontWeight: 700,
        lineHeight: 1,
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '11px',
        color: theme.colors.textMuted,
        fontFamily: theme.fonts.body,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
      }}>
        {label}
      </div>
      {sub && (
        <div style={{ fontSize: '12px', color: theme.colors.textMuted, marginTop: '2px' }}>
          {sub}
        </div>
      )}
    </div>
  )
}

/* ─── ProgressBar ────────────────────────────────────────────────── */
export function ProgressBar({ value, max = 100, color, label, height = 8 }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div>
      {label && (
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginBottom: '5px',
          fontSize: '12px', color: theme.colors.textMuted,
        }}>
          <span>{label}</span>
          <span style={{ color: theme.colors.text }}>{pct}%</span>
        </div>
      )}
      <div style={{
        height,
        background: theme.colors.border,
        borderRadius: height,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: color || `linear-gradient(90deg, ${theme.colors.gold}, ${theme.colors.goldLight})`,
          borderRadius: height,
          transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  )
}

/* ─── Divider ────────────────────────────────────────────────────── */
export function Divider({ style }) {
  return (
    <div style={{
      height: '1px',
      background: theme.colors.border,
      margin: '16px 0',
      ...style,
    }} />
  )
}

/* ─── Label / Field wrapper ──────────────────────────────────────── */
export function Field({ label, children, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      <label style={{
        fontSize: '11px',
        color: theme.colors.textMuted,
        fontFamily: theme.fonts.body,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontWeight: 600,
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}

/* ─── Shared input style helper ──────────────────────────────────── */
export const inputStyle = {
  width: '100%',
  background: theme.colors.bgDeep,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: '6px',
  padding: '9px 12px',
  color: theme.colors.text,
  fontFamily: theme.fonts.body,
  fontSize: '14px',
  outline: 'none',
  boxSizing: 'border-box',
}
