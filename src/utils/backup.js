// Verinin JSON dosyası olarak yedeklenmesi ve geri yüklenmesi.
// LocalStorage tarayıcıya bağlıdır: tarayıcı verisi silinirse ya da başka cihaza geçilirse
// dersler kaybolur. Yedek dosyası bu yüzden önemli.
//
// İçe aktarılan dosyaya GÜVENMİYORUZ: kullanıcı yanlış ya da elle bozulmuş bir dosya seçebilir.
// Bu yüzden "beyaz liste" yöntemi: sadece bildiğimiz alanları, doğru tipte ve formdaki kurallara
// uyuyorsa alıyoruz. Geri kalan her şey atılır. Hatalı ders/konu atlanır ve sayısı bildirilir.
import { DATA_VERSION, validateCourse, validateTopic } from './dataModel'
import { validateStudyLog } from './studyLog'
import { parseLocalDate, startOfToday, toISODate } from './dateHelpers'

// Makul sınırlar: gerçek bir yedek birkaç KB'tır. Çok büyük dosya sayfayı dondurabilir ve
// LocalStorage'ın ~5 MB sınırını aşabilir.
export const MAX_BACKUP_BYTES = 1024 * 1024 // 1 MB
const MAX_COURSES = 100
const MAX_TOPICS_PER_COURSE = 200
const MAX_ID_LENGTH = 100
const MAX_STUDY_LOGS = 5000

// Yedek dosyasının adı: "planlayici-yedek-2026-12-07.json"
export function backupFileName(today = startOfToday()) {
  return `planlayici-yedek-${toISODate(today)}.json`
}

// Veriyi okunaklı (girintili) JSON metnine çevirir.
export function serializeBackup(data) {
  return JSON.stringify(data, null, 2)
}

// Düz nesne mi? (dizi, null, sayı vb. değil)
function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isValidId(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= MAX_ID_LENGTH
}

// Tek bir konuyu kontrol eder. Geçerliyse SADECE bilinen alanlarla yeni bir nesne, değilse null.
function sanitizeTopic(topic) {
  if (!isPlainObject(topic) || !isValidId(topic.id)) return null
  const { title, difficulty, estimatedHours, done = false, doneAt } = topic
  // Tip kontrolü önce: validateTopic metin/sayı bekler, yanlış tipte çökmesin.
  if (typeof title !== 'string' || typeof difficulty !== 'number') return null
  if (typeof estimatedHours !== 'number' || typeof done !== 'boolean') return null
  if (Object.keys(validateTopic({ title, difficulty, estimatedHours })).length > 0) return null

  const clean = { id: topic.id, title: title.trim(), done, difficulty, estimatedHours }
  // doneAt sadece bitmiş konuda ve geçerli bir tarihse alınır; değilse sessizce bırakılır.
  if (done && parseLocalDate(doneAt)) clean.doneAt = doneAt
  return clean
}

// Tek bir dersi (ve konularını) kontrol eder. Dönen: { course, skippedTopics } ya da null.
function sanitizeCourse(course, seenTopicIds) {
  if (!isPlainObject(course) || !isValidId(course.id)) return null
  const { name, color, examDate, topics = [] } = course
  if (typeof name !== 'string' || typeof color !== 'string' || typeof examDate !== 'string') {
    return null
  }
  if (!Array.isArray(topics) || topics.length > MAX_TOPICS_PER_COURSE) return null
  if (Object.keys(validateCourse({ name, color, examDate })).length > 0) return null

  let skippedTopics = 0
  const cleanTopics = []
  for (const topic of topics) {
    const clean = sanitizeTopic(topic)
    // Aynı id iki kez olursa ikincisi atlanır (yoksa işaretleme yanlış konuya gidebilirdi).
    if (!clean || seenTopicIds.has(clean.id)) {
      skippedTopics++
      continue
    }
    seenTopicIds.add(clean.id)
    cleanTopics.push(clean)
  }
  return {
    course: { id: course.id, name: name.trim(), color, examDate, topics: cleanTopics },
    skippedTopics,
  }
}

