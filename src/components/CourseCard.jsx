import CountdownBadge from './CountdownBadge'
import ProgressBar from './ProgressBar'
import { getCourseProgress } from '../utils/dataModel'
import { formatDate } from '../utils/dateHelpers'

const buttonBase =
  'rounded-md px-3 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

// Tek bir dersin kartı. Soldaki renk şeridi dersin rengini gösterir.
export default function CourseCard({ course, isEditing, onEdit, onDelete, onOpen }) {
  const { done, total, percent } = getCourseProgress(course)

  return (
    <article
      className={`flex h-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 transition ${isEditing ? 'ring-2 ring-blue-400' : 'ring-slate-200 hover:shadow-md'}`}
    >
      <div className="w-2 shrink-0" style={{ backgroundColor: course.color }} aria-hidden="true" />

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold break-words text-slate-800">{course.name}</h3>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span>
            Sınav: <time dateTime={course.examDate}>{formatDate(course.examDate)}</time>
          </span>
          <CountdownBadge examDate={course.examDate} />
        </p>

        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-slate-500">
            <span>{total === 0 ? 'Konu yok' : `${done}/${total} konu`}</span>
            <span>%{percent}</span>
          </div>
          <ProgressBar percent={percent} color={course.color} label={`${course.name} ilerlemesi`} />
        </div>

        {/* mt-auto: butonları kartın altına iter; yan yana kartlarda butonlar aynı hizada durur */}
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${course.name} konularını aç`}
            className={`${buttonBase} bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500`}
          >
            Konular
          </button>
          <button
            type="button"
            onClick={onEdit}
            aria-label={`${course.name} dersini düzenle`}
            className={`${buttonBase} bg-slate-100 text-slate-700 hover:bg-slate-200 focus-visible:ring-blue-500`}
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`${course.name} dersini sil`}
            className={`${buttonBase} text-red-600 hover:bg-red-50 focus-visible:ring-red-500`}
          >
            Sil
          </button>
        </div>
      </div>
    </article>
  )
}
