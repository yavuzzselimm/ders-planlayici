// Tema düğmesi. Her basışta tercih sırayla değişir: Sistem -> Açık -> Koyu -> Sistem.
// Simge ŞU ANKİ tercihi gösterir; ekran okuyucu için etiket hem şu anki hem sonraki temayı söyler.
const OPTIONS = {
  system: { icon: '💻', label: 'Sistem' },
  light: { icon: '☀️', label: 'Açık' },
  dark: { icon: '🌙', label: 'Koyu' },
}
const NEXT = { system: 'light', light: 'dark', dark: 'system' }

export default function ThemeToggle({ preference, onCycle }) {
  const current = OPTIONS[preference]
  const next = OPTIONS[NEXT[preference]]

  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={`Tema: ${current.label}. ${next.label} temaya geçmek için tıkla.`}
      title={`Tema: ${current.label} (değiştirmek için tıkla)`}
      className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900/5 text-lg transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-white/10 dark:hover:bg-white/20"
    >
      <span aria-hidden="true">{current.icon}</span>
    </button>
  )
}
