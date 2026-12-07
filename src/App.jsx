import { useState } from 'react'
import NavTabs from './components/NavTabs'
import CourseDetail from './pages/CourseDetail'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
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
  // view: hangi sekme açık ('dashboard' | 'courses')
  // openCourseId: doluysa sekmenin yerine o dersin detayı gösterilir; "geri" deyince aynı sekmeye dönülür.
  const [view, setView] = useState('dashboard')
  const [openCourseId, setOpenCourseId] = useState(null)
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
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Ders Planlayıcı</h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Derslerini ve sınav tarihlerini tek yerde tut.
            </p>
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
