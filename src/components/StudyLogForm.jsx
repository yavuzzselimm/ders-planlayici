import { useId, useState } from 'react'
import { MAX_LOG_MINUTES, QUICK_MINUTES, validateStudyLog } from '../utils/studyLog'
import { startOfToday, toISODate } from '../utils/dateHelpers'
import { formatMinutes } from '../utils/studyStats'
import { card, primaryButton } from '../utils/styles'

const inputBase =
  'mt-1 block w-full rounded-xl border bg-white dark:bg-slate-900 h-11 px-3 text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2'
const labelClass = 'block text-sm font-medium text-slate-700 dark:text-slate-300'

// "Bugün Matematik'e 45 dk çalıştım" kaydını ekleyen form.
// Ders ve tarih kayıttan sonra korunur (aynı gün birkaç kayıt girmek kolay olsun), süre temizlenir.
export default function StudyLogForm({ courses, onAdd }) {
  const id = useId()
  const todayIso = toISODate(startOfToday())
  const [values, setValues] = useState({
    courseId: courses[0]?.id ?? '',
    date: todayIso,
    minutes: '',
  })
  const [errors, setErrors] = useState({})
  const [savedText, setSavedText] = useState('')

  // Seçili ders sonradan silinmişse ilk derse düş.
  const courseId = courses.some((c) => c.id === values.courseId) ? values.courseId : courses[0]?.id

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
    setSavedText('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const cleaned = { courseId, date: values.date, minutes: Number(values.minutes) }
    const validationErrors = validateStudyLog(cleaned)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onAdd(cleaned)
    const courseName = courses.find((c) => c.id === courseId).name
    setSavedText(`Kaydedildi: ${courseName}, ${formatMinutes(cleaned.minutes)} ✓`)
    setValues((prev) => ({ ...prev, minutes: '' }))
  }

  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 dark:border-slate-600 focus:ring-indigo-300'}`

  return (
    <section className={card} aria-labelledby={`${id}-heading`}>
      <h3 id={`${id}-heading`} className="text-lg font-bold text-slate-900 dark:text-slate-100">
        ⏱️ Çalışma ekle
      </h3>
      <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
        <div>
          <label htmlFor={`${id}-course`} className={labelClass}>
            Ders
          </label>
          <select
            id={`${id}-course`}
            value={courseId}
            onChange={(event) => updateField('courseId', event.target.value)}
            className={inputClass('courseId')}
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-date`} className={labelClass}>
            Tarih
          </label>
          <input
            id={`${id}-date`}
            type="date"
            max={todayIso}
            value={values.date}
            onChange={(event) => updateField('date', event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? `${id}-date-error` : undefined}
            className={inputClass('date')}
          />
          {errors.date && (
            <p id={`${id}-date-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-minutes`} className={labelClass}>
            Süre (dakika)
          </label>
          <input
            id={`${id}-minutes`}
            type="number"
            inputMode="numeric"
            min="1"
            max={MAX_LOG_MINUTES}
            step="1"
            placeholder="Örn. 45"
            value={values.minutes}
            onChange={(event) => updateField('minutes', event.target.value)}
            aria-invalid={Boolean(errors.minutes)}
            aria-describedby={errors.minutes ? `${id}-minutes-error` : undefined}
            className={inputClass('minutes')}
          />
          {/* Hızlı seçim: sık kullanılan süreleri tek dokunuşla doldurur */}
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Hızlı süre seçimi">
            {QUICK_MINUTES.map((minutes) => {
              const isActive = values.minutes === String(minutes)
              return (
                <button
                  key={minutes}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => updateField('minutes', String(minutes))}
                  className={`rounded-full px-3 py-1 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
                >
                  {minutes} dk
                </button>
              )
            })}
          </div>
          {errors.minutes && (
            <p id={`${id}-minutes-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors.minutes}
            </p>
          )}
        </div>

        <button type="submit" className={`w-full ${primaryButton}`}>
          Kaydet
        </button>
        {/* role="status": kayıt mesajı ekran okuyucuya da okunur */}
        <p
          role="status"
          className="min-h-5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
        >
          {savedText}
        </p>
      </form>
    </section>
  )
}
