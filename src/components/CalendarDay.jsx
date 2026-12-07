import { colorSurface } from '../utils/color'
import { formatDate } from '../utils/dateHelpers'

// Hücrenin zemini ve çerçevesi. Her durum TEK bir ring sınıfı alır; iki ring sınıfı
// aynı elemana verilirse hangisinin kazanacağı belli olmaz.
function cellClass(inMonth, isToday) {
  if (isToday) return 'bg-white dark:bg-slate-900 ring-2 ring-indigo-500'
  if (inMonth) return 'bg-white/90 dark:bg-slate-900/80 ring-1 ring-slate-900/5 dark:ring-white/10'
  return 'bg-transparent'
}

// Gün numarasının rengi: bugün gradyan daire, ay dışı çok soluk, geçmiş soluk, diğerleri koyu.
function dayNumberClass(inMonth, isToday, isPast) {
  if (isToday) return 'bg-linear-to-br from-indigo-600 to-violet-600 text-white shadow-sm'
  if (!inMonth) return 'text-slate-300'
  if (isPast) return 'text-slate-400'
  return 'text-slate-700 dark:text-slate-300'
}

// Takvimdeki tek gün hücresi.
// Geniş ekranda sınavlar dersin rengiyle dolu, tıklanabilir etiketler olarak görünür.
// Telefonda isimler sığmadığı için sadece renkli noktalar gösterilir (liste takvimin altında).
export default function CalendarDay({
  date,
  isoDate,
  inMonth,
  isToday,
  isPast,
  exams,
  onOpenCourse,
}) {
  const examNames = exams.map((course) => course.name).join(', ')

  return (
    <li
      // Ekran okuyucu için: "9 Aralık 2026: Matematik sınavı"
      aria-label={exams.length > 0 ? `${formatDate(isoDate)}: ${examNames} sınavı` : undefined}
      className={`flex min-h-14 flex-col gap-1 rounded-xl p-1.5 sm:min-h-24 sm:p-2 ${cellClass(inMonth, isToday)}`}
    >
      <span
        className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold sm:h-7 sm:w-7 sm:text-sm ${dayNumberClass(inMonth, isToday, isPast)}`}
      >
        {date.getDate()}
      </span>

      {/* Geniş ekran: renkli etiketler */}
      <div className="hidden flex-col gap-1 sm:flex">
        {exams.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => onOpenCourse(course.id)}
            title={`${course.name} sınavı`}
            className={`truncate rounded-lg px-2 py-1 text-left text-xs font-bold shadow-sm transition hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${isPast ? 'opacity-50' : ''}`}
            style={colorSurface(course.color)}
          >
            {course.name}
          </button>
        ))}
      </div>

      {/* Telefon: renkli noktalar */}
      <div aria-hidden="true" className="flex flex-wrap gap-1 sm:hidden">
        {exams.map((course) => (
          <span
            key={course.id}
            className={`h-2 w-2 rounded-full ${isPast ? 'opacity-50' : ''}`}
            style={{ backgroundColor: course.color }}
          />
        ))}
      </div>
    </li>
  )
}
