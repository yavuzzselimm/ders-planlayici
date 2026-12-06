// Veri modeli (CLAUDE.md §5): sabitler, yeni kayıt oluşturma, doğrulama ve
// LocalStorage'dan gelen verinin güvenli hale getirilmesi.
import { parseLocalDate } from './dateHelpers'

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
// Telefondan yerel ağ IP'si ile (http://192.168...) açınca hata vermesin diye yedek üretici var.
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

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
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
    topics: Array.isArray(course.topics) ? course.topics : [],
  }
}

// LocalStorage'dan okunan veri elle değiştirilmiş ya da eski olabilir.
// Uygulama çökmesin diye her zaman beklenen şekle getiriyoruz (CLAUDE.md §5, §11).
export function normalizeData(raw) {
  if (!isObject(raw)) return createEmptyData()
  return {
    version: DATA_VERSION,
    courses: Array.isArray(raw.courses) ? raw.courses.map(normalizeCourse).filter(Boolean) : [],
    studyLogs: Array.isArray(raw.studyLogs) ? raw.studyLogs : [],
  }
}
