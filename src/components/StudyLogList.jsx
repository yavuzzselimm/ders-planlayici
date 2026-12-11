import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { formatMinutes, formatRelativeDay, sortLogsNewestFirst } from '../utils/studyStats'
import { card } from '../utils/styles'

// İlk açılışta gösterilen kayıt sayısı; geri kalanı "Tümünü göster" ile açılır.
const INITIAL_VISIBLE = 8

// Son çalışma kayıtları, en yeni üstte. Her kayıt onaylı olarak silinebilir.
export default function StudyLogList({ logs, courses, onDelete }) {
  const [showAll, setShowAll] = useState(false)
  const [deleting, setDeleting] = useState(null) // silinmesi onay bekleyen kayıt

  const courseById = new Map(courses.map((course) => [course.id, course]))
  const sorted = sortLogsNewestFirst(logs)
  const visible = showAll ? sorted : sorted.slice(0, INITIAL_VISIBLE)
  const describe = (log) =>
    `${formatRelativeDay(log.date)} · ${courseById.get(log.courseId)?.name} · ${formatMinutes(log.minutes)}`

  return (
    <section className={card} aria-labelledby="study-log-heading">
      <div className="flex items-baseline justify-between gap-2">
        <h3 id="study-log-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          🗒️ Son kayıtlar
        </h3>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {logs.length} kayıt
        </span>
      </div>

      {logs.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Henüz kayıt yok. İlk çalışmanı formdan ekle.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {visible.map((log) => {
            const course = courseById.get(log.courseId)
            return (
              <li key={log.id} className="flex items-center gap-3 py-2.5">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: course.color }}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {course.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatRelativeDay(log.date)}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {formatMinutes(log.minutes)}
                </span>
                <button
                  type="button"
                  onClick={() => setDeleting(log)}
                  aria-label={`${describe(log)} kaydını sil`}
                  className="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  Sil
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {sorted.length > INITIAL_VISIBLE && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="mt-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
        >
          {showAll ? 'Daha az göster' : `Tümünü göster (${sorted.length})`}
        </button>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title="Çalışma kaydı silinsin mi?"
        message={deleting && `${describe(deleting)} kaydı silinecek. Bu işlem geri alınamaz.`}
        onConfirm={() => {
          onDelete(deleting.id)
          setDeleting(null)
        }}
        onCancel={() => setDeleting(null)}
      />
    </section>
  )
}
