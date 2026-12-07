import { daysUntil, formatDaysLeft } from '../utils/dateHelpers'

// Sınava kalan günü renkli bir rozetle gösterir.
// Renk kuralı: geçmiş gri, 0-3 gün kırmızı, 4-7 gün turuncu, daha uzak yeşil.
// Sınıflar tam yazılı (birleştirme yok) ki Tailwind derlerken hepsini görebilsin.
function getBadgeClass(days) {
  if (days === null || days < 0) return 'bg-slate-100 text-slate-600'
  if (days <= 3) return 'bg-red-100 text-red-800'
  if (days <= 7) return 'bg-orange-100 text-orange-800'
  return 'bg-emerald-100 text-emerald-800'
}

export default function CountdownBadge({ examDate }) {
  const days = daysUntil(examDate)

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${getBadgeClass(days)}`}
    >
      {formatDaysLeft(days)}
    </span>
  )
}