// Tek bir çalışma kaydını kontrol eder. courseIds: yedekten ALINAN derslerin id'leri;
// alınmayan (hatalı) bir derse ait kayıt da atılır.
function sanitizeStudyLog(log, courseIds) {
  if (!isPlainObject(log) || !isValidId(log.id)) return null
  const { courseId, date, minutes } = log
  if (typeof courseId !== 'string' || typeof date !== 'string' || typeof minutes !== 'number') {
    return null
  }
  if (!courseIds.has(courseId)) return null
  if (Object.keys(validateStudyLog({ courseId, date, minutes })).length > 0) return null
  return { id: log.id, courseId, date, minutes }
}

// Çalışma kayıtlarını toplu kontrol eder. Dönen: { studyLogs, skipped }.
// Eski yedeklerde studyLogs alanı olmayabilir; o zaman boş liste.
function sanitizeStudyLogs(rawLogs, courseIds) {
  if (rawLogs === undefined) return { studyLogs: [], skipped: 0 }
  if (!Array.isArray(rawLogs)) throw new Error('Yedekteki çalışma kayıtları bozuk.')
  if (rawLogs.length > MAX_STUDY_LOGS) {
    throw new Error(`Yedekte çok fazla çalışma kaydı var (en fazla ${MAX_STUDY_LOGS}).`)
  }
  const seenIds = new Set()
  const studyLogs = []
  for (const log of rawLogs) {
    const clean = sanitizeStudyLog(log, courseIds)
    if (!clean || seenIds.has(clean.id)) continue
    seenIds.add(clean.id)
    studyLogs.push(clean)
  }
  return { studyLogs, skipped: rawLogs.length - studyLogs.length }
}

// Dosyadan okunan metni sıkı denetimden geçirir.
// Dönen: { data, skipped: { courses, topics, studyLogs } }. Kullanılamaz dosyada Türkçe mesajlı hata fırlatır.
export function parseBackup(text) {
  if (typeof text !== 'string' || text.trim() === '') {
    throw new Error('Dosya boş.')
  }
  if (text.length > MAX_BACKUP_BYTES) {
    throw new Error('Dosya çok büyük; bu bir Ders Planlayıcı yedeği olamaz.')
  }

  let raw
  try {
    raw = JSON.parse(text)
  } catch {
    throw new Error('Dosya okunamadı: geçerli bir JSON dosyası değil.')
  }
  if (!isPlainObject(raw) || !Array.isArray(raw.courses)) {
    throw new Error('Bu dosya bir Ders Planlayıcı yedeği değil.')
  }
  if (raw.version !== undefined && raw.version !== DATA_VERSION) {
    throw new Error('Bu yedeğin sürümü desteklenmiyor.')
  }
  if (raw.courses.length > MAX_COURSES) {
    throw new Error(`Yedekte çok fazla ders var (en fazla ${MAX_COURSES}).`)
  }

  const seenCourseIds = new Set()
  const seenTopicIds = new Set()
  const courses = []
  let skippedCourses = 0
  let skippedTopics = 0
  for (const course of raw.courses) {
    const result = sanitizeCourse(course, seenTopicIds)
    if (!result || seenCourseIds.has(result.course.id)) {
      skippedCourses++
      continue
    }
    seenCourseIds.add(result.course.id)
    courses.push(result.course)
    skippedTopics += result.skippedTopics
  }

  // Dosyada ders vardı ama hiçbiri geçerli değilse: mevcut veriyi boş listeyle değiştirmeyelim.
  if (raw.courses.length > 0 && courses.length === 0) {
    throw new Error('Yedekteki derslerin hiçbiri geçerli değil; hiçbir şey değiştirilmedi.')
  }

  const logs = sanitizeStudyLogs(raw.studyLogs, seenCourseIds)
  return {
    data: { version: DATA_VERSION, courses, studyLogs: logs.studyLogs },
    skipped: { courses: skippedCourses, topics: skippedTopics, studyLogs: logs.skipped },
  }
}
