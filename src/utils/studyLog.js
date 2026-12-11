// Çalışma kayıtları: "hangi derse, hangi gün, kaç dakika çalıştım".
// Kayıt şekli: { id, courseId, date: "YYYY-MM-DD", minutes }
import { parseLocalDate, startOfToday } from './dateHelpers'

// Tek kayıtta en fazla 10 saat. Daha uzun bir oturum büyük ihtimalle yazım hatasıdır (450 yerine 4500).
export const MAX_LOG_MINUTES = 600
// Formdaki hızlı seçim düğmeleri (dakika).
export const QUICK_MINUTES = [25, 45, 60, 90]

// Form değerlerini kontrol eder; hata yoksa boş nesne döner. minutes sayı olarak beklenir.
export function validateStudyLog({ courseId, date, minutes }, today = startOfToday()) {
  const errors = {}
  if (typeof courseId !== 'string' || courseId === '') errors.courseId = 'Bir ders seç.'

  const day = parseLocalDate(date)
  if (!day) errors.date = 'Geçerli bir tarih gir.'
  else if (day > today) errors.date = 'İleri bir tarihe kayıt girilemez.'

  if (!Number.isInteger(minutes) || minutes < 1)
    errors.minutes = 'Süre en az 1 dakika olan tam bir sayı olmalı.'
  else if (minutes > MAX_LOG_MINUTES)
    errors.minutes = `Tek kayıtta en fazla ${MAX_LOG_MINUTES} dakika (10 saat) girilebilir.`

  return errors
}

// LocalStorage'dan okunan tek kaydı güvenli hale getirir; kullanılamazsa null.
// courseIds: var olan derslerin id'leri. Silinmiş bir derse ait kayıt atılır.
export function normalizeStudyLog(log, courseIds) {
  if (log === null || typeof log !== 'object' || Array.isArray(log)) return null
  if (typeof log.id !== 'string' || !courseIds.has(log.courseId)) return null
  if (!parseLocalDate(log.date)) return null
  const minutes = Number(log.minutes)
  if (!Number.isFinite(minutes) || minutes <= 0) return null
  return { id: log.id, courseId: log.courseId, date: log.date, minutes: Math.round(minutes) }
}
