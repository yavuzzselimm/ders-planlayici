import { formatMinutes } from '../utils/studyStats'
import { card } from '../utils/styles'

// Son 7 günde hangi derse ne kadar çalışıldı: yatay çubuklar, en çoktan en aza.
// Renkler grafiktekiyle aynı olduğu için grafiğin açıklaması (lejantı) olarak da işe yarar.
export default function CourseTimeList({ courseTotals }) {
  const max = courseTotals[0]?.minutes ?? 0

  return (
    <section className={card} aria-labelledby="course-time-heading">
      <h3 id="course-time-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
        📚 Derslere göre
      </h3>
      {courseTotals.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Son 7 günde kayıtlı çalışma yok.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {courseTotals.map(({ course, minutes }) => (
            <li key={course.id}>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: course.color }}
                  />
                  <span className="truncate">{course.name}</span>
                </span>
                <span className="shrink-0 font-medium text-slate-500 dark:text-slate-400">
                  {formatMinutes(minutes)}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(minutes / max) * 100}%`, backgroundColor: course.color }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
