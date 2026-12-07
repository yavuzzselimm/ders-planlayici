import { useState } from 'react'
import ColorPicker from './ColorPicker'
import { COURSE_COLORS, MAX_NAME_LENGTH, validateCourse } from '../utils/dataModel'
import { isPastDate } from '../utils/dateHelpers'
import { primaryButton } from '../utils/styles'

const EMPTY_VALUES = { name: '', color: COURSE_COLORS[0].value, examDate: '' }

const inputBase =
  'mt-1 block w-full rounded-xl border bg-white dark:bg-slate-900 h-11 px-3 text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2'

// Ders ekleme ve düzenleme için ortak form.
// initialCourse verilirse "düzenleme modu"nda açılır. Üst bileşen, düzenlenen ders değişince
// `key` prop'unu değiştirir; React formu sıfırdan kurar ve state yeni dersle başlar.
export default function CourseForm({ initialCourse, onSubmit, onCancel }) {
  const isEditing = Boolean(initialCourse)
  const [values, setValues] = useState(() =>
    initialCourse
      ? { name: initialCourse.name, color: initialCourse.color, examDate: initialCourse.examDate }
      : EMPTY_VALUES,
  )
  const [errors, setErrors] = useState({})

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    // Kullanıcı alanı düzeltmeye başlayınca o alanın hata mesajını kaldır.
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault() // tarayıcının sayfayı yenilemesini engeller
    const cleaned = { ...values, name: values.name.trim() }
    const validationErrors = validateCourse(cleaned)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(cleaned)
    if (!isEditing) setValues(EMPTY_VALUES) // ekleme sonrası formu temizle
  }

  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 dark:border-slate-600 focus:ring-indigo-300'}`
  const showPastWarning = !errors.examDate && isPastDate(values.examDate)

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 text-lg shadow-md shadow-indigo-500/30"
        >
          {isEditing ? '✏️' : '📝'}
        </span>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          {isEditing ? 'Dersi Düzenle' : 'Yeni Ders'}
        </h2>
      </div>

      <div>
        <label
          htmlFor="course-name"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Ders adı
        </label>
        <input
          id="course-name"
          type="text"
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Örn. Matematik"
          maxLength={MAX_NAME_LENGTH}
          autoFocus={isEditing}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'course-name-error' : undefined}
          className={inputClass('name')}
        />
        {errors.name && (
          <p id="course-name-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <ColorPicker value={values.color} onChange={(color) => updateField('color', color)} />
        {errors.color && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.color}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="exam-date"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Sınav tarihi
        </label>
        <input
          id="exam-date"
          type="date"
          value={values.examDate}
          onChange={(event) => updateField('examDate', event.target.value)}
          aria-invalid={Boolean(errors.examDate)}
          aria-describedby={
            errors.examDate ? 'exam-date-error' : showPastWarning ? 'exam-date-warning' : undefined
          }
          className={inputClass('examDate')}
        />
        {errors.examDate && (
          <p id="exam-date-error" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.examDate}
          </p>
        )}
        {showPastWarning && (
          <p id="exam-date-warning" className="mt-1 text-sm text-amber-700 dark:text-amber-300">
            Bu tarih geçmişte kaldı. Yine de kaydedebilirsin.
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <button type="submit" className={`flex-1 ${primaryButton}`}>
          {isEditing ? 'Değişiklikleri Kaydet' : 'Dersi Ekle'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:bg-slate-50 dark:hover:bg-slate-800/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            İptal
          </button>
        )}
      </div>
    </form>
  )
}
