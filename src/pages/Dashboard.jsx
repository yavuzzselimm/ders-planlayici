import CountdownBadge from '../components/CountdownBadge'
import EmptyState from '../components/EmptyState'
import ExamRow from '../components/ExamRow'
import ProgressBar from '../components/ProgressBar'
import { formatDate, startOfToday } from '../utils/dateHelpers'
import { getOverallProgress, groupCoursesByExam } from '../utils/examStats'

const cardClass = 'rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200'

// Panel ekranı: genel ilerleme, en yakın sınav, yaklaşan ve geçmiş sınavlar.
export default function Dashboard({ courses, onOpenCourse, onGoToCourses }) {
  if (courses.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6">
        <EmptyState
          title="Henüz ders yok"
          description="Paneli görmek için önce bir ders ekle."
          action={{ label: 'İlk dersini ekle', onClick: onGoToCourses }}
        />
      </div>
    )
  }

  const { upcoming, past, undated } = groupCoursesByExam(courses, startOfToday())
  const overall = getOverallProgress(courses)
  const nextExam = upcoming[0]?.course
  // Tarihi olmayan dersler de sınav listesinde görünsün diye en alta ekliyoruz.
  const upcomingList = [...upcoming, ...undated]

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <section className={cardClass} aria-labelledby="overall-heading">
          <h2 id="overall-heading" className="text-sm font-medium text-slate-500">
            Genel ilerleme
          </h2>
          <p className="mt-1 text-3xl font-bold text-slate-900">%{overall.percent}</p>
          <p className="mb-3 text-sm text-slate-500">
            {overall.total === 0
              ? 'Henüz konu eklenmedi'
              : `${overall.done}/${overall.total} konu tamamlandı`}
          </p>
          <ProgressBar percent={overall.percent} label="Genel ilerleme" />
        </section>

        <section className={cardClass} aria-labelledby="next-exam-heading">
          <h2 id="next-exam-heading" className="text-sm font-medium text-slate-500">
            En yakın sınav
          </h2>
          {nextExam ? (
            <button
              type="button"
              onClick={() => onOpenCourse(nextExam.id)}
              className="mt-1 block w-full rounded-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="truncate text-2xl font-bold text-slate-900">{nextExam.name}</span>
                <CountdownBadge examDate={nextExam.examDate} />
              </span>
              <span className="mt-1 block text-sm text-slate-500">
                {formatDate(nextExam.examDate)}
              </span>
            </button>
          ) : (
            <p className="mt-2 text-sm text-slate-500">Yaklaşan sınav yok.</p>
          )}
        </section>
      </div>

      <section className={cardClass} aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading" className="mb-2 text-lg font-semibold text-slate-800">
          Yaklaşan sınavlar
        </h2>
        {upcomingList.length === 0 ? (
          <p className="py-4 text-sm text-slate-500">Tüm sınavların geride kaldı. 🎉</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {upcomingList.map(({ course }) => (
              <li key={course.id}>
                <ExamRow course={course} onOpen={() => onOpenCourse(course.id)} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Geçmiş sınavlar varsayılan olarak kapalı; <details> tarayıcının kendi aç/kapa kutusu */}
      {past.length > 0 && (
        <details className={cardClass}>
          <summary className="cursor-pointer text-lg font-semibold text-slate-800 marker:text-slate-400">
            Geçmiş sınavlar ({past.length})
          </summary>
          <ul className="mt-2 divide-y divide-slate-100 opacity-75">
            {past.map(({ course }) => (
              <li key={course.id}>
                <ExamRow course={course} onOpen={() => onOpenCourse(course.id)} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}
