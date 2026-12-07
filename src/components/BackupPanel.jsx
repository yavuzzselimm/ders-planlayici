import { useRef, useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { backupFileName, parseBackup, serializeBackup } from '../utils/backup'
import { card } from '../utils/styles'

const buttonClass =
  'rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'

// Verileri JSON dosyasına yedekleme ve dosyadan geri yükleme.
export default function BackupPanel({ data, onRestore }) {
  const fileInputRef = useRef(null)
  const [pendingData, setPendingData] = useState(null) // onay bekleyen yedek
  const [status, setStatus] = useState(null) // { type: 'error' | 'success', text }

  // Dışa aktar: veriyi bir Blob'a (bellekteki dosya) koyup geçici bir link ile indiriyoruz.
  function handleExport() {
    const blob = new Blob([serializeBackup(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = backupFileName()
    link.click()
    URL.revokeObjectURL(url) // belleği serbest bırak
    setStatus({ type: 'success', text: 'Yedek dosyası indirildi.' })
  }

  // İçe aktar: seçilen dosyayı okuyup kontrol ediyoruz; sorun yoksa önce onay soruyoruz.
  async function handleFileChange(event) {
    const file = event.target.files[0]
    event.target.value = '' // aynı dosya tekrar seçilebilsin
    if (!file) return
    try {
      setPendingData(parseBackup(await file.text()))
      setStatus(null)
    } catch (error) {
      setStatus({ type: 'error', text: error.message })
    }
  }

  function confirmRestore() {
    onRestore(pendingData)
    setStatus({
      type: 'success',
      text: `Yedek geri yüklendi: ${pendingData.courses.length} ders.`,
    })
    setPendingData(null)
  }

  return (
    <section className={card} aria-labelledby="backup-heading">
      <h2 id="backup-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
        💾 Yedekleme
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Veriler sadece bu tarayıcıda saklanır. Tarayıcı verisi silinirse kaybolmasın diye ara sıra
        yedek al; başka bir cihaza geçerken de yedeği içe aktarabilirsin.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={handleExport} className={buttonClass}>
          ⬇️ Dışa aktar (JSON)
        </button>
        <button type="button" onClick={() => fileInputRef.current.click()} className={buttonClass}>
          ⬆️ İçe aktar
        </button>
        {/* Gerçek dosya seçici gizli; yukarıdaki buton onu tetikler */}
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Yedek dosyası seç"
        />
      </div>

      {status && (
        <p
          role="status"
          className={`mt-3 text-sm font-medium ${status.type === 'error' ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-300'}`}
        >
          {status.text}
        </p>
      )}

      <ConfirmDialog
        open={pendingData !== null}
        title="Yedek geri yüklensin mi?"
        message={
          pendingData &&
          `Şu anki ${data.courses.length} ders silinecek, yerine yedekteki ${pendingData.courses.length} ders gelecek. Bu işlem geri alınamaz.`
        }
        confirmLabel="Geri yükle"
        onConfirm={confirmRestore}
        onCancel={() => setPendingData(null)}
      />
    </section>
  )
}
