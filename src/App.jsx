import { useState } from 'react'
import { theme } from './utils/theme'
import { useAppState } from './hooks/useAppState'
import { IslamicStar } from './components/UI'
import SessionModal from './components/SessionModal'
import SurahModal from './components/SurahModal'
import DashboardTab from './tabs/DashboardTab'
import SurahTrackerTab from './tabs/SurahTrackerTab'
import GuideTab from './tabs/GuideTab'
import PrinciplesTab from './tabs/PrinciplesTab'
import ScheduleTab from './tabs/ScheduleTab'

const TABS = [
  { key: 'dashboard', label: 'Dashboard',     icon: '◈' },
  { key: 'surah',     label: 'Surah Tracker', icon: '◉' },
  { key: 'guide',     label: 'Guide',         icon: '◎' },
  { key: 'principles',label: 'Principles',    icon: '✦' },
  { key: 'schedule',  label: 'Schedule',      icon: '◷' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sessionModalOpen, setSessionModalOpen] = useState(false)
  const [surahModalNum, setSurahModalNum] = useState(null)

  const { state, stats, logSession, updateSurah, getSurahProgress } = useAppState()

  function openSurahModal(num) { setSurahModalNum(num) }
  function closeSurahModal()   { setSurahModalNum(null) }

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.colors.bg,
      color: theme.colors.text,
      fontFamily: theme.fonts.body,
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* ── Sticky Header ───────────────────────────────────────── */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: theme.colors.bgDeep,
        borderBottom: `1px solid ${theme.colors.border}`,
        backdropFilter: 'blur(8px)',
        padding: '0 20px',
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          height: '58px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}>
          <IslamicStar size={26} color={theme.colors.gold} />
          <div>
            <h1 style={{
              fontFamily: theme.fonts.heading,
              fontSize: '16px',
              color: theme.colors.gold,
              fontWeight: 700,
              letterSpacing: '0.12em',
              lineHeight: 1,
            }}>
              HIFZ TRACKER
            </h1>
            <div style={{
              fontFamily: theme.fonts.arabic,
              fontSize: '12px',
              color: theme.colors.goldDim,
              direction: 'rtl',
              lineHeight: 1,
              marginTop: '2px',
            }}>
              حافظ
            </div>
          </div>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Streak badge */}
          {state.streak > 0 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              background: theme.colors.goldFaint,
              border: `1px solid ${theme.colors.gold}44`,
              borderRadius: '20px',
              padding: '4px 10px',
              fontSize: '12px',
              color: theme.colors.gold,
              fontFamily: theme.fonts.heading,
            }}>
              🔥 {state.streak}d
            </div>
          )}

          {/* Progress pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            color: theme.colors.textMuted,
          }}>
            <span style={{ color: theme.colors.gold, fontWeight: 700 }}>{stats.totalActive}</span>
            <span>/ 114 Surahs</span>
          </div>
        </div>
      </header>

      {/* ── Tab Nav ─────────────────────────────────────────────── */}
      <nav style={{
        background: theme.colors.bgCard,
        borderBottom: `1px solid ${theme.colors.border}`,
        position: 'sticky',
        top: '58px',
        zIndex: 90,
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          overflowX: 'auto',
          padding: '0 20px',
          scrollbarWidth: 'none',
        }}>
          {TABS.map(tab => {
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '14px 16px',
                  background: 'none',
                  border: 'none',
                  borderBottom: `2px solid ${active ? theme.colors.gold : 'transparent'}`,
                  cursor: 'pointer',
                  color: active ? theme.colors.gold : theme.colors.textMuted,
                  fontFamily: theme.fonts.heading,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.15s, border-color 0.15s',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: '14px', lineHeight: 1 }}>{tab.icon}</span>
                {tab.label.toUpperCase()}
              </button>
            )
          })}
        </div>
      </nav>

      {/* ── Main Content ─────────────────────────────────────────── */}
      <main style={{ flex: 1 }}>
        {activeTab === 'dashboard' && (
          <DashboardTab
            state={state}
            stats={stats}
            onLogSession={() => setSessionModalOpen(true)}
          />
        )}
        {activeTab === 'surah' && (
          <SurahTrackerTab
            state={state}
            onOpenSurah={openSurahModal}
          />
        )}
        {activeTab === 'guide' && <GuideTab />}
        {activeTab === 'principles' && <PrinciplesTab />}
        {activeTab === 'schedule' && <ScheduleTab />}
      </main>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer style={{
        borderTop: `1px solid ${theme.colors.border}`,
        padding: '14px 20px',
        textAlign: 'center',
        fontSize: '11px',
        color: theme.colors.textFaint,
        fontFamily: theme.fonts.body,
      }}>
        <span style={{ fontFamily: theme.fonts.arabic, fontSize: '14px', color: theme.colors.goldDim }}>
          وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
        </span>
        <span style={{ margin: '0 8px', color: theme.colors.border }}>·</span>
        Recite the Quran with measured recitation — 73:4
      </footer>

      {/* ── Modals ───────────────────────────────────────────────── */}
      <SessionModal
        isOpen={sessionModalOpen}
        onClose={() => setSessionModalOpen(false)}
        onLog={logSession}
      />

      <SurahModal
        isOpen={surahModalNum !== null}
        onClose={closeSurahModal}
        surahNumber={surahModalNum}
        progress={surahModalNum ? getSurahProgress(surahModalNum) : null}
        onUpdate={updateSurah}
      />
    </div>
  )
}
