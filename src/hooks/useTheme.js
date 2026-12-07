import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

const THEME_KEY = 'planlayici-theme'

// İlk açılışta kayıtlı tercih yoksa işletim sisteminin ayarına uyuyoruz.
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

// Tema geçersizse (elle bozulmuş veri) sistem temasına dön.
function normalizeTheme(value) {
  return value === 'dark' || value === 'light' ? value : getSystemTheme()
}

/**
 * Aydınlık / karanlık tema tercihi. Tercih LocalStorage'da saklanır.
 * Tema, <html> elemanına "dark" sınıfı eklenerek uygulanır; Tailwind'in dark: sınıfları buna bakar.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage(THEME_KEY, getSystemTheme, normalizeTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
