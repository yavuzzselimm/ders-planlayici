import { DAILY_STUDY_LIMIT_HOURS, formatHours } from '../utils/dataModel'
import { summarizeTasks } from '../utils/planner'

// Sınavından önce, günlük çalışma sınırı yüzünden hiçbir güne sığmayan konular için uyarı.
// Plan bunları gizlice bugüne yığmak yerine kullanıcıya açıkça söyler.
export default function UnscheduledWarning({ tasks }) {
  if (tasks.length === 0) return null
  const { hours } = summarizeTasks(tasks)

  return (
    <div
      role="alert"
      className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200 ring-1 ring-amber-200 dark:ring-amber-500/30"
    >
      <p className="font-semibold">
        ⚠️ {tasks.length} konu ({formatHours(hours)}) sınavından önce plana sığmadı.
      </p>
      <p className="mt-1">
        Günde en fazla {DAILY_STUDY_LIMIT_HOURS} saat planlanıyor. Bu konuları sınav öncesinde
        sığdıramıyoruz; süreleri gözden geçir ya da öncelik ver:
      </p>
      <ul className="mt-2 list-inside list-disc">
        {tasks.map(({ course, topic }) => (
          <li key={topic.id}>
            <span className="font-semibold">{course.name}</span>: {topic.title} (
            {formatHours(topic.estimatedHours)})
          </li>
        ))}
      </ul>
    </div>
  )
}
