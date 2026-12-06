import { useEffect, useState } from 'react'

// LocalStorage'daki değeri okur. Anahtar yoksa ya da JSON bozuksa varsayılanı döner.
function readStoredValue(key, initialValue) {
  const fallback = typeof initialValue === 'function' ? initialValue() : initialValue
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch (error) {
    console.warn(`LocalStorage'daki "${key}" okunamadı, varsayılan veri kullanılıyor.`, error)
    return fallback
  }
}

/**
 * useState gibi çalışır, ama değer her değiştiğinde LocalStorage'a da kaydedilir.
 * Uygulamada LocalStorage'a sadece bu hook üzerinden erişilir (CLAUDE.md §8).
 *
 * @param {string} key            LocalStorage anahtarı
 * @param {*} initialValue        Kayıt yoksa kullanılacak değer (ya da onu üreten fonksiyon)
 * @param {Function} [normalize]  Okunan veriyi beklenen şekle getiren fonksiyon (opsiyonel)
 */
export function useLocalStorage(key, initialValue, normalize = (value) => value) {
  // Fonksiyon vererek "tembel başlatma" yapıyoruz: okuma sadece ilk render'da bir kez olur.
  const [value, setValue] = useState(() => normalize(readStoredValue(key, initialValue)))

  // value her değiştiğinde kaydet.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      // Kota dolu veya gizli modda yazma kapalı olabilir; uygulama yine de çalışmaya devam etsin.
      console.warn(`LocalStorage'a "${key}" kaydedilemedi.`, error)
    }
  }, [key, value])

  return [value, setValue]
}
