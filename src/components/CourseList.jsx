import CourseCard from './CourseCard'

// Ders kartlarını ızgara halinde listeler. Mobilde tek, geniş ekranda iki sütun.
export default function CourseList({ courses, editingId, onEdit, onDelete }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {courses.map((course) => (
        // key: React'in hangi kartın hangi ders olduğunu ayırt etmesi için benzersiz id
        <li key={course.id}>
          <CourseCard
            course={course}
            isEditing={course.id === editingId}
            onEdit={() => onEdit(course.id)}
            onDelete={() => onDelete(course.id)}
          />
        </li>
      ))}
    </ul>
  )
}
