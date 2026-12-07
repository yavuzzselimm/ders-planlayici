// Üst menüdeki sekmeler. Aktif sekme aria-current ile ekran okuyuculara da bildirilir.
const TABS = [
  { id: 'dashboard', label: 'Panel' },
  { id: 'courses', label: 'Dersler' },
]

export default function NavTabs({ activeView, onChange }) {
  return (
    <nav aria-label="Ana menü" className="flex gap-1">
      {TABS.map((tab) => {
        const isActive = tab.id === activeView
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isActive ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
