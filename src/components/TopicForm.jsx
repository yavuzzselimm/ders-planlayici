import { useId, useState } from 'react'
import { DIFFICULTY_LEVELS, MAX_TOPIC_TITLE_LENGTH, validateTopic } from '../utils/dataModel'
import { primaryButton } from '../utils/styles'

const EMPTY_VALUES = { title: '', difficulty: 2, estimatedHours: '1' }

const inputBase =
  'mt-1 block w-full rounded-xl border bg-white dark:bg-slate-900 h-11 px-3 text-slate-900 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2'

// Konu ekleme ve satır içi düzenleme için ortak form.
// Sayfada aynı anda birden fazla TopicForm olabilir (ekleme + düzenleme); bu yüzden
// input id'lerini sabit yazmak yerine useId() ile her form için benzersiz üretiyoruz.
export default function TopicForm({ initialTopic, onSubmit, onCancel }) {
  const isEditing = Boolean(initialTopic)
  const id = useId()
  const [values, setValues] = useState(() =>
    initialTopic
      ? {
          title: initialTopic.title,
          difficulty: initialTopic.difficulty,
          estimatedHours: String(initialTopic.estimatedHours),
        }
      : EMPTY_VALUES,
  )
  const [errors, setErrors] = useState({})

  function updateField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    // Input'tan gelen değerler metindir; süreyi sayıya çeviriyoruz ("1,5" yazılırsa da kabul et).
    const cleaned = {
      title: values.title.trim(),
      difficulty: values.difficulty,
      estimatedHours: Number(values.estimatedHours.replace(',', '.')),
    }
    const validationErrors = validateTopic(cleaned)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(cleaned)
    if (!isEditing) setValues(EMPTY_VALUES)
  }

  const inputClass = (field) =>
    `${inputBase} ${errors[field] ? 'border-red-400 focus:ring-red-300' : 'border-slate-300 dark:border-slate-600 focus:ring-indigo-300'}`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_120px_110px]">
        <div>
          <label
            htmlFor={`${id}-title`}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Konu
          </label>
          <input
            id={`${id}-title`}
            type="text"
            value={values.title}
            onChange={(event) => updateField('title', event.target.value)}
            placeholder="Örn. Türev"
            maxLength={MAX_TOPIC_TITLE_LENGTH}
            autoFocus={isEditing}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? `${id}-title-error` : undefined}
            className={inputClass('title')}
          />
        </div>

        <div>
          <label
            htmlFor={`${id}-difficulty`}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Zorluk
          </label>
          <select
            id={`${id}-difficulty`}
            value={values.difficulty}
            onChange={(event) => updateField('difficulty', Number(event.target.value))}
            className={inputClass('difficulty')}
          >
            {DIFFICULTY_LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${id}-hours`}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Süre (saat)
          </label>
          <input
            id={`${id}-hours`}
            type="number"
            inputMode="decimal"
            min="0.5"
            step="0.5"
            value={values.estimatedHours}
            onChange={(event) => updateField('estimatedHours', event.target.value)}
            aria-invalid={Boolean(errors.estimatedHours)}
            aria-describedby={errors.estimatedHours ? `${id}-hours-error` : undefined}
            className={inputClass('estimatedHours')}
          />
        </div>
      </div>

      {errors.title && (
        <p id={`${id}-title-error`} className="text-sm text-red-600 dark:text-red-400">
          {errors.title}
        </p>
      )}
      {errors.estimatedHours && (
        <p id={`${id}-hours-error`} className="text-sm text-red-600 dark:text-red-400">
          {errors.estimatedHours}
        </p>
      )}

      <div className="flex gap-2">
        <button type="submit" className={primaryButton}>
          {isEditing ? 'Kaydet' : 'Konu Ekle'}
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
