// Panel ekranı için hesaplamalar. Bileşenlerden ayrı tutuyoruz ki Node ile kolayca test edilebilsin.
import { daysUntil } from './dateHelpers'

// Dersleri sınav tarihine göre üç gruba ayırır:
// upcoming: bugün ve sonrası, en yakın en üstte
// past: geçmiş sınavlar, en yenisi en üstte
// undated: tarihi olmayan / bozuk olanlar
export function groupCoursesByExam(courses, today) {
  const withDays = courses.map((course) => ({ course, days: daysUntil(course.examDate, today) }))

  const upcoming = withDays.filter((item) => item.days !== null && item.days >= 0)
  const past = withDays.filter((item) => item.days !== null && item.days < 0)
  const undated = withDays.filter((item) => item.days === null)

  upcoming.sort((a, b) => a.days - b.days)
  past.sort((a, b) => b.days - a.days)

  return { upcoming, past, undated }
}

// Tüm derslerdeki konuların toplam ilerlemesi (konu sayısına göre).
export function getOverallProgress(courses) {
  const topics = courses.flatMap((course) => course.topics)
  const done = topics.filter((topic) => topic.done).length
  const total = topics.length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return { done, total, percent }
}

// Henüz bitmemiş konuların tahmini süreleri toplamı (saat).
export function getRemainingHours(courses) {
  return courses
    .flatMap((course) => course.topics)
    .filter((topic) => !topic.done)
    .reduce((sum, topic) => sum + topic.estimatedHours, 0)
}
