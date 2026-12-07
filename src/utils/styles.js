// Birçok bileşende tekrar eden Tailwind sınıfları tek yerde.
// Tailwind .js dosyalarını da tarar; buradaki sınıflar derlemede üretilir.

export const card =
  'rounded-3xl bg-white/90 dark:bg-slate-900/80 p-6 shadow-lg shadow-indigo-900/5 dark:shadow-black/20 ring-1 ring-slate-900/5 dark:ring-white/10'

export const primaryButton =
  'rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 transition hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2'

// Kalan güne göre yazı rengi (CountdownBadge ile aynı kural): geçmiş gri, 0-3 kırmızı,
// 4-7 turuncu, sonrası yeşil.
export function urgencyText(days) {
  if (days === null || days < 0) return 'text-slate-400'
  if (days <= 3) return 'text-red-600 dark:text-red-400'
  if (days <= 7) return 'text-orange-500 dark:text-orange-400'
  return 'text-emerald-600 dark:text-emerald-400'
}
