import { withAlpha } from '../utils/color'
import { formatHours, getDifficulty } from '../utils/dataModel'
import { formatDaysLeft } from '../utils/dateHelpers'

// Plandaki tek görev: onay kutusu + konu adı + hangi ders, zorluk, süre, sınava kalan gün.
// Hem paneldeki "bugün" kartında hem haftalık planda kullanılır.
// dayOffset: görevin plandaki günü (0 = bugün, 3 = üç gün sonra). Sınava kalan gün o güne göre
// yazılır: 12 Aralık'taki sınav, 7 Aralık kartında "5 gün", 10 Aralık kartında "2 gün" görünür.
export default function TaskItem({ task, dayOffset = 0, onToggle, onOpenCourse }) {
  const { course, topic, daysToExam } = task
  const daysLeftOnThatDay = daysToExam - dayOffset
  const difficulty = getDifficulty(topic.difficulty)
  const checkboxId = `task-${topic.id}`

  return (
    <div
      className="flex items-start gap-3 rounded-2xl px-3 py-2.5 ring-1 ring-slate-900/5 dark:ring-white/10"
      style={{ backgroundColor: withAlpha(course.color, topic.done ? 0.03 : 0.08) }}
    >
      <input
        id={checkboxId}
        type="checkbox"
        checked={topic.done}
        onChange={onToggle}
        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer"
        style={{ accentColor: course.color }}
      />
      <div className="min-w-0 flex-1">
        <label
          htmlFor={checkboxId}
          className={`block cursor-pointer font-semibold break-words ${topic.done ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}
        >
          {topic.title}
        </label>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          {/* Ders adına tıklayınca o dersin detayı açılır */}
          <button
            type="button"
            onClick={onOpenCourse}
            className="inline-flex items-center gap-1.5 rounded font-semibold text-slate-700 dark:text-slate-300 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: course.color }}
            />
            {course.name}
          </button>
          <span className={`rounded-full px-2 py-0.5 font-medium ${difficulty.badgeClass}`}>
            {difficulty.label}
          </span>
          <span>{formatHours(topic.estimatedHours)}</span>
          <span>· Sınav: {formatDaysLeft(daysLeftOnThatDay).toLocaleLowerCase('tr-TR')}</span>
        </div>
      </div>
    </div>
  )
}
