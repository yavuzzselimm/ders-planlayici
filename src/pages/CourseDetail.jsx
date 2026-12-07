import { useState } from 'react'
import ConfirmDialog from '../components/ConfirmDialog'
import CountdownBadge from '../components/CountdownBadge'
import ProgressRing from '../components/ProgressRing'
import TopicForm from '../components/TopicForm'
import TopicList from '../components/TopicList'
import { formatHours, getCourseProgress } from '../utils/dataModel'
import { colorSurface, getContrastText, withAlpha } from '../utils/color'
import { formatDate } from '../utils/dateHelpers'
import { card } from '../utils/styles'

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

  const textColor = getContrastText(course.color)
  // Silinmek üzere onay bekleyen konu; null = onay penceresi kapalı.
  const [deletingTopicId, setDeletingTopicId] = useState(null)
  const deletingTopic = course.topics.find((topic) => topic.id === deletingTopicId) ?? null

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <button
        type="button"
        onClick={onBack}
        className="-ml-2 rounded-xl px-3 py-1.5 text-sm font-semibold text-indigo-700 dark:text-indigo-300 transition hover:bg-white/70 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        ← Geri
      </button>

      {/* Dersin rengiyle dolu başlık. Yazı ve halka rengi zemine göre seçilir (sarıda koyu). */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 shadow-xl sm:p-8"
        style={{
          ...colorSurface(course.color),
          boxShadow: `0 20px 40px -12px ${withAlpha(course.color, 0.45)}`,
        }}
      >
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-white/20 blur-2xl"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="min-w-0">
            <h2 className="text-3xl font-extrabold break-words sm:text-4xl">{course.name}</h2>
            <p className="mt-2 flex flex-wrap items-center gap-2 font-medium opacity-90">
              <span>
                Sınav: <time dateTime={course.examDate}>{formatDate(course.examDate)}</time>
              </span>
              <span className="inline-flex rounded-full bg-white/90 p-0.5 dark:bg-slate-900 dark:p-0">
                <CountdownBadge examDate={course.examDate} />
              </span>
            </p>
            <p className="mt-3 text-sm font-medium opacity-90">
              {total === 0
                ? 'Henüz konu yok, aşağıdan ekleyebilirsin.'
                : `${done}/${total} konu tamamlandı · toplam ${formatHours(totalHours)}, kalan ${formatHours(remainingHours)}`}
            </p>
          </div>
          <ProgressRing
            percent={percent}
            size={96}
            color={textColor}
            trackClassName={textColor === '#ffffff' ? 'stroke-white/30' : 'stroke-slate-900/10'}
            textClassName="text-xl"
          />
        </div>
      </section>

      <section aria-labelledby="topics-heading" className={`space-y-5 ${card}`}>
        <div className="flex items-center justify-between">
          <h3 id="topics-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Konular
          </h3>
          <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            {total} konu
          </span>
        </div>
        <TopicForm onSubmit={onAddTopic} />
        <TopicList
          topics={course.topics}
          color={course.color}
          onToggle={onToggleTopic}
          onUpdate={onUpdateTopic}
          onDelete={setDeletingTopicId}
        />
      </section>

      <ConfirmDialog
        open={deletingTopic !== null}
        title="Konu silinsin mi?"
        message={
          deletingTopic && `“${deletingTopic.title}” konusu silinecek. Bu işlem geri alınamaz.`
        }
        onConfirm={() => {
          onDeleteTopic(deletingTopicId)
          setDeletingTopicId(null)
        }}
        onCancel={() => setDeletingTopicId(null)}
      />
    </div>
  )
}
