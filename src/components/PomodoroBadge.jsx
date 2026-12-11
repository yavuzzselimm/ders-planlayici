import { POMODORO_MODES, formatClock } from '../utils/pomodoro'

// Başlıktaki küçük sayaç: pomodoro çalışırken (ya da duraklatılmışken) başka sekmede olsan da
// kalan süre görünür. Tıklayınca İstatistik sekmesindeki sayaca gider.
export default function PomodoroBadge({ state, remainingMs, onClick }) {
  const isPaused = state.status === 'paused'
  const label = POMODORO_MODES[state.mode].label

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Pomodoro: ${label}, ${formatClock(remainingMs)} kaldı${isPaused ? ', duraklatıldı' : ''}. Sayaca git.`}
      className="flex h-10 items-center gap-1.5 rounded-xl bg-red-50 dark:bg-red-500/15 px-3 text-sm font-bold text-red-700 dark:text-red-300 tabular-nums transition hover:bg-red-100 dark:hover:bg-red-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <span aria-hidden="true">{state.mode === 'work' ? '🍅' : '☕'}</span>
      <span aria-hidden="true">{formatClock(remainingMs)}</span>
      {isPaused && <span aria-hidden="true">⏸</span>}
    </button>
  )
}
