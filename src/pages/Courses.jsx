import { useRef, useState } from 'react'
import CourseForm from '../components/CourseForm'
import CourseList from '../components/CourseList'
import EmptyState from '../components/EmptyState'

// Dersler ekranı (CLAUDE.md §4.2): solda ders formu, sağda ders kartları.
// Hangi dersin düzenlendiği sadece bu ekranı ilgilendirdiği için editingId burada tutulur.
export default function Courses({ courses, onAdd, onUpdate, onDelete, onOpen }) {
  const [editingId, setEditingId] = useState(null)
  const formSectionRef = useRef(null)

  // Düzenlenen dersi id'den buluyoruz; ders silinirse otomatik olarak null olur.
  const editingCourse = courses.find((course) => course.id === editingId) ?? null

  function handleSubmit(values) {
    if (editingCourse) {
      onUpdate(editingCourse.id, values)
      setEditingId(null)
    } else {
      onAdd(values)
    }
  }

  function handleEdit(id) {
    setEditingId(id)
    // Mobilde form sayfanın üstünde kalıyor; kullanıcıyı oraya götür.
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleDelete(id) {
    onDelete(id)
    if (editingId === id) setEditingId(null)
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-6 lg:grid-cols-[340px_1fr]">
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
          <span className="text-sm text-slate-500">{courses.length} ders</span>
        </div>

        {courses.length === 0 ? (
          <EmptyState
            title="Henüz ders yok"
            description="Formu kullanarak ilk dersini ekle; sınav tarihini de girmeyi unutma."
          />
        ) : (
          <CourseList
            courses={courses}
            editingId={editingId}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onOpen={onOpen}
          />
        )}
      </section>
    </div>
  )
}
