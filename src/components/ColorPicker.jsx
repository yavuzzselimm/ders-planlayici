import { COURSE_COLORS } from '../utils/dataModel'

// Hazır renk kutucukları + tarayıcının kendi renk seçicisi ("özel renk").
// Renk değeri dinamik olduğu için Tailwind sınıfı değil, inline style kullanıyoruz.
export default function ColorPicker({ value, onChange }) {
  const isCustom = !COURSE_COLORS.some((color) => color.value === value)
  const selectedRing = 'ring-2 ring-slate-800 ring-offset-2 dark:ring-white'

  return (
    <fieldset>
      <legend className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Renk
      </legend>
      <div className="flex flex-wrap items-center gap-2">
        {COURSE_COLORS.map((color) => {
          const isSelected = color.value === value
          return (
            <button
              key={color.value}
              type="button"
              title={color.label}
              aria-label={color.label}
              aria-pressed={isSelected}
              onClick={() => onChange(color.value)}
              className={`h-8 w-8 rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${isSelected ? selectedRing : ''}`}
              style={{ backgroundColor: color.value }}
            />
          )
        })}

        {/* Görünmez <input type="color"> kutucuğun üstüne yayılır; tıklanınca renk seçici açılır. */}
        <label
          title="Özel renk"
          className={`relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-400 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 ${isCustom ? `border-solid ${selectedRing}` : ''}`}
          style={isCustom ? { backgroundColor: value, borderColor: value } : undefined}
        >
          <span className="sr-only">Özel renk seç</span>
          {!isCustom && <span aria-hidden="true">+</span>}
          <input
            type="color"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
    </fieldset>
  )
}
