// Paneldeki küçük istatistik kutusu: renkli ikon + büyük değer + açıklama.
// tone: kutunun renk teması. Sınıflar tam yazılı ki Tailwind derlerken görebilsin.
const TONES = {
  indigo: {
    box: 'bg-indigo-50 dark:bg-indigo-500/15 ring-indigo-100 dark:ring-indigo-500/20',
    icon: 'from-indigo-500 to-violet-500',
  },
  rose: {
    box: 'bg-rose-50 dark:bg-rose-500/10 ring-rose-100 dark:ring-rose-500/20',
    icon: 'from-rose-500 to-orange-400',
  },
  emerald: {
    box: 'bg-emerald-50 dark:bg-emerald-500/10 ring-emerald-100 dark:ring-emerald-500/20',
    icon: 'from-emerald-500 to-teal-400',
  },
  amber: {
    box: 'bg-amber-50 dark:bg-amber-500/10 ring-amber-100 dark:ring-amber-500/20',
    icon: 'from-amber-400 to-orange-500',
  },
}

export default function StatTile({ icon, label, value, hint, tone = 'indigo' }) {
  const colors = TONES[tone]

  return (
    <div className={`rounded-2xl p-4 ring-1 ${colors.box}`}>
      <span
        aria-hidden="true"
        className={`grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br text-lg shadow-sm ${colors.icon}`}
      >
        {icon}
      </span>
      <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="truncate text-2xl font-extrabold text-slate-900 dark:text-slate-100">{value}</p>
      {hint && (
        <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">{hint}</p>
      )}
    </div>
  )
}
