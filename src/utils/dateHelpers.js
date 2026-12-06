// Tarih yardımcıları.
// Neden new Date("2027-01-15") kullanmıyoruz? Çünkü bu yazım UTC gece yarısı olarak
// yorumlanır ve bazı saat dilimlerinde bir önceki güne kayabilir (CLAUDE.md §11).
// Bunun yerine yıl/ay/gün parçalarını ayırıp YEREL saatle Date oluşturuyoruz.

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

// "YYYY-MM-DD" metnini yerel gece yarısına ait bir Date'e çevirir. Geçersizse null döner.
export function parseLocalDate(dateStr) {
  if (typeof dateStr !== 'string') return null
  const match = ISO_DATE_PATTERN.exec(dateStr)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day) // ay 0'dan başlar

  // 2027-02-31 gibi tarihleri JS sessizce 3 Mart'a çevirir; bunu yakalıyoruz.
  const isSameDay =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  return isSameDay ? date : null
}

// Bugünün yerel gece yarısı (saat bilgisi sıfırlanmış).
export function startOfToday() {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

// Verilen tarih bugünden önceyse true. Bugün geçmiş sayılmaz.
export function isPastDate(dateStr) {
  const date = parseLocalDate(dateStr)
  return date !== null && date < startOfToday()
}

// Kullanıcıya gösterilecek Türkçe tarih: "15 Ocak 2027"
export function formatDate(dateStr) {
  const date = parseLocalDate(dateStr)
  if (!date) return 'Tarih yok'
  return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}
