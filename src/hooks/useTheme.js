import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const THEME_KEY = 'planlayici-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

// Kullanıcının seçebileceği tercihler, düğmeye her basışta bu sırayla değişir.
// 'system': işletim sisteminin ayarına uy (varsayılan).
export const THEME_PREFERENCES = ['system', 'light', 'dark']

// Bozuk ya da eski bir değer gelirse varsayılana (sistem) dön.
function normalizePreference(value) {
  return THEME_PREFERENCES.includes(value) ? value : 'system'
}

/**
 * Tema tercihi: 'system' | 'light' | 'dark'. Tercih LocalStorage'da saklanır.
 * 'system' seçiliyken işletim sistemi açık/koyu değiştirince site de ANINDA değişir.
 * Tema, <html> elemanına "dark" sınıfı eklenerek uygulanır; Tailwind'in dark: sınıfları buna bakar.
 */
export function useTheme() {
  const [preference, setPreference] = useLocalStorage(THEME_KEY, 'system', normalizePreference)

  // İşletim sistemi şu an koyu temada mı? matchMedia ile soruyoruz ve değişikliği dinliyoruz.
  const [systemIsDark, setSystemIsDark] = useState(() => window.matchMedia(DARK_QUERY).matches)
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY)
    const handleChange = (event) => setSystemIsDark(event.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange) // bileşen kalkınca dinlemeyi bırak
  }, [])

  // Ekranda gerçekten uygulanan tema: tercih "sistem" ise sistemin ayarı, değilse tercihin kendisi.
  const resolvedTheme = preference === 'system' ? (systemIsDark ? 'dark' : 'light') : preference

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
  }, [resolvedTheme])

  // Sistem -> Açık -> Koyu -> Sistem ...
  function cycleTheme() {
    setPreference((current) => {
      const index = THEME_PREFERENCES.indexOf(current)
      return THEME_PREFERENCES[(index + 1) % THEME_PREFERENCES.length]
    })
  }

  return { preference, resolvedTheme, cycleTheme }
}
