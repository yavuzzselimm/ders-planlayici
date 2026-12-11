// Veri modeli: sabitler, yeni kayıt oluşturma, doğrulama ve
// LocalStorage'dan gelen verinin güvenli hale getirilmesi.
import { parseLocalDate } from './dateHelpers'
import { normalizeStudyLog } from './studyLog'

export const STORAGE_KEY = 'planlayici-data'
export const DATA_VERSION = 1
export const MAX_NAME_LENGTH = 60

// Hazır ders renkleri. Etiketler ekran okuyucular için (aria-label).
export const COURSE_COLORS = [
  { value: '#3b82f6', label: 'Mavi' },
  { value: '#10b981', label: 'Yeşil' },
  { value: '#ef4444', label: 'Kırmızı' },
  { value: '#f97316', label: 'Turuncu' },
  { value: '#8b5cf6', label: 'Mor' },
  { value: '#ec4899', label: 'Pembe' },
  { value: '#14b8a6', label: 'Turkuaz' },
  { value: '#eab308', label: 'Sarı' },
]

const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i

export function createEmptyData() {
  return { version: DATA_VERSION, courses: [], studyLogs: [] }
}

// crypto.randomUUID() sadece "güvenli bağlamda" (https veya localhost) çalışır.
// Telefondan yerel ağ IP'si ile açınca hata vermesin diye yedek üretici var.
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function createCourse({ name, color, examDate }) {
  return { id: generateId(), name, color, examDate, topics: [] }
}

// Form değerlerini kontrol eder; hata yoksa boş nesne döner.
// Geçmiş tarih burada HATA değil, formda gösterilen bir UYARIdır.
export function validateCourse({ name, color, examDate }) {
  const errors = {}
  const trimmedName = (name ?? '').trim()

  if (!trimmedName) errors.name = 'Ders adı boş olamaz.'
  else if (trimmedName.length > MAX_NAME_LENGTH)
    errors.name = `Ders adı en fazla ${MAX_NAME_LENGTH} karakter olabilir.`

  if (!HEX_COLOR_PATTERN.test(color ?? '')) errors.color = 'Geçerli bir renk seç.'

  if (!examDate) errors.examDate = 'Sınav tarihini seç.'
  else if (!parseLocalDate(examDate)) errors.examDate = 'Geçerli bir tarih gir.'

  return errors
}

// ---------- Konular (Aşama 2) ----------

export const MAX_TOPIC_TITLE_LENGTH = 80
// Bir günde en fazla bu kadar saat çalışma planlanır (planner.js kullanır).
export const DAILY_STUDY_LIMIT_HOURS = 8
// Planlayıcı konuları bölmediği için bir konu bir güne sığmalı; daha uzunsa parçalara bölünmeli.
export const MAX_TOPIC_HOURS = DAILY_STUDY_LIMIT_HOURS

// Zorluk seviyeleri. Rozet sınıfları burada TAM yazılı; Tailwind derlerken bunları görebilsin
// diye `bg-${renk}-100` gibi birleştirme yapmıyoruz.
export const DIFFICULTY_LEVELS = [
  {
    value: 1,
    label: 'Kolay',
    badgeClass: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300',
  },
  {
    value: 2,
    label: 'Orta',
    badgeClass: 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300',
  },
  {
    value: 3,
    label: 'Zor',
    badgeClass: 'bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-300',
  },
]

export function getDifficulty(value) {
  return DIFFICULTY_LEVELS.find((level) => level.value === value) ?? DIFFICULTY_LEVELS[1]
}

export function createTopic({ title, difficulty, estimatedHours }) {
  return { id: generateId(), title, done: false, difficulty, estimatedHours }
}

// estimatedHours burada sayı olarak beklenir (form metni Number'a çevirip gönderir).
export function validateTopic({ title, difficulty, estimatedHours }) {
  const errors = {}
  const trimmedTitle = (title ?? '').trim()

  if (!trimmedTitle) errors.title = 'Konu adı boş olamaz.'
  else if (trimmedTitle.length > MAX_TOPIC_TITLE_LENGTH)
    errors.title = `Konu adı en fazla ${MAX_TOPIC_TITLE_LENGTH} karakter olabilir.`

  if (!DIFFICULTY_LEVELS.some((level) => level.value === difficulty))
    errors.difficulty = 'Bir zorluk seç.'

  if (!Number.isFinite(estimatedHours) || estimatedHours <= 0)
    errors.estimatedHours = 'Süre 0’dan büyük bir sayı olmalı.'
  else if (estimatedHours > MAX_TOPIC_HOURS)
    errors.estimatedHours = `Süre en fazla ${MAX_TOPIC_HOURS} saat olabilir; daha uzunsa konuyu parçalara böl.`

  return errors
}

// 4.5 -> "4,5 sa" (Türkçede ondalık ayırıcı virgül)
export function formatHours(hours) {
  return `${hours.toLocaleString('tr-TR')} sa`
}

// İlerleme konu SAYISINA göre hesaplanır: 4 konudan 1'i bittiyse %25.
export function getCourseProgress(course) {
  const total = course.topics.length
  const done = course.topics.filter((topic) => topic.done).length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return { done, total, percent }
}

// ---------- LocalStorage verisini güvenli hale getirme ----------

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function normalizeTopic(topic) {
  if (!isObject(topic) || typeof topic.id !== 'string' || typeof topic.title !== 'string') {
    return null
  }
  const hours = Number(topic.estimatedHours)
  return {
    ...topic,
    done: topic.done === true,
    // doneAt sadece bitmiş konuda anlamlı (hangi gün bitirildi, "YYYY-MM-DD")
    doneAt: topic.done === true && typeof topic.doneAt === 'string' ? topic.doneAt : undefined,
    difficulty: getDifficulty(topic.difficulty).value,
    estimatedHours: Number.isFinite(hours) && hours > 0 ? hours : 1,
  }
}

// Tek bir dersi eksik alanlara karşı tamamlar; kullanılamayacak kadar bozuksa null döner.
function normalizeCourse(course) {
  if (!isObject(course) || typeof course.id !== 'string' || typeof course.name !== 'string') {
    return null
  }
  return {
    ...course,
    color: HEX_COLOR_PATTERN.test(course.color ?? '') ? course.color : COURSE_COLORS[0].value,
    examDate: typeof course.examDate === 'string' ? course.examDate : '',
    topics: Array.isArray(course.topics) ? course.topics.map(normalizeTopic).filter(Boolean) : [],
  }
}

// LocalStorage'dan okunan veri elle değiştirilmiş ya da eski olabilir.
// Uygulama çökmesin diye her zaman beklenen şekle getiriyoruz.
export function normalizeData(raw) {
  if (!isObject(raw)) return createEmptyData()
  const courses = Array.isArray(raw.courses) ? raw.courses.map(normalizeCourse).filter(Boolean) : []
  // Çalışma kayıtları derslerden SONRA: var olmayan derse ait kayıtlar atılsın.
  const courseIds = new Set(courses.map((course) => course.id))
  const studyLogs = Array.isArray(raw.studyLogs)
    ? raw.studyLogs.map((log) => normalizeStudyLog(log, courseIds)).filter(Boolean)
    : []
  return { version: DATA_VERSION, courses, studyLogs }
}
