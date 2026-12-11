import { useId } from 'react'
import ProgressRing from './ProgressRing'
import { POMODORO_MODES, WORKS_BEFORE_LONG_BREAK, durationMs, formatClock } from '../utils/pomodoro'
import { card, primaryButton } from '../utils/styles'

const secondaryButton =
  'rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'

// Halkanın rengi moda göre: çalışma kırmızı (domates 🍅), molalar yeşil.
const RING_COLORS = { work: '#ef4444', shortBreak: '#10b981', longBreak: '#0ea5e9' }

// Pomodoro kartı: 25 dk çalışma, 5 dk mola; 4 çalışmada bir 15 dk uzun mola.
// Çalışma bitince süre seçili derse otomatik kaydedilir. Sayacın kendisi usePomodoro hook'unda.
export default function PomodoroTimer({ pomodoro, courses }) {
  const id = useId()
  const { state, remainingMs, message } = pomodoro
  const isRunning = state.status === 'running'
  const isWork = state.mode === 'work'
  // Seçili ders silinmişse ilk derse düş.
  const courseId = courses.some((c) => c.id === state.courseId) ? state.courseId : courses[0]?.id
  const elapsedPercent = Math.round((1 - remainingMs / durationMs(state.mode)) * 100)

  return (
    <section className={card} aria-labelledby={`${id}-heading`}>
      <div className="flex items-center justify-between gap-2">
        <h3 id={`${id}-heading`} className="text-lg font-bold text-slate-900 dark:text-slate-100">
          🍅 Pomodoro
        </h3>
        {/* Uzun molaya kalan: dolu nokta = bu sette tamamlanan çalışma */}
        <span
          className="flex gap-1"
          title={`${state.completedWork}/${WORKS_BEFORE_LONG_BREAK} çalışma; 4'te bir uzun mola`}
        >
          <span className="sr-only">
            Bu sette {state.completedWork}/{WORKS_BEFORE_LONG_BREAK} çalışma tamamlandı
          </span>
          {Array.from({ length: WORKS_BEFORE_LONG_BREAK }, (_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full ${i < state.completedWork ? 'bg-red-500' : 'bg-slate-200 dark:bg-slate-700'}`}
            />
          ))}
        </span>
      </div>

      {/* Mod seçimi. Çalışırken değiştirmek sayacı sıfırlayacağı için kilitli. */}
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-slate-900/5 dark:bg-white/10 p-1">
        {Object.entries(POMODORO_MODES).map(([mode, { label }]) => (
          <button
            key={mode}
            type="button"
            disabled={isRunning}
            aria-pressed={state.mode === mode}
            onClick={() => pomodoro.changeMode(mode)}
            className={`rounded-xl px-2 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed sm:text-sm ${state.mode === mode ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 enabled:hover:text-slate-900 dark:enabled:hover:text-white disabled:opacity-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <ProgressRing
          percent={elapsedPercent}
          size={176}
          strokeWidth={12}
          color={RING_COLORS[state.mode]}
          trackClassName="stroke-slate-100 dark:stroke-slate-800"
          textClassName="text-slate-900 dark:text-slate-100"
        >
          {/* role="timer": ekran okuyucu her saniye okumaz, istenince okur */}
          <span role="timer" className="text-center">
            <span className="block text-4xl tabular-nums">{formatClock(remainingMs)}</span>
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              {POMODORO_MODES[state.mode].label}
            </span>
          </span>
        </ProgressRing>
      </div>

      {isWork && (
        <div className="mt-5">
          <label
            htmlFor={`${id}-course`}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Hangi derse çalışıyorsun?
          </label>
          <select
            id={`${id}-course`}
            value={courseId}
            disabled={isRunning}
            onChange={(event) => pomodoro.changeCourse(event.target.value)}
            className="mt-1 block h-11 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:opacity-60"
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        {isRunning ? (
          <button type="button" onClick={pomodoro.pause} className={`flex-1 ${primaryButton}`}>
            ⏸ Duraklat
          </button>
        ) : (
          <button
            type="button"
            onClick={() => pomodoro.start(courseId)}
            className={`flex-1 ${primaryButton}`}
          >
            ▶ {state.status === 'paused' ? 'Devam et' : 'Başlat'}
          </button>
        )}
        <button
          type="button"
          onClick={pomodoro.reset}
          disabled={state.status === 'idle'}
          className={`${secondaryButton} disabled:opacity-50`}
        >
          Sıfırla
        </button>
      </div>

      <p
        role="status"
        className="mt-3 min-h-5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
      >
        {message}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Çalışma süresi dolunca 25 dk otomatik olarak seçili derse kaydedilir. Başka sekmeye geçsen
        ya da sayfayı yenilesen de sayaç devam eder.
      </p>
    </section>
  )
}
