import { daysUntil, formatDaysLeft } from '../utils/dateHelpers'

// Sınava kalan günü renkli bir rozetle gösterir.
// Renk kuralı: geçmiş gri, 0-3 gün kırmızı, 4-7 gün turuncu, daha uzak yeşil.
// Sınıflar tam yazılı (birleştirme yok) ki Tailwind derlerken hepsini görebilsin.
function getBadgeClass(days) {
  if (days === null || days < 0)
    return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
  if (days <= 3) return 'bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-300'
  if (days <= 7) return 'bg-orange-100 dark:bg-orange-500/20 text-orange-800 dark:text-orange-300'
  return 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300'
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
