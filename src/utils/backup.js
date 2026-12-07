// Verinin JSON dosyası olarak yedeklenmesi ve geri yüklenmesi.
// LocalStorage tarayıcıya bağlıdır: tarayıcı verisi silinirse ya da başka cihaza geçilirse
// dersler kaybolur. Yedek dosyası bu yüzden önemli.
import { normalizeData } from './dataModel'
import { startOfToday, toISODate } from './dateHelpers'

// Yedek dosyasının adı: "planlayici-yedek-2026-12-07.json"
export function backupFileName(today = startOfToday()) {
  return `planlayici-yedek-${toISODate(today)}.json`
}

// Veriyi okunaklı (girintili) JSON metnine çevirir.
export function serializeBackup(data) {
  return JSON.stringify(data, null, 2)
}

// Dosyadan okunan metni kontrol edip uygulamanın veri şekline getirir.
// Sorun varsa kullanıcıya gösterilecek Türkçe mesajla hata fırlatır.
export function parseBackup(text) {
  let raw
  try {
    raw = JSON.parse(text)
  } catch {
    throw new Error('Dosya okunamadı: geçerli bir JSON dosyası değil.')
  }
  // Başka bir JSON dosyası seçilmiş olabilir; en azından "courses" dizisi olmalı.
  if (raw === null || typeof raw !== 'object' || !Array.isArray(raw.courses)) {
    throw new Error('Bu dosya bir Ders Planlayıcı yedeği değil.')
  }
  // Bozuk dersler/konular normalizeData ile ayıklanır, eksik alanlar tamamlanır.
  return normalizeData(raw)
}
