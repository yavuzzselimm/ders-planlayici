import { useEffect, useRef, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { toISODate } from '../utils/dateHelpers'
import {
  POMODORO_MODES,
  createPomodoroState,
  finishTimer,
  formatClock,
  getRemainingMs,
  isFinished,
  normalizePomodoroState,
  pauseTimer,
  resetTimer,
  startTimer,
  switchMode,
} from '../utils/pomodoro'

const POMODORO_KEY = 'planlayici-pomodoro'
const APP_TITLE = 'Ders Planlayıcı'

// Süre dolunca kısa bir "ding" sesi. Ses dosyası yok: tarayıcının Web Audio API'si ile üretiyoruz.
// Tarayıcılar sesi ancak kullanıcı bir şeye tıkladıktan sonra çaldırır; bu yüzden AudioContext
// "Başlat"a basınca oluşturulur (audioRef).
function playChime(audioContext) {
  if (!audioContext) return
  const now = audioContext.currentTime
  ;[0, 0.25].forEach((delay) => {
    const oscillator = audioContext.createOscillator()
    const gain = audioContext.createGain()
    oscillator.frequency.value = 880
    gain.gain.setValueAtTime(0.2, now + delay)
    gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.2)
    oscillator.connect(gain).connect(audioContext.destination)
    oscillator.start(now + delay)
    oscillator.stop(now + delay + 0.2)
  })
}

/**
 * Pomodoro sayacı. App'te kullanılır ki sekme değişince sayaç durmasın; durum LocalStorage'da
 * tutulduğu için sayfa yenilense de kaldığı yerden devam eder.
 * onWorkComplete({ courseId, date, minutes }): bir çalışma bitince çağrılır (kayda eklemek için).
 * Kayıt eklendiyse true dönmeli (ders bu arada silinmişse false).
 */
export function usePomodoro(onWorkComplete) {
  const [state, setState] = useLocalStorage(
    POMODORO_KEY,
    createPomodoroState,
    normalizePomodoroState,
  )
  const [now, setNow] = useState(() => Date.now())
  const [message, setMessage] = useState('')
  const audioRef = useRef(null)
  // Aynı bitişi iki kez kaydetmemek için (React geliştirme modunda efektler iki kez çalışabilir).
  const finishedEndsAtRef = useRef(null)

  // Sayaç çalışırken yarım saniyede bir "şimdi"yi güncelle; ekran buna göre yeniden çizilir.
  useEffect(() => {
    if (state.status !== 'running') return
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(timer)
  }, [state.status])

  // Süre doldu mu? (Sayfa kapalıyken dolmuşsa da açılınca burada yakalanır.)
  useEffect(() => {
    if (!isFinished(state, now) || finishedEndsAtRef.current === state.endsAt) return
    finishedEndsAtRef.current = state.endsAt
    const { state: next, workedMinutes } = finishTimer(state)
    if (workedMinutes > 0) {
      // Kayıt, sürenin BİTTİĞİ güne yazılır (gece yarısını geçen bir pomodoro ertesi güne düşer).
      const saved = onWorkComplete({
        courseId: state.courseId,
        date: toISODate(new Date(state.endsAt)),
        minutes: workedMinutes,
      })
      setMessage(
        saved
          ? `Süre doldu! ${workedMinutes} dk kayda eklendi. Mola zamanı ☕`
          : 'Süre doldu! Ders silindiği için süre kaydedilemedi. Mola zamanı ☕',
      )
    } else {
      setMessage('Mola bitti. Hazırsan yeni bir çalışmaya başla 💪')
    }
    playChime(audioRef.current)
    setState(next)
  }, [now, state, onWorkComplete, setState])

  const remainingMs = getRemainingMs(state, now)

  // Sekme başlığında kalan süre: başka sekmedeyken de görünsün.
  useEffect(() => {
    document.title =
      state.status === 'idle'
        ? APP_TITLE
        : `${formatClock(remainingMs)} · ${POMODORO_MODES[state.mode].label} – ${APP_TITLE}`
  }, [remainingMs, state.status, state.mode])

  // courseId: hangi derse çalışılacağı, başlatırken sabitlenir.
  function start(courseId) {
    // Sesi çalabilmek için AudioContext kullanıcı tıklamasıyla oluşturulmalı.
    if (!audioRef.current && window.AudioContext) audioRef.current = new window.AudioContext()
    const current = Date.now()
    setNow(current)
    setMessage('')
    setState((prev) => startTimer({ ...prev, courseId: courseId ?? prev.courseId }, current))
  }

  return {
    state,
    remainingMs,
    message,
    start,
    pause: () => setState((prev) => pauseTimer(prev, Date.now())),
    reset: () => setState(resetTimer),
    changeMode: (mode) => {
      setMessage('')
      setState((prev) => switchMode(prev, mode))
    },
    changeCourse: (courseId) => setState((prev) => ({ ...prev, courseId })),
  }
}
