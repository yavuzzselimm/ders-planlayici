import CourseAvatar from './CourseAvatar'
import ProgressBar from './ProgressBar'
import { withAlpha } from '../utils/color'
import { getCourseProgress } from '../utils/dataModel'
import { formatDate } from '../utils/dateHelpers'
import { urgencyText } from '../utils/styles'

// Kalan günü iki parçaya böler: büyük sayı + küçük açıklama ("2" + "gün kaldı").
function splitDays(days) {
  if (days === null) return { big: '—', small: 'tarih yok' }
  if (days === 0) return { big: 'Bugün', small: 'sınav günü' }
  if (days < 0) return { big: Math.abs(days), small: 'gün önce' }
  return { big: days, small: 'gün kaldı' }
}

// Paneldeki tek sınav satırı. Zemini dersin renginin çok açık tonu; tıklayınca detay açılır.
export default function ExamRow({ course, days, onOpen }) {
  const { done, total, percent } = getCourseProgress(course)
  const { big, small } = splitDays(days)

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-4 rounded-2xl p-4 text-left ring-1 ring-slate-900/5 dark:ring-white/10 transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      style={{ backgroundColor: withAlpha(course.color, 0.07) }}
    >
      <CourseAvatar course={course} />

      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold text-slate-900 dark:text-slate-100">
          {course.name}
        </span>
        <span className="block text-sm text-slate-500 dark:text-slate-400">
          {formatDate(course.examDate)} · {total === 0 ? 'Konu yok' : `${done}/${total} konu`}
        </span>
        <span className="mt-2 block">
          <ProgressBar percent={percent} color={course.color} label={`${course.name} ilerlemesi`} />
        </span>
      </span>

      <span className="w-20 shrink-0 text-right">
        <span className={`block text-2xl leading-none font-extrabold ${urgencyText(days)}`}>
          {big}
        </span>
        <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
          {small}
        </span>
      </span>
    </button>
  )
}
