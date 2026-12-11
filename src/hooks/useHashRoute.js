import { useEffect, useState } from 'react'

// Basit adres (route) yönetimi. Hangi ekranın açık olduğu adresin # kısmında tutulur:
//   #/          Panel            #/dersler   Dersler
//   #/plan      Haftalık plan    #/takvim    Takvim
//   #/istatistik Çalışma istatistikleri
//   #/ders/<id> Ders detayı
// Neden? Ekran değişince tarayıcı geçmişine kayıt düşer: geri/ileri tuşları uygulama içinde
// çalışır, sayfa yenilenince aynı ekran açılır. # kullandığımız için sunucunun bir şey bilmesi
// gerekmez (Netlify'da ek ayar yok); # sonrası tarayıcıdan hiç çıkmaz.

const VIEW_PATHS = {
  dashboard: '/',
  plan: '/plan',
  courses: '/dersler',
  calendar: '/takvim',
  stats: '/istatistik',
}

// "#/ders/abc" -> { view: 'course', courseId: 'abc' }. Bilinmeyen adres panele düşer.
function parseHash(hash) {
  const path = hash.replace(/^#/, '') || '/'
  const courseMatch = /^\/ders\/(.+)$/.exec(path)
  if (courseMatch) return { view: 'course', courseId: decodeURIComponent(courseMatch[1]) }
  const view = Object.keys(VIEW_PATHS).find((key) => VIEW_PATHS[key] === path)
  return { view: view ?? 'dashboard', courseId: null }
}

export function pathForView(view) {
  return VIEW_PATHS[view] ?? '/'
}

export function pathForCourse(courseId) {
  return `/ders/${encodeURIComponent(courseId)}`
}

/**
 * Döner: { route, navigate, goBack }
 * route:    { view, courseId } (adresten okunur)
 * navigate: yeni adrese git, geçmişe kayıt ekle ("replace" ile eklemeden değiştir)
 * goBack:   uygulama içinde bir önceki ekrana dön
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  // Geri/ileri tuşu ya da adres çubuğu elle değişince adresi tekrar oku.
  useEffect(() => {
    const syncFromUrl = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('popstate', syncFromUrl)
    window.addEventListener('hashchange', syncFromUrl)
    return () => {
      window.removeEventListener('popstate', syncFromUrl)
      window.removeEventListener('hashchange', syncFromUrl)
    }
  }, [])

  function navigate(path, { replace = false } = {}) {
    if (window.location.hash.replace(/^#/, '') === path) return // zaten oradayız
    // inApp: bu kaydı uygulama ekledi; goBack güvenle geri gidebilir mi diye buna bakıyoruz.
    const method = replace ? 'replaceState' : 'pushState'
    window.history[method]({ inApp: true }, '', `#${path}`)
    setRoute(parseHash(window.location.hash)) // pushState olay tetiklemez, state'i biz güncelliyoruz
  }

  // "← Geri" butonu: uygulama içinden gelindiyse tarayıcının geri adımı (geldiği sekmeye döner).
  // Sayfa doğrudan bir ders adresiyle açıldıysa geri gitmek siteden çıkarırdı; o zaman Dersler'e git.
  function goBack(fallbackPath) {
    if (window.history.state?.inApp) window.history.back()
    else navigate(fallbackPath, { replace: true })
  }

  return { route, navigate, goBack }
}
