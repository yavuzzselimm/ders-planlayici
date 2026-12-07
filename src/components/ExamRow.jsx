import CountdownBadge from './CountdownBadge'
import ProgressBar from './ProgressBar'
import { getCourseProgress } from '../utils/dataModel'
import { formatDate } from '../utils/dateHelpers'

// Paneldeki tek sınav satırı. Satırın tamamı bir buton: tıklayınca dersin detayı açılır.
export default function ExamRow({ course, onOpen }) {
  const { done, total, percent } = getCourseProgress(course)

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span
        className="h-10 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: course.color }}
        aria-hidden="true"
      />

      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="truncate font-medium text-slate-800">{course.name}</span>
          <CountdownBadge examDate={course.examDate} />
        </span>
        <span className="mt-0.5 block text-sm text-slate-500">
          {formatDate(course.examDate)} · {total === 0 ? 'Konu yok' : `${done}/${total} konu`}
        </span>
        <span className="mt-1.5 block">
          <ProgressBar percent={percent} color={course.color} label={`${course.name} ilerlemesi`} />
        </span>
      </span>
    </button>
  )
}
