import DashboardHero from '../components/DashboardHero'
import EmptyState from '../components/EmptyState'
import ExamRow from '../components/ExamRow'
import StatTile from '../components/StatTile'
import TodayTasks from '../components/TodayTasks'
import { formatHours } from '../utils/dataModel'
import { formatDaysLeft, formatToday, startOfToday, toISODate } from '../utils/dateHelpers'
import { getOverallProgress, getRemainingHours, groupCoursesByExam } from '../utils/examStats'
import { buildStudyPlan } from '../utils/planner'
import { card } from '../utils/styles'

// Yaklaşan sınav sayısına göre karşılama cümlesi
function getSummary(upcomingCount) {
  if (upcomingCount === 0) return 'Yaklaşan sınavın yok, rahat bir nefes al.'
  return `${upcomingCount} yaklaşan sınavın var. Planlı çalışmaya devam, başaracaksın!`
}

// Panel ekranı: karşılama, bugünün görevleri, istatistikler, yaklaşan ve geçmiş sınavlar.
export default function Dashboard({
  courses,
  onToggleTopic,
  onOpenCourse,
  onGoToCourses,
  onGoToPlan,
}) {
  const today = startOfToday()

  if (courses.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <EmptyState
          title="Henüz ders yok"
          description="Paneli görmek için önce bir ders ekle."
          action={{ label: 'İlk dersini ekle', onClick: onGoToCourses }}
        />
      </div>
    )
  }

  const { upcoming, past, undated } = groupCoursesByExam(courses, today)
  const overall = getOverallProgress(courses)
  const remainingHours = getRemainingHours(courses)
  // Tarihi olmayan dersler de sınav listesinde görünsün diye en alta ekliyoruz.
  const upcomingList = [...upcoming, ...undated]
  const next = upcoming[0]
  const studyPlan = buildStudyPlan(courses, today)
  const todayTasks = studyPlan.byDate[toISODate(today)] ?? []

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <DashboardHero
        todayLabel={formatToday(today)}
        summary={getSummary(upcoming.length)}
        percent={overall.percent}
      />

      <TodayTasks
        tasks={todayTasks}
        eves={studyPlan.evesByDate[toISODate(today)] ?? []}
        unscheduled={studyPlan.unscheduled}
        onToggleTopic={onToggleTopic}
        onOpenCourse={onOpenCourse}
        onGoToPlan={onGoToPlan}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile
          tone="rose"
          icon="⏰"
          label="En yakın sınav"
          value={next ? formatDaysLeft(next.days) : 'Yok'}
          hint={next?.course.name}
        />
        <StatTile
          tone="emerald"
          icon="✅"
          label="Tamamlanan konu"
          value={`${overall.done}/${overall.total}`}
          hint={`%${overall.percent} bitti`}
        />
        <StatTile
          tone="amber"
          icon="⏳"
          label="Kalan çalışma"
          value={formatHours(remainingHours)}
          hint="tahmini süre"
        />
        <StatTile
          tone="indigo"
          icon="📚"
          label="Ders"
          value={courses.length}
          hint={`${upcoming.length} yaklaşan sınav`}
        />
      </div>

      <section className={card} aria-labelledby="upcoming-heading">
        <h2
          id="upcoming-heading"
          className="mb-4 text-xl font-bold text-slate-900 dark:text-slate-100"
        >
          Yaklaşan sınavlar
        </h2>
        {upcomingList.length === 0 ? (
          <p className="py-4 text-sm text-slate-500 dark:text-slate-400">
            Tüm sınavların geride kaldı. 🎉
          </p>
        ) : (
          <ul className="space-y-3">
            {upcomingList.map(({ course, days }) => (
              <li key={course.id}>
                <ExamRow course={course} days={days} onOpen={() => onOpenCourse(course.id)} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Geçmiş sınavlar varsayılan olarak kapalı; <details> tarayıcının kendi aç/kapa kutusu */}
      {past.length > 0 && (
        <details className={card}>
          <summary className="cursor-pointer text-xl font-bold text-slate-900 dark:text-slate-100 marker:text-slate-400">
            Geçmiş sınavlar ({past.length})
          </summary>
          <ul className="mt-4 space-y-3 opacity-70">
            {past.map(({ course, days }) => (
              <li key={course.id}>
                <ExamRow course={course} days={days} onOpen={() => onOpenCourse(course.id)} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}
