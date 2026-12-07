import ExamEveNote from './ExamEveNote'
import ProgressBar from './ProgressBar'
import TaskItem from './TaskItem'
import UnscheduledWarning from './UnscheduledWarning'
import { formatHours } from '../utils/dataModel'
import { summarizeTasks } from '../utils/planner'
import { card } from '../utils/styles'

// Paneldeki "Bugün ne çalışmalıyım?" kartı. Görevler planner.js'ten gelir;
// onay kutusu konuyu tamamlandı yapar (ders detayındaki kutuyla aynı veri).
export default function TodayTasks({
  tasks,
  eves,
  unscheduled,
  onToggleTopic,
  onOpenCourse,
  onGoToPlan,
}) {
  const { hours, done, total } = summarizeTasks(tasks)
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  const allDone = total > 0 && done === total

  return (
    <section className={card} aria-labelledby="today-heading">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="today-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Bugün ne çalışmalıyım?
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {total === 0
              ? 'Sınavlara göre senin için hazırlanan günlük plan'
              : `${done}/${total} görev · toplam ${formatHours(hours)}`}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToPlan}
          className="rounded-xl px-3 py-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Haftalık plan →
        </button>
      </div>

      {eves.length > 0 && (
        <div className="mt-4">
          <ExamEveNote eves={eves} />
        </div>
      )}

      {unscheduled.length > 0 && (
        <div className="mt-4">
          <UnscheduledWarning tasks={unscheduled} />
        </div>
      )}

      {total > 0 && (
        <div className="mt-4">
          <ProgressBar percent={percent} label="Bugünün görevleri ilerlemesi" />
        </div>
      )}

      {total === 0 ? (
        <p className="mt-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Bugün için önerilen konu yok. Yaklaşan sınavı olan derslere konu ekleyince burada
          görünecek.
        </p>
      ) : (
        <>
          {allDone && (
            <p className="mt-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              🎉 Bugünün tüm görevlerini bitirdin, harika!
            </p>
          )}
          <ul className="mt-4 space-y-2">
            {tasks.map((task) => (
              <li key={task.topic.id}>
                <TaskItem
                  task={task}
                  onToggle={() => onToggleTopic(task.course.id, task.topic.id)}
                  onOpenCourse={() => onOpenCourse(task.course.id)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
