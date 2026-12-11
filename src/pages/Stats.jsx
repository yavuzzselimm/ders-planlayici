import CourseTimeList from '../components/CourseTimeList'
import EmptyState from '../components/EmptyState'
import PomodoroTimer from '../components/PomodoroTimer'
import StatTile from '../components/StatTile'
import StudyLogForm from '../components/StudyLogForm'
import StudyLogList from '../components/StudyLogList'
import WeeklyStudyChart from '../components/WeeklyStudyChart'
import { formatMinutes, summarizeStudy } from '../utils/studyStats'

// İstatistik ekranı: pomodoro, çalışma kaydı ekleme, son 7 günün grafiği, derslere göre süre ve
// kayıt listesi.
export default function Stats({
  courses,
  studyLogs,
  pomodoro,
  onAddLog,
  onDeleteLog,
  onGoToCourses,
}) {
  if (courses.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-8">
        <EmptyState
          title="Önce bir ders ekle"
          description="Çalışma süreni kaydetmek için en az bir dersin olmalı."
          action={{ label: 'Ders ekle', onClick: onGoToCourses }}
        />
      </div>
    )
  }

  const summary = summarizeStudy(studyLogs, courses)
  const topCourse = summary.courseTotals[0]

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">İstatistik</p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Çalışma süren
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Çalıştığın süreyi kaydet; son 7 günde ne kadar ve hangi derse çalıştığını gör.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile
          icon="⏱️"
          label="Son 7 gün"
          value={formatMinutes(summary.total)}
          hint={`${summary.activeDays} gün çalıştın`}
        />
        <StatTile
          icon="📈"
          tone="emerald"
          label="Günlük ortalama"
          value={formatMinutes(summary.average)}
          hint="son 7 güne göre"
        />
        <StatTile
          icon="🔥"
          tone="rose"
          label="Seri"
          value={`${summary.streak} gün`}
          hint="üst üste çalışılan gün"
        />
        <StatTile
          icon="🏆"
          tone="amber"
          label="En çok çalışılan"
          value={topCourse ? topCourse.course.name : '—'}
          hint={topCourse ? formatMinutes(topCourse.minutes) : 'henüz kayıt yok'}
        />
      </div>

      {/* Geniş ekranda iki sütun: solda sayaç ve elle kayıt, sağda grafik ve kayıtlar.
          Mobilde hepsi alt alta, bu sırayla. */}
      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <PomodoroTimer pomodoro={pomodoro} courses={courses} />
          <StudyLogForm courses={courses} onAdd={onAddLog} />
        </div>
        <div className="space-y-6 lg:col-span-3">
          <WeeklyStudyChart days={summary.days} total={summary.total} />
          <CourseTimeList courseTotals={summary.courseTotals} />
          <StudyLogList logs={studyLogs} courses={courses} onDelete={onDeleteLog} />
        </div>
      </div>
    </div>
  )
}
