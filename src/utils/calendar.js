// Aylık takvim hesapları. Bileşenden ayrı tutuyoruz ki Node ile test edilebilsin.

// Türkiye'de hafta Pazartesi başlar.
export const WEEKDAY_LABELS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

// Date -> "YYYY-MM-DD" (YEREL saate göre). toISOString() kullanmıyoruz çünkü o UTC'ye çevirir
// ve Türkiye'de gece yarısı bir önceki güne kayar.
export function toISODate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Takvimde gösterilecek günler: ayın ilk haftasının Pazartesi'sinden başlayıp tam haftalar.
// month 0'dan başlar (0 = Ocak). Sonuç 28, 35 ya da 42 günlük bir dizi olur.
export function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1)
  // getDay(): Pazar 0, Pazartesi 1 ... Pazartesi'yi 0 yapmak için kaydırıyoruz.
  const offset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate() // ayın 0. günü = önceki ayın sonu
  const weeks = Math.ceil((offset + daysInMonth) / 7)

  // new Date(yıl, ay, gün) taşan günleri kendisi düzeltir: 1 - 1 = 0 -> önceki ayın son günü.
  // Saat eklemek yerine gün numarasıyla ilerlediğimiz için yaz saati geçişi sorun olmaz.
  return Array.from({ length: weeks * 7 }, (_, i) => new Date(year, month, 1 - offset + i))
}

// Dersleri sınav tarihine göre gruplar: { "2026-12-09": [Matematik, ...] }
export function groupExamsByDate(courses) {
  const map = {}
  for (const course of courses) {
    if (!course.examDate) continue
    if (!map[course.examDate]) map[course.examDate] = [] // bu tarih ilk kez geliyorsa boş liste aç
    map[course.examDate].push(course)
  }
  return map
}

// Ay başlığı: "Aralık 2026"
export function formatMonthTitle(year, month) {
  return new Date(year, month, 1).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })
}

// Önceki / sonraki ay. Aralık'tan sonra Ocak'a, yılı da artırarak geçer.
export function shiftMonth({ year, month }, delta) {
  const date = new Date(year, month + delta, 1)
  return { year: date.getFullYear(), month: date.getMonth() }
}
