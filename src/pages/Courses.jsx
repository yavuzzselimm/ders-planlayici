import { useRef, useState } from 'react'
import BackupPanel from '../components/BackupPanel'
import ConfirmDialog from '../components/ConfirmDialog'
import CourseForm from '../components/CourseForm'
import CourseList from '../components/CourseList'
import EmptyState from '../components/EmptyState'
import { card } from '../utils/styles'

// Dersler ekranı: solda ders formu, sağda ders kartları.
// Hangi dersin düzenlendiği sadece bu ekranı ilgilendirdiği için editingId burada tutulur.
export default function Courses({ courses, onAdd, onUpdate, onDelete, onOpen, data, onRestore }) {
  const [editingId, setEditingId] = useState(null)
  // Silinmek üzere onay bekleyen ders (onay penceresi bunu gösterir); null = pencere kapalı.
  const [deletingId, setDeletingId] = useState(null)
  const formSectionRef = useRef(null)

  // Düzenlenen dersi id'den buluyoruz; ders silinirse otomatik olarak null olur.
  const editingCourse = courses.find((course) => course.id === editingId) ?? null
  const deletingCourse = courses.find((course) => course.id === deletingId) ?? null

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

  // "Sil"e basınca hemen silmiyoruz; önce onay penceresini açıyoruz.
  function confirmDelete() {
    onDelete(deletingId)
    if (editingId === deletingId) setEditingId(null)
    setDeletingId(null)
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 lg:grid-cols-[340px_1fr]">
      <section
        ref={formSectionRef}
        aria-label="Ders formu"
        className={`h-fit scroll-mt-24 lg:sticky lg:top-24 ${card}`}
      >
        <CourseForm
          key={editingCourse?.id ?? 'new'}
          initialCourse={editingCourse}
          onSubmit={handleSubmit}
          onCancel={() => setEditingId(null)}
        />
      </section>

      <section aria-labelledby="courses-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="courses-heading"
            className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100"
          >
            Derslerim
          </h2>
          <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
            {courses.length} ders
          </span>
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
            onDelete={setDeletingId}
            onOpen={onOpen}
          />
        )}

        <div className="mt-6">
          <BackupPanel data={data} onRestore={onRestore} />
        </div>
      </section>

      <ConfirmDialog
        open={deletingCourse !== null}
        title="Ders silinsin mi?"
        message={
          deletingCourse &&
          `“${deletingCourse.name}” dersi, ${deletingCourse.topics.length} konusu ve bu derse ait çalışma kayıtları kalıcı olarak silinecek. Bu işlem geri alınamaz.`
        }
        onConfirm={confirmDelete}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  )
}
