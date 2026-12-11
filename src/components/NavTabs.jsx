// Üst menüdeki sekmeler: gri bir "hap" içinde, seçili olan gradyanlı butonla öne çıkar.
// Aktif sekme aria-current ile ekran okuyuculara da bildirilir.
const TABS = [
  { id: 'dashboard', label: 'Panel' },
  { id: 'plan', label: 'Plan' },
  { id: 'courses', label: 'Dersler' },
  { id: 'calendar', label: 'Takvim' },
  { id: 'stats', label: 'İstatistik' },
]

export default function NavTabs({ activeView, onChange }) {
  return (
    <nav
      aria-label="Ana menü"
      className="flex justify-between gap-1 rounded-2xl bg-slate-900/5 dark:bg-white/10 p-1"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === activeView
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-xl px-2.5 py-2 text-sm font-semibold sm:px-4 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${isActive ? 'bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/25' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'}`}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
