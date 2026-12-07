import CountdownBadge from '../components/CountdownBadge'
import ProgressBar from '../components/ProgressBar'
import TopicForm from '../components/TopicForm'
import TopicList from '../components/TopicList'
import { formatHours, getCourseProgress } from '../utils/dataModel'
import { formatDate } from '../utils/dateHelpers'

// Ders Detayı ekranı: ders bilgisi, ilerleme çubuğu ve konu listesi.
// Veriyi değiştirmez; değişiklikleri üst bileşene (App) olay fonksiyonlarıyla bildirir.
export default function CourseDetail({
  course,
  onBack,
  onAddTopic,
  onToggleTopic,
  onUpdateTopic,
  onDeleteTopic,
}) {
  const { done, total, percent } = getCourseProgress(course)
  const totalHours = course.topics.reduce((sum, topic) => sum + topic.estimatedHours, 0)
  const remainingHours = course.topics
    .filter((topic) => !topic.done)
    .reduce((sum, topic) => sum + topic.estimatedHours, 0)

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
      <button
        type="button"
        onClick={onBack}
        className="rounded-md text-sm font-medium text-blue-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        ← Geri
      </button>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="h-2" style={{ backgroundColor: course.color }} aria-hidden="true" />
        <div className="space-y-4 p-5">
          <div>
            <h2 className="text-xl font-bold break-words text-slate-900">{course.name}</h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span>
                Sınav: <time dateTime={course.examDate}>{formatDate(course.examDate)}</time>
              </span>
              <CountdownBadge examDate={course.examDate} />
            </p>
          </div>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between text-sm">
              <span className="font-medium text-slate-700">
                {done}/{total} konu tamamlandı
              </span>
              <span className="font-semibold text-slate-900">%{percent}</span>
            </div>
            <ProgressBar
              percent={percent}
              color={course.color}
              label={`${course.name} ilerlemesi`}
            />
            {total > 0 && (
              <p className="mt-2 text-sm text-slate-500">
                Toplam {formatHours(totalHours)}, kalan {formatHours(remainingHours)}
              </p>
            )}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="topics-heading"
        className="space-y-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
      >
        <h3 id="topics-heading" className="text-lg font-semibold text-slate-800">
          Konular
        </h3>
        <TopicForm onSubmit={onAddTopic} />
        <TopicList
          topics={course.topics}
          color={course.color}
          onToggle={onToggleTopic}
          onUpdate={onUpdateTopic}
          onDelete={onDeleteTopic}
        />
      </section>
    </div>
  )
}
