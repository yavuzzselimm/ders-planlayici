// Pomodoro sayacının mantığı. Hepsi saf fonksiyon: aynı girdi -> aynı çıktı, saat dışarıdan
// (now) verilir. Böylece Node ile, beklemeden test edilebilir.
//
// Neden kalan süreyi her saniye 1 azaltmıyoruz? Tarayıcı arka plandaki sekmelerde zamanlayıcıları
// yavaşlatır; sayaç geri kalırdı. Bunun yerine BİTİŞ ANINI (endsAt) saklıyoruz ve kalan süreyi
// her seferinde "endsAt - şimdi" diye hesaplıyoruz. Sayfa yenilense bile doğru kalır.

const MINUTE = 60 * 1000

export const POMODORO_MODES = {
  work: { label: 'Çalışma', minutes: 25 },
  shortBreak: { label: 'Kısa mola', minutes: 5 },
  longBreak: { label: 'Uzun mola', minutes: 15 },
}
// Her 4 çalışmadan sonra uzun mola.
export const WORKS_BEFORE_LONG_BREAK = 4

export function durationMs(mode) {
  return POMODORO_MODES[mode].minutes * MINUTE
}

// status: 'idle' (hiç başlamadı / sıfırlandı) | 'running' | 'paused'
// endsAt sadece running iken dolu; remainingMs sadece running DEĞİLken anlamlı.
export function createPomodoroState(courseId = '') {
  return {
    mode: 'work',
    status: 'idle',
    endsAt: null,
    remainingMs: durationMs('work'),
    completedWork: 0, // bu setteki tamamlanan çalışma sayısı (4'te uzun mola)
    courseId,
  }
}

export function getRemainingMs(state, now) {
  if (state.status !== 'running') return state.remainingMs
  return Math.max(0, state.endsAt - now)
}

export function startTimer(state, now) {
  if (state.status === 'running') return state
  return { ...state, status: 'running', endsAt: now + state.remainingMs }
}

export function pauseTimer(state, now) {
  if (state.status !== 'running') return state
  return { ...state, status: 'paused', endsAt: null, remainingMs: getRemainingMs(state, now) }
}

// Aynı modun süresini baştan başlatmaya hazırlar (çalıştırmaz).
export function resetTimer(state) {
  return { ...state, status: 'idle', endsAt: null, remainingMs: durationMs(state.mode) }
}

export function switchMode(state, mode) {
  return resetTimer({ ...state, mode })
}

export function isFinished(state, now) {
  return state.status === 'running' && now >= state.endsAt
}

/**
 * Süre dolunca çağrılır. Dönen: { state, workedMinutes }
 * Çalışma bittiyse workedMinutes = 25 (kayda eklenecek), mola bittiyse 0.
 * Sıradaki mod hazırlanır ama otomatik başlamaz; kullanıcı hazır olunca başlatır.
 */
export function finishTimer(state) {
  if (state.mode !== 'work') {
    return { state: switchMode(state, 'work'), workedMinutes: 0 }
  }
  const completedWork = state.completedWork + 1
  const isLong = completedWork >= WORKS_BEFORE_LONG_BREAK
  const next = switchMode(
    { ...state, completedWork: isLong ? 0 : completedWork },
    isLong ? 'longBreak' : 'shortBreak',
  )
  return { state: next, workedMinutes: POMODORO_MODES.work.minutes }
}

// 754000 ms -> "12:34" (yukarı yuvarlar: 0,4 saniye kaldıysa "00:01" görünür, 00:00 sadece bitişte)
export function formatClock(ms) {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

// LocalStorage'dan okunan durumu güvenli hale getirir; bozuksa baştan başlar.
export function normalizePomodoroState(raw) {
  const fresh = createPomodoroState()
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return fresh
  if (!Object.hasOwn(POMODORO_MODES, raw.mode)) return fresh
  const courseId = typeof raw.courseId === 'string' ? raw.courseId : ''
  const completedWork =
    Number.isInteger(raw.completedWork) &&
    raw.completedWork >= 0 &&
    raw.completedWork < WORKS_BEFORE_LONG_BREAK
      ? raw.completedWork
      : 0
  const base = { ...switchMode(fresh, raw.mode), completedWork, courseId }

  if (raw.status === 'running' && Number.isFinite(raw.endsAt)) {
    return { ...base, status: 'running', endsAt: raw.endsAt }
  }
  const maxMs = durationMs(raw.mode)
  if (raw.status === 'paused' && Number.isFinite(raw.remainingMs)) {
    return { ...base, status: 'paused', remainingMs: Math.min(maxMs, Math.max(0, raw.remainingMs)) }
  }
  return base
}
