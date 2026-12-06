import { formatDate } from '../utils/dateHelpers'

// Tek bir dersin kartı. Soldaki renk şeridi dersin rengini gösterir.
export default function CourseCard({ course, isEditing, onEdit, onDelete }) {
  const buttonBase =
    'rounded-md px-3 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

  return (
    <article
      className={`flex h-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 transition ${isEditing ? 'ring-2 ring-blue-400' : 'ring-slate-200 hover:shadow-md'}`}
    >
      <div className="w-2 shrink-0" style={{ backgroundColor: course.color }} aria-hidden="true" />

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold break-words text-slate-800">{course.name}</h3>
        <p className="mt-1 text-sm text-slate-500">
          Sınav: <time dateTime={course.examDate}>{formatDate(course.examDate)}</time>
        </p>

        <div className="mt-4 flex gap-2 pt-1">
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
