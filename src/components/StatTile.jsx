// Paneldeki küçük istatistik kutusu: renkli ikon + büyük değer + açıklama.
// tone: kutunun renk teması. Sınıflar tam yazılı ki Tailwind derlerken görebilsin.
const TONES = {
  indigo: { box: 'bg-indigo-50 ring-indigo-100', icon: 'from-indigo-500 to-violet-500' },
  rose: { box: 'bg-rose-50 ring-rose-100', icon: 'from-rose-500 to-orange-400' },
  emerald: { box: 'bg-emerald-50 ring-emerald-100', icon: 'from-emerald-500 to-teal-400' },
  amber: { box: 'bg-amber-50 ring-amber-100', icon: 'from-amber-400 to-orange-500' },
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
      <p className="mt-3 text-sm font-medium text-slate-500">{label}</p>
      <p className="truncate text-2xl font-extrabold text-slate-900">{value}</p>
      {hint && <p className="truncate text-xs font-medium text-slate-500">{hint}</p>}
    </div>
  )
}
