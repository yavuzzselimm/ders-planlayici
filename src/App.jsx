import { useState } from 'react'
import NavTabs from './components/NavTabs'
import CourseDetail from './pages/CourseDetail'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import ExamCalendar from './pages/ExamCalendar'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  STORAGE_KEY,
  createCourse,
  createEmptyData,
  createTopic,
  normalizeData,
} from './utils/dataModel'

export default function App() {
  // Tüm uygulama verisi tek bir state'te ve tek bir LocalStorage anahtarında.
  const [data, setData] = useLocalStorage(STORAGE_KEY, createEmptyData, normalizeData)
  // Router henüz yok (Aşama 6'da opsiyonel). Ekran seçimi iki state ile yapılıyor:
  // view: hangi sekme açık ('dashboard' | 'courses' | 'calendar')
  // openCourseId: doluysa sekmenin yerine o dersin detayı gösterilir; "geri" deyince aynı sekmeye dönülür.
  const [view, setView] = useState('dashboard')
  const [openCourseId, setOpenCourseId] = useState(null)
  const [calendarMonth, setCalendarMonth] = useState(null) // null = bu ay
  const openCourse = data.courses.find((course) => course.id === openCourseId) ?? null

  // --- Yardımcılar: state'i asla doğrudan değiştirmiyoruz, her seferinde yeni dizi/nesne üretiyoruz ---
  function updateCourse(courseId, updater) {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.map((course) => (course.id === courseId ? updater(course) : course)),
    }))
  }

  function updateTopics(courseId, updater) {
    updateCourse(courseId, (course) => ({ ...course, topics: updater(course.topics) }))
  }

  // --- Ders işlemleri ---
  function addCourse(values) {
    setData((prev) => ({ ...prev, courses: [...prev.courses, createCourse(values)] }))
  }

  function editCourse(courseId, values) {
    // Sadece form alanlarını güncelle; topics gibi diğer alanlar korunur.
    updateCourse(courseId, (course) => ({ ...course, ...values }))
  }

  function deleteCourse(courseId) {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((course) => course.id !== courseId),
    }))
  }

  function openCourseDetail(courseId) {
    setOpenCourseId(courseId)
    window.scrollTo({ top: 0 })
  }

  function changeView(nextView) {
    setView(nextView)
    setOpenCourseId(null) // sekmeye tıklanınca açık detay kapanır
  }

  // --- Konu işlemleri (açık olan ders üzerinde) ---
  function addTopic(values) {
    updateTopics(openCourseId, (topics) => [...topics, createTopic(values)])
  }

  function toggleTopic(topicId) {
    updateTopics(openCourseId, (topics) =>
      topics.map((topic) => (topic.id === topicId ? { ...topic, done: !topic.done } : topic)),
    )
  }

  function editTopic(topicId, values) {
    updateTopics(openCourseId, (topics) =>
      topics.map((topic) => (topic.id === topicId ? { ...topic, ...values } : topic)),
    )
  }

  function deleteTopic(topicId) {
    updateTopics(openCourseId, (topics) => topics.filter((topic) => topic.id !== topicId))
  }

  return (
    // isolate: aşağıdaki -z-10 süs katmanı bu kutunun içinde kalsın, sayfanın arkasına kaçmasın
    <div className="relative isolate min-h-screen bg-linear-to-br from-indigo-50 via-white to-fuchsia-50 text-slate-900">
      {/* Arka plandaki bulanık renk lekeleri (sadece süs). fixed: sayfa kayarken yerinde durur. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      </div>

      {/* sticky + backdrop-blur: sayfa kayarken başlık üstte kalır, arkası buzlu cam gibi görünür */}
      <header className="sticky top-0 z-10 border-b border-white/60 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-xl shadow-lg shadow-violet-500/30"
            >
              📚
            </span>
            <div>
              <h1 className="bg-linear-to-r from-indigo-700 to-fuchsia-600 bg-clip-text text-xl leading-tight font-extrabold tracking-tight text-transparent">
                Ders Planlayıcı
              </h1>
              <p className="text-xs font-medium text-slate-500">Sınavlarına planlı hazırlan</p>
            </div>
          </div>
          <NavTabs activeView={openCourse ? null : view} onChange={changeView} />
        </div>
      </header>

      <main>
        {openCourse ? (
          <CourseDetail
            course={openCourse}
            onBack={() => setOpenCourseId(null)}
            onAddTopic={addTopic}
            onToggleTopic={toggleTopic}
            onUpdateTopic={editTopic}
            onDeleteTopic={deleteTopic}
          />
        ) : view === 'dashboard' ? (
          <Dashboard
            courses={data.courses}
            onOpenCourse={openCourseDetail}
            onGoToCourses={() => changeView('courses')}
          />
        ) : view === 'calendar' ? (
          <ExamCalendar
            courses={data.courses}
            month={calendarMonth}
            onMonthChange={setCalendarMonth}
            onOpenCourse={openCourseDetail}
            onGoToCourses={() => changeView('courses')}
          />
        ) : (
          <Courses
            courses={data.courses}
            onAdd={addCourse}
            onUpdate={editCourse}
            onDelete={deleteCourse}
            onOpen={openCourseDetail}
          />
        )}
      </main>
    </div>
  )
}
