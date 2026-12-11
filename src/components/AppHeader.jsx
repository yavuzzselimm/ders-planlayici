import NavTabs from './NavTabs'
import ThemeToggle from './ThemeToggle'

// Üst başlık: logo, uygulama adı ve sekmeler.
// sticky + backdrop-blur: sayfa kayarken başlık üstte kalır, arkası buzlu cam gibi görünür.
export default function AppHeader({ activeView, onChangeView, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/60 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="order-1 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-xl shadow-lg shadow-violet-500/30"
          >
            📚
          </span>
          <div>
            <h1 className="bg-linear-to-r from-indigo-700 to-fuchsia-600 dark:from-indigo-300 dark:to-fuchsia-300 bg-clip-text text-xl leading-tight font-extrabold tracking-tight text-transparent">
              Ders Planlayıcı
            </h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Sınavlarına planlı hazırlan
            </p>
          </div>
        </div>
        {/* Mobilde 5 sekme tema düğmesiyle aynı satıra sığmıyor: düğme logonun yanına çıkar,
            sekmeler alt satırda tam genişlik olur. order-* sınıfları sadece görsel sırayı değiştirir. */}
        <div className="order-3 w-full sm:order-2 sm:ml-auto sm:w-auto">
          <NavTabs activeView={activeView} onChange={onChangeView} />
        </div>
        <div className="order-2 sm:order-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
