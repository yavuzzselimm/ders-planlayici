import ProgressRing from './ProgressRing'

// Panelin en üstündeki gradyanlı karşılama alanı: tarih, selam, özet ve beyaz ilerleme halkası.
// Arkadaki iki bulanık daire sadece süs (aria-hidden); overflow-hidden ile kutunun dışına taşmaz.
export default function DashboardHero({ todayLabel, summary, percent }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-6 text-white shadow-xl shadow-indigo-600/25 sm:p-8">
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-fuchsia-300/30 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-indigo-100">{todayLabel}</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Merhaba 👋</h2>
          <p className="mt-2 max-w-md text-indigo-50">{summary}</p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-3 pr-5 ring-1 ring-white/20 backdrop-blur-sm">
          <ProgressRing
            percent={percent}
            size={88}
            strokeWidth={9}
            color="#ffffff"
            trackClassName="stroke-white/25"
            textClassName="text-white text-xl"
          />
          <div>
            <p className="text-sm font-semibold">Genel ilerleme</p>
            <p className="text-xs text-indigo-100">tüm derslerdeki konular</p>
          </div>
        </div>
      </div>
    </section>
  )
}
