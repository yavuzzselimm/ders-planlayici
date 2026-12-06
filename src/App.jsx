import { useRef, useState } from 'react'
import CourseForm from './components/CourseForm'
import CourseList from './components/CourseList'
import EmptyState from './components/EmptyState'
import { useLocalStorage } from './hooks/useLocalStorage'
import { STORAGE_KEY, createCourse, createEmptyData, normalizeData } from './utils/dataModel'

export default function App() {
  // Tüm uygulama verisi tek bir state'te ve tek bir LocalStorage anahtarında (CLAUDE.md §5).
  const [data, setData] = useLocalStorage(STORAGE_KEY, createEmptyData, normalizeData)
  const [editingId, setEditingId] = useState(null)
  const formSectionRef = useRef(null)

  // Düzenlenen dersi id'den buluyoruz; ders silinirse otomatik olarak null olur.
  const editingCourse = data.courses.find((course) => course.id === editingId) ?? null

  function handleSubmit(values) {
    if (editingCourse) {
      // Sadece form alanlarını güncelle; topics gibi diğer alanlar korunur.
      setData((prev) => ({
        ...prev,
        courses: prev.courses.map((course) =>
          course.id === editingCourse.id ? { ...course, ...values } : course,
        ),
      }))
      setEditingId(null)
    } else {
      setData((prev) => ({ ...prev, courses: [...prev.courses, createCourse(values)] }))
    }
  }

  function handleEdit(id) {
    setEditingId(id)
    // Mobilde form sayfanın üstünde kalıyor; kullanıcıyı oraya götür.
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleDelete(id) {
    setData((prev) => ({ ...prev, courses: prev.courses.filter((course) => course.id !== id) }))
    if (editingId === id) setEditingId(null)
  }

  const courseCount = data.courses.length

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5">
          <h1 className="text-2xl font-bold tracking-tight">Ders Planlayıcı</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Derslerini ve sınav tarihlerini tek yerde tut.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 lg:grid-cols-[340px_1fr]">
        <section
          ref={formSectionRef}
          aria-label="Ders formu"
          className="h-fit scroll-mt-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-6"
        >
          <CourseForm
            key={editingCourse?.id ?? 'new'}
            initialCourse={editingCourse}
            onSubmit={handleSubmit}
            onCancel={() => setEditingId(null)}
          />
        </section>

        <section aria-labelledby="courses-heading">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="courses-heading" className="text-lg font-semibold text-slate-800">
              Derslerim
            </h2>
            <span className="text-sm text-slate-500">{courseCount} ders</span>
          </div>

          {courseCount === 0 ? (
            <EmptyState
              title="Henüz ders yok"
              description="Formu kullanarak ilk dersini ekle; sınav tarihini de girmeyi unutma."
            />
          ) : (
            <CourseList
              courses={data.courses}
              editingId={editingId}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  )
}
