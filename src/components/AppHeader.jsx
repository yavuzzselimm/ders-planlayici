import NavTabs from './NavTabs'

// Üst başlık: logo, uygulama adı ve sekmeler.
// sticky + backdrop-blur: sayfa kayarken başlık üstte kalır, arkası buzlu cam gibi görünür.
export default function AppHeader({ activeView, onChangeView }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/60 bg-white/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-xl shadow-lg shadow-violet-500/30"
          >
            📚
          </span>
          <div>
            <h1 className="bg-linear-to-r from-indigo-700 to-fuchsia-600 bg-clip-text text-xl leading-tight font-extrabold tracking-tight text-transparent">
              Ders Planlayıcı
            </h1>
            <p className="text-xs font-medium text-slate-500">Sınavlarına planlı hazırlan</p>
          </div>
        </div>
        <NavTabs activeView={activeView} onChange={onChangeView} />
      </div>
    </header>
  )
}
