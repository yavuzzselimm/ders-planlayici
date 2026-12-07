import CalendarDay from '../components/CalendarDay'
import EmptyState from '../components/EmptyState'
import ExamRow from '../components/ExamRow'
import {
  WEEKDAY_LABELS,
  formatMonthTitle,
  getMonthGrid,
  groupExamsByDate,
  shiftMonth,
} from '../utils/calendar'
import { daysUntil, startOfToday, toISODate } from '../utils/dateHelpers'
import { card } from '../utils/styles'

const navButton =
  'grid h-10 w-10 place-items-center rounded-xl bg-white dark:bg-slate-900 text-lg font-bold text-slate-700 dark:text-slate-300 shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:text-indigo-700 dark:hover:text-indigo-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'

// Sınav Takvimi ekranı: aylık takvim + o ayın sınav listesi.
export default function ExamCalendar({
  courses,
  month,
  onMonthChange,
  onOpenCourse,
  onGoToCourses,
}) {
  const today = startOfToday()
  const todayIso = toISODate(today)
  // Gösterilen ay App'te tutulur: detaya gidip "Geri" deyince takvim aynı ayda açılsın diye.
  // (Bu bileşen detay açıkken ekrandan kalkar; state burada olsaydı sıfırlanırdı.)
  // month null ise bu ay gösterilir.
  const visible = month ?? { year: today.getFullYear(), month: today.getMonth() }

  if (courses.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <EmptyState
          title="Takvim boş"
          description="Ders ekleyip sınav tarihini girince burada görünecek."
          action={{ label: 'Ders ekle', onClick: onGoToCourses }}
        />
      </div>
    )
  }

  const grid = getMonthGrid(visible.year, visible.month)
  const examsByDate = groupExamsByDate(courses)
  // "2026-12" ile başlayan tarihler bu aya aittir; listeyi tarihe göre sıralıyoruz.
  const monthPrefix = toISODate(new Date(visible.year, visible.month, 1)).slice(0, 7)
  const monthExams = courses
    .filter((course) => course.examDate.startsWith(monthPrefix))
    .sort((a, b) => a.examDate.localeCompare(b.examDate))

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <section className={card} aria-labelledby="calendar-heading">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              Sınav Takvimi
            </p>
            {/* aria-live: ay değişince ekran okuyucu yeni ayı okur */}
            <h2
              id="calendar-heading"
              aria-live="polite"
              className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 capitalize"
            >
              {formatMonthTitle(visible.year, visible.month)}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onMonthChange(shiftMonth(visible, -1))}
              aria-label="Önceki ay"
              className={navButton}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => onMonthChange(null)}
              className="h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 px-4 text-sm font-semibold text-indigo-700 dark:text-indigo-300 transition hover:bg-indigo-100 dark:hover:bg-indigo-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Bugün
            </button>
            <button
              type="button"
              onClick={() => onMonthChange(shiftMonth(visible, 1))}
              aria-label="Sonraki ay"
              className={navButton}
            >
              ›
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="mb-2 grid grid-cols-7 gap-1 sm:gap-2">
          {WEEKDAY_LABELS.map((label) => (
            <span
              key={label}
              className="text-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase"
            >
              {label}
            </span>
          ))}
        </div>

        <ol className="grid grid-cols-7 gap-1 sm:gap-2">
          {grid.map((date) => {
            const iso = toISODate(date)
            return (
              <CalendarDay
                key={iso}
                date={date}
                isoDate={iso}
                inMonth={date.getMonth() === visible.month}
                isToday={iso === todayIso}
                isPast={date < today}
                exams={examsByDate[iso] ?? []}
                onOpenCourse={onOpenCourse}
              />
            )
          })}
        </ol>
      </section>

      <section className={card} aria-labelledby="month-exams-heading">
        <h2
          id="month-exams-heading"
          className="mb-4 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          Bu aydaki sınavlar
        </h2>
        {monthExams.length === 0 ? (
          <p className="py-2 text-sm text-slate-500 dark:text-slate-400">Bu ay sınav yok.</p>
        ) : (
          <ul className="space-y-3">
            {monthExams.map((course) => (
              <li key={course.id}>
                <ExamRow
                  course={course}
                  days={daysUntil(course.examDate, today)}
                  onOpen={() => onOpenCourse(course.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
