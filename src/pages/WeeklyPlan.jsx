import EmptyState from '../components/EmptyState'
import ExamEveNote from '../components/ExamEveNote'
import TaskItem from '../components/TaskItem'
import UnscheduledWarning from '../components/UnscheduledWarning'
import { formatHours } from '../utils/dataModel'
import { startOfToday } from '../utils/dateHelpers'
import { getPlanDays, summarizeTasks } from '../utils/planner'
import { card } from '../utils/styles'

// Gün başlığı: "Bugün", "Yarın" ya da "Çarşamba"; altında "9 Aralık".
function dayTitle(index, date) {
  if (index === 0) return 'Bugün'
  if (index === 1) return 'Yarın'
  return date.toLocaleDateString('tr-TR', { weekday: 'long' })
}

// Haftalık plan: bugünden başlayan 7 gün, her günün önerilen konuları.
export default function WeeklyPlan({ courses, onToggleTopic, onOpenCourse, onGoToCourses }) {
  const { days, unscheduled } = getPlanDays(courses, 7, startOfToday())
  const weekTotal = days.reduce((sum, day) => sum + day.tasks.length, 0)

  if (courses.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <EmptyState
          title="Henüz ders yok"
          description="Çalışma planı oluşturmak için önce bir ders ve konularını ekle."
          action={{ label: 'İlk dersini ekle', onClick: onGoToCourses }}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <header>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
          Haftalık plan
        </h2>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Plan sınav tarihlerine göre kuruldu: her sınavdan önceki gün sadece o derse ayrılır, diğer
          günlerde konular sınava kadar eşit tempoyla yayılır ve dersler karışık çalışılır. Aynı
          derste zor konular önce gelir.
        </p>
      </header>

      <UnscheduledWarning tasks={unscheduled} />

      {weekTotal === 0 && unscheduled.length === 0 && (
        <p className={`${card} text-center text-slate-500 dark:text-slate-400`}>
          Bu hafta için planlanacak konu yok. Yaklaşan sınavı olan derslere konu ekleyebilirsin.
        </p>
      )}

      <ol className="space-y-4">
        {days.map((day, index) => {
          const { hours, done, total } = summarizeTasks(day.tasks)
          return (
            <li
              key={day.iso}
              className={`${card} ${index === 0 ? 'outline-2 outline-indigo-400' : ''}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 capitalize">
                  {dayTitle(index, day.date)}
                  <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400 normal-case">
                    {day.date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}
                  </span>
                </h3>
                {total > 0 && (
                  <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {done}/{total} görev · {formatHours(hours)}
                  </span>
                )}
              </div>

              {day.eves.length > 0 && (
                <div className="mt-3">
                  <ExamEveNote eves={day.eves} />
                </div>
              )}

              {total === 0 ? (
                day.eves.length === 0 && (
                  <p className="mt-3 text-sm text-slate-400">
                    Boş gün, dinlen ya da tekrar yap. ☕
                  </p>
                )
              ) : (
                <ul className="mt-3 space-y-2">
                  {day.tasks.map((task) => (
                    <li key={task.topic.id}>
                      <TaskItem
                        task={task}
                        dayOffset={index}
                        onToggle={() => onToggleTopic(task.course.id, task.topic.id)}
                        onOpenCourse={() => onOpenCourse(task.course.id)}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
