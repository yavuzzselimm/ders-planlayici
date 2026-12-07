// "Bugün ne çalışmalıyım?" algoritması. Plan sınav tarihlerine göre kurulur:
// 1. Sınavdan önceki gün o dersin "sınav öncesi günü"dür: o gün SADECE o ders çalışılır.
//    Aynı gün iki dersin sınavı varsa ikisi de o güne girer.
// 2. Konular, sınava kadar kalan serbest günlere tahmini süreleriyle eşit yayılır. Her ders kendi
//    temposunda ilerlediği için bir günde birden fazla ders olur.
// 3. Sınavı yakın olan ders önce yerleşir. Bir güne en fazla 8 saat konur; dolu günde konu en yakın
//    boş güne kayar, hiçbir yere sığmazsa "sığmayanlar" listesine düşer.
import { DAILY_STUDY_LIMIT_HOURS } from './dataModel'
import { daysUntil, startOfToday, toISODate } from './dateHelpers'

// Ondalık toplamlar (0.1 + 0.2) tam sınırda yanlış sonuç vermesin diye küçük pay.
const EPSILON = 1e-9

// Zor ve uzun konular önce.
function compareTopics(a, b) {
  return b.difficulty - a.difficulty || b.estimatedHours - a.estimatedHours
}

// Sınav öncesi gün (0 = bugün). Sınav bugün ya da yarınsa bu gün bugündür.
function examEveDay(daysToExam) {
  return Math.max(0, daysToExam - 1)
}

// Bir dersin konularını günlere yerleştirir. loads (günlük saatler) ve placed burada güncellenir.
function placeCourse(
  { course, daysToExam },
  eveOwners,
  loads,
  placed,
  unscheduled,
  todayIso,
  limit,
) {
  const eve = examEveDay(daysToExam)
  // Başka bir dersin sınav öncesi gününe bu dersten konu konmaz.
  const freeDays = []
  for (let day = 0; day < eve; day++) {
    if (!eveOwners[day]) freeDays.push(day)
  }
  // Konular önce serbest günlere yayılır; sınav öncesi gün tekrar ve taşan konular için kalır.
  const spreadDays = freeDays.length > 0 ? freeDays : [eve]
  const fallbackDays = freeDays.length > 0 ? [eve] : []

  // Bugün bitirilen konular bugünde sabit kalır ve sıralamada yerini korur: böylece bir konuyu
  // işaretleyince sonraki konular bugüne kaymaz. Daha önceki günlerde bitenler plana girmez.
  const doneToday = course.topics.filter((topic) => topic.done && topic.doneAt === todayIso)
  const remaining = course.topics.filter((topic) => !topic.done).sort(compareTopics)
  const sequence = [...doneToday, ...remaining]
  const totalHours = sequence.reduce((sum, topic) => sum + topic.estimatedHours, 0)
  const hoursPerDay = totalHours / spreadDays.length

  let hoursBefore = 0
  for (const topic of sequence) {
    const hours = topic.estimatedHours
    const task = { course, topic, daysToExam }
    // Eşit tempoda bu konunun düşmesi gereken gün (serbest günler listesindeki sırası).
    const target = Math.min(spreadDays.length - 1, Math.floor(hoursBefore / hoursPerDay + EPSILON))
    hoursBefore += hours

    if (topic.done) {
      loads[0] += hours
      placed.push({ day: 0, task })
      continue
    }

    // Önce hedef gün, sonra sonraki günler, sonra önceki günler, en son sınav öncesi gün.
    const candidates = [
      ...spreadDays.slice(target),
      ...spreadDays.slice(0, target).reverse(),
      ...fallbackDays,
    ]
    // Sınırdan uzun bir konu (eski veride olabilir) boş bir güne tek başına konabilir.
    const day = candidates.find(
      (d) => loads[d] + hours <= limit + EPSILON || (loads[d] === 0 && hours > limit),
    )
    if (day === undefined) {
      unscheduled.push(task)
    } else {
      loads[day] += hours
      placed.push({ day, task })
    }
  }
}

// Tüm dersler için plan.
// Dönen değer: { byDate: { iso: [görev] }, evesByDate: { iso: [{ course, daysToExam }] }, unscheduled }
// görev = { course, topic, daysToExam }. evesByDate: o gün hangi derslerin sınav öncesi günü.
export function buildStudyPlan(courses, today = startOfToday(), limit = DAILY_STUDY_LIMIT_HOURS) {
  const todayIso = toISODate(today)
  const isoOf = (day) =>
    toISODate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + day))

  // Sınavı geçmiş ya da tarihi olmayan dersler plana girmez; kalanlar sınav tarihine göre sıralı.
  const active = courses
    .map((course) => ({ course, daysToExam: daysUntil(course.examDate, today) }))
    .filter(({ daysToExam }) => daysToExam !== null && daysToExam >= 0)
    .sort((a, b) => a.daysToExam - b.daysToExam)

  const horizon = active.reduce((max, item) => Math.max(max, examEveDay(item.daysToExam)), 0)
  const loads = new Array(horizon + 1).fill(0)
  // gün -> o gün sınav öncesi günü olan dersler: [{ course, daysToExam }]
  const eveOwners = new Array(horizon + 1).fill(null)
  for (const item of active) {
    const eve = examEveDay(item.daysToExam)
    eveOwners[eve] = [...(eveOwners[eve] ?? []), item]
  }

  const placed = []
  const unscheduled = []
  for (const item of active) {
    placeCourse(item, eveOwners, loads, placed, unscheduled, todayIso, limit)
  }

  const byDate = {}
  for (const { day, task } of placed) {
    const iso = isoOf(day)
    byDate[iso] ??= []
    byDate[iso].push(task)
  }
  // Gün içinde sınavı en yakın ders önce, sonra zor konu önce.
  for (const tasks of Object.values(byDate)) {
    tasks.sort((a, b) => a.daysToExam - b.daysToExam || compareTopics(a.topic, b.topic))
  }

  const evesByDate = {}
  eveOwners.forEach((owners, day) => {
    if (owners) evesByDate[isoOf(day)] = owners
  })
  return { byDate, evesByDate, unscheduled }
}

// Bir görev listesinin toplam süresi ve bitenlerin sayısı (kart başlıkları için).
export function summarizeTasks(tasks) {
  const hours = tasks.reduce((sum, task) => sum + task.topic.estimatedHours, 0)
  const done = tasks.filter((task) => task.topic.done).length
  return { hours, done, total: tasks.length }
}

// Bugünden başlayan `length` günlük liste. Haftalık plan ekranı için.
// Dönen değer: { days: [{ date, iso, tasks, eves }], unscheduled }
export function getPlanDays(courses, length = 7, today = startOfToday()) {
  const { byDate, evesByDate, unscheduled } = buildStudyPlan(courses, today)
  const days = Array.from({ length }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + index)
    const iso = toISODate(date)
    return { date, iso, tasks: byDate[iso] ?? [], eves: evesByDate[iso] ?? [] }
  })
  return { days, unscheduled }
}
