import { useState, useEffect, useCallback } from 'react'
import { storage } from '../utils/storage'
import { SURAH_DATA } from '../data/quranData'

const DEFAULT_SURAH_PROGRESS = SURAH_DATA.map(surah => ({
  surahNumber: surah.number,
  ring: 0,
  mastery: 0,
  memorizedFrom: null,
  memorizedTo: null,
  lastReviewed: null,
  dateStarted: null,
  notes: '',
}))

const DEFAULT_STATE = {
  surahProgress: DEFAULT_SURAH_PROGRESS,
  sessions: [],
  streak: 0,
  lastSessionDate: null,
  totalSessions: 0,
}

function buildInitialState() {
  const saved = storage.load()
  if (!saved) return DEFAULT_STATE
  return {
    ...DEFAULT_STATE,
    ...saved,
    surahProgress: DEFAULT_SURAH_PROGRESS.map(def => {
      const savedSurah = (saved.surahProgress || []).find(s => s.surahNumber === def.surahNumber)
      return savedSurah ? { ...def, ...savedSurah } : def
    }),
  }
}

function computeStreak(lastSessionDate, currentStreak) {
  if (!lastSessionDate) return 1
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const last = new Date(lastSessionDate)
  last.setHours(0, 0, 0, 0)
  const diffDays = Math.round((today - last) / 86400000)
  if (diffDays === 0) return currentStreak         // same day — preserve
  if (diffDays === 1) return currentStreak + 1      // consecutive — extend
  return 1                                          // gap — reset
}

export function useAppState() {
  const [state, setState] = useState(buildInitialState)

  // Persist every change
  useEffect(() => {
    storage.save(state)
  }, [state])

  const logSession = useCallback((session) => {
    const todayIso = new Date().toISOString()
    const todayDate = new Date().toDateString()

    setState(prev => {
      const newStreak = prev.lastSessionDate === todayDate
        ? prev.streak
        : computeStreak(prev.lastSessionDate, prev.streak)

      const newSession = {
        id: Date.now(),
        date: todayIso,
        ...session,
      }

      // Update lastReviewed on referenced surahs
      const updatedSurahProgress = prev.surahProgress.map(s => {
        if (session.surahNumbers && session.surahNumbers.includes(s.surahNumber)) {
          return { ...s, lastReviewed: todayIso }
        }
        return s
      })

      return {
        ...prev,
        surahProgress: updatedSurahProgress,
        sessions: [newSession, ...prev.sessions].slice(0, 200),
        streak: newStreak,
        lastSessionDate: todayDate,
        totalSessions: prev.totalSessions + 1,
      }
    })
  }, [])

  const updateSurah = useCallback((surahNumber, updates) => {
    setState(prev => ({
      ...prev,
      surahProgress: prev.surahProgress.map(s =>
        s.surahNumber === surahNumber ? { ...s, ...updates } : s
      ),
    }))
  }, [])

  const getSurahProgress = useCallback((surahNumber) => {
    return state.surahProgress.find(s => s.surahNumber === surahNumber) || DEFAULT_SURAH_PROGRESS[surahNumber - 1]
  }, [state.surahProgress])

  const stats = (() => {
    const active = state.surahProgress.filter(s => s.ring > 0)
    const mastered = state.surahProgress.filter(s => s.ring === 3)
    const ring1 = state.surahProgress.filter(s => s.ring === 1)
    const ring2 = state.surahProgress.filter(s => s.ring === 2)
    const ring3 = state.surahProgress.filter(s => s.ring === 3)
    const withMastery = state.surahProgress.filter(s => s.mastery > 0)
    const avgMastery = withMastery.length
      ? withMastery.reduce((sum, s) => sum + s.mastery, 0) / withMastery.length
      : 0

    const today = new Date().toDateString()
    const sessionsToday = state.sessions.filter(s => new Date(s.date).toDateString() === today).length

    const completionPct = Math.round((ring3.length / 114) * 100)

    return {
      totalActive: active.length,
      totalMastered: mastered.length,
      ring1Count: ring1.length,
      ring2Count: ring2.length,
      ring3Count: ring3.length,
      avgMastery: Math.round(avgMastery * 10) / 10,
      sessionsToday,
      completionPct,
    }
  })()

  return {
    state,
    stats,
    logSession,
    updateSurah,
    getSurahProgress,
  }
}
