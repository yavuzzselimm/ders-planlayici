import { useEffect, useState } from 'react'
import AppHeader from './components/AppHeader'
import { useCourses } from './hooks/useCourses'
import { pathForCourse, pathForView, useHashRoute } from './hooks/useHashRoute'
import { useTheme } from './hooks/useTheme'
import CourseDetail from './pages/CourseDetail'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import ExamCalendar from './pages/ExamCalendar'
import Stats from './pages/Stats'
import WeeklyPlan from './pages/WeeklyPlan'

export default function App() {
  // Tüm ders/konu verisi ve onu değiştiren fonksiyonlar (LocalStorage'a otomatik kaydedilir).
  const {
    data,
    replaceAllData,
    courses,
    studyLogs,
    addStudyLog,
    deleteStudyLog,
    addCourse,
    editCourse,
    deleteCourse,
    addTopic,
    toggleTopic,
    editTopic,
    deleteTopic,
  } = useCourses()

  const { theme, toggleTheme } = useTheme()

  // Hangi ekranın açık olduğu adresten (#/plan, #/ders/<id> ...) okunur; böylece tarayıcının
  // geri/ileri tuşları uygulama içinde çalışır.
  // route.view: 'dashboard' | 'plan' | 'courses' | 'calendar' | 'stats' | 'course' (ders detayı)
  const { route, navigate, goBack } = useHashRoute()
  const [calendarMonth, setCalendarMonth] = useState(null) // null = bu ay
  const openCourse =
    route.view === 'course'
      ? (courses.find((course) => course.id === route.courseId) ?? null)
      : null
  const courseNotFound = route.view === 'course' && !openCourse

  // Adresteki ders yoksa (silinmiş ya da adres elle bozulmuş) Dersler'e yönlendir.
  useEffect(() => {
    if (courseNotFound) navigate(pathForView('courses'), { replace: true })
  }, [courseNotFound, navigate])

  function openCourseDetail(courseId) {
    navigate(pathForCourse(courseId))
    window.scrollTo({ top: 0 })
  }

  function changeView(nextView) {
    navigate(pathForView(nextView))
  }

  const goToCourses = () => changeView('courses')

  function renderPage() {
    if (openCourse) {
      // Detay ekranı sadece konu id'si verir; hangi derste olduğunu burada ekliyoruz.
      return (
        <CourseDetail
          course={openCourse}
          onBack={() => goBack(pathForView('courses'))}
          onAddTopic={(values) => addTopic(openCourse.id, values)}
          onToggleTopic={(topicId) => toggleTopic(openCourse.id, topicId)}
          onUpdateTopic={(topicId, values) => editTopic(openCourse.id, topicId, values)}
          onDeleteTopic={(topicId) => deleteTopic(openCourse.id, topicId)}
        />
      )
    }
    switch (route.view) {
      case 'plan':
        return (
          <WeeklyPlan
            courses={courses}
            onToggleTopic={toggleTopic}
            onOpenCourse={openCourseDetail}
            onGoToCourses={goToCourses}
          />
        )
      case 'calendar':
        return (
          <ExamCalendar
            courses={courses}
            month={calendarMonth}
            onMonthChange={setCalendarMonth}
            onOpenCourse={openCourseDetail}
            onGoToCourses={goToCourses}
          />
        )
      case 'stats':
        return (
          <Stats
            courses={courses}
            studyLogs={studyLogs}
            onAddLog={addStudyLog}
            onDeleteLog={deleteStudyLog}
            onGoToCourses={goToCourses}
          />
        )
      case 'courses':
        return (
          <Courses
            courses={courses}
            onAdd={addCourse}
            onUpdate={editCourse}
            onDelete={deleteCourse}
            onOpen={openCourseDetail}
            data={data}
            onRestore={replaceAllData}
          />
        )
      default:
        return (
          <Dashboard
            courses={courses}
            onToggleTopic={toggleTopic}
            onOpenCourse={openCourseDetail}
            onGoToCourses={goToCourses}
            onGoToPlan={() => changeView('plan')}
          />
        )
    }
  }

  return (
    // isolate: aşağıdaki -z-10 süs katmanı bu kutunun içinde kalsın, sayfanın arkasına kaçmasın
    <div className="relative isolate min-h-screen bg-linear-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 text-slate-900 dark:text-slate-100">
      {/* Arka plandaki bulanık renk lekeleri (sadece süs). fixed: sayfa kayarken yerinde durur. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:opacity-40"
      >
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      </div>

      <AppHeader
        activeView={route.view}
        onChangeView={changeView}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>{renderPage()}</main>
    </div>
  )
}
