// Çalışma kayıtlarından istatistik hesapları. Bileşenlerden ayrı (saf fonksiyonlar) ki Node ile
// test edilebilsin. Tarihler hep YEREL gün olarak işlenir (bkz. dateHelpers).
import { WEEKDAY_LABELS } from './calendar'
import { startOfToday, toISODate } from './dateHelpers'

// Bugün dahil son `count` gün, eskiden yeniye: [{ date, iso }, ...]
// Gün eklerken saat değil gün numarasıyla ilerliyoruz; yaz saati geçişi sorun olmaz.
export function getRecentDays(count, today = startOfToday()) {
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (count - 1 - i))
    return { date, iso: toISODate(date) }
  })
}

// Bugünden geriye doğru üst üste çalışılan gün sayısı. Bugün henüz kayıt yoksa seri bozulmuş
// sayılmaz (gün bitmedi), dünden itibaren saymaya başlarız.
export function getStreak(logs, today = startOfToday()) {
  const studiedDays = new Set(logs.filter((log) => log.minutes > 0).map((log) => log.date))
  let offset = studiedDays.has(toISODate(today)) ? 0 : 1
  let streak = 0
  for (;;) {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset)
    if (!studiedDays.has(toISODate(day))) return streak
    streak++
    offset++
  }
}

/**
 * Son `dayCount` günün özeti.
 * days:         [{ date, iso, total, segments: [{ course, minutes }] }]  (grafik için)
 * courseTotals: [{ course, minutes }]  çoktan aza, sadece çalışılanlar
 * total, average (günlük ortalama, dakika), activeDays, streak
 */
export function summarizeStudy(logs, courses, today = startOfToday(), dayCount = 7) {
  const recentDays = getRecentDays(dayCount, today)
  const dayIndex = new Map(recentDays.map((day, i) => [day.iso, i]))
  const courseIndex = new Map(courses.map((course, i) => [course.id, i]))

  // minutesGrid[gün][ders]: o gün o derse kaç dakika çalışıldı
  const minutesGrid = recentDays.map(() => courses.map(() => 0))
  for (const log of logs) {
    const d = dayIndex.get(log.date)
    const c = courseIndex.get(log.courseId)
    if (d === undefined || c === undefined) continue // aralık dışında ya da silinmiş ders
    minutesGrid[d][c] += log.minutes
  }

  const days = recentDays.map((day, d) => {
    const segments = courses
      .map((course, c) => ({ course, minutes: minutesGrid[d][c] }))
      .filter((segment) => segment.minutes > 0)
    const total = segments.reduce((sum, segment) => sum + segment.minutes, 0)
    return { ...day, total, segments }
  })

  const courseTotals = courses
    .map((course, c) => ({
      course,
      minutes: minutesGrid.reduce((sum, row) => sum + row[c], 0),
    }))
    .filter((item) => item.minutes > 0)
    .sort((a, b) => b.minutes - a.minutes)

  const total = days.reduce((sum, day) => sum + day.total, 0)
  return {
    days,
    courseTotals,
    total,
    average: Math.round(total / dayCount),
    activeDays: days.filter((day) => day.total > 0).length,
    streak: getStreak(logs, today),
  }
}

// En yeni kayıt önce: önce tarihe göre, aynı gündekilerde sonradan eklenen önce.
export function sortLogsNewestFirst(logs) {
  return logs
    .map((log, order) => ({ log, order }))
    .sort((a, b) => b.log.date.localeCompare(a.log.date) || b.order - a.order)
    .map((item) => item.log)
}

// 45 -> "45 dk", 90 -> "1 sa 30 dk", 120 -> "2 sa"
export function formatMinutes(minutes) {
  if (minutes < 60) return `${minutes} dk`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} sa` : `${hours} sa ${rest} dk`
}

// Grafik etiketleri için kısa yazım: 45 -> "45 dk", 90 -> "1,5 sa", 125 -> "2,1 sa"
export function formatMinutesShort(minutes) {
  if (minutes < 60) return `${minutes} dk`
  return `${(Math.round(minutes / 6) / 10).toLocaleString('tr-TR')} sa`
}

// Gün adının kısası: Pazartesi -> "Pzt"
export function shortWeekday(date) {
  return WEEKDAY_LABELS[(date.getDay() + 6) % 7]
}

// Listeler için: "Bugün", "Dün" ya da "5 Aralık"
export function formatRelativeDay(iso, today = startOfToday()) {
  if (iso === toISODate(today)) return 'Bugün'
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)
  if (iso === toISODate(yesterday)) return 'Dün'
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
  })
}
