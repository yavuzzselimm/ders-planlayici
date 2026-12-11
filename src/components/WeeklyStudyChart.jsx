import { formatMinutes, formatMinutesShort, shortWeekday } from '../utils/studyStats'
import { card } from '../utils/styles'

// Grafik en az 1 saatlik ölçekle çizilir: 10 dakikalık tek bir kayıt dev bir çubuk gibi görünmesin.
const MIN_SCALE_MINUTES = 60

// Son 7 günün yığılmış (stacked) çubuk grafiği. Her çubuk o günün toplamı; içindeki renkli
// parçalar derslerin payı. Kütüphane yok: çubuk yüksekliği yüzde olarak inline style ile verilir
// (dinamik değer olduğu için Tailwind sınıfı değil).
export default function WeeklyStudyChart({ days, total }) {
  const scale = Math.max(MIN_SCALE_MINUTES, ...days.map((day) => day.total))
  const todayIso = days[days.length - 1].iso

  return (
    <section className={card} aria-labelledby="weekly-chart-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="weekly-chart-heading"
          className="text-lg font-bold text-slate-900 dark:text-slate-100"
        >
          📊 Son 7 gün
        </h3>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Toplam {formatMinutes(total)}
        </p>
      </div>

      {total === 0 && (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Bu hafta henüz kayıt yok. Çalıştıkça çubuklar burada yükselecek.
        </p>
      )}

      {/* Liste olarak işaretli: ekran okuyucu her günü "Pazartesi: 1 sa 30 dk" diye okur.
          Görsel çubuklar aria-hidden, yerine sr-only metin var. */}
      <ul className="mt-6 flex h-56 items-stretch gap-2 sm:gap-4">
        {days.map((day) => {
          const isToday = day.iso === todayIso
          const dayName = day.date.toLocaleDateString('tr-TR', { weekday: 'long' })
          return (
            <li key={day.iso} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <span className="sr-only">
                {dayName}: {day.total > 0 ? formatMinutes(day.total) : 'çalışma yok'}
              </span>
              <span
                aria-hidden="true"
                className="h-4 text-[11px] font-semibold whitespace-nowrap text-slate-500 dark:text-slate-400"
              >
                {day.total > 0 ? formatMinutesShort(day.total) : ''}
              </span>
              <div aria-hidden="true" className="flex w-full flex-1 items-end justify-center">
                {day.total > 0 ? (
                  <div
                    className="flex w-full max-w-12 flex-col-reverse overflow-hidden rounded-t-lg rounded-b-sm"
                    style={{ height: `${(day.total / scale) * 100}%` }}
                    title={`${dayName}: ${formatMinutes(day.total)}`}
                  >
                    {day.segments.map((segment) => (
                      <div
                        key={segment.course.id}
                        style={{
                          height: `${(segment.minutes / day.total) * 100}%`,
                          backgroundColor: segment.course.color,
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="h-1 w-full max-w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
                )}
              </div>
              <span
                aria-hidden="true"
                className={`text-xs font-semibold ${isToday ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}
              >
                {isToday ? 'Bugün' : shortWeekday(day.date)}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
