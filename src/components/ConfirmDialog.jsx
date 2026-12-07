import { useEffect, useRef } from 'react'

// Onay penceresi. Tarayıcının hazır <dialog> elemanını kullanır:
// showModal() ile açılınca arka plan karartılır, odak pencereye geçer, Esc ile kapanır.
// open: pencere açık mı. onConfirm: "Sil"e basıldı. onCancel: vazgeçildi (buton, Esc ya da dışarı tıklama).
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Sil',
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)

  // React state'i (open) ile <dialog>'un kendi açık/kapalı durumunu eşitliyoruz.
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onCancel={onCancel} // Esc tuşu
      onClick={(event) => {
        // Pencerenin dışına (karartılmış alana) tıklanınca kapat
        if (event.target === dialogRef.current) onCancel()
      }}
      aria-labelledby="confirm-title"
      className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-3xl bg-white dark:bg-slate-900 p-0 shadow-2xl backdrop:bg-slate-900/40 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-red-100 dark:bg-red-500/20 text-xl"
          >
            ⚠️
          </span>
          <div>
            <h2 id="confirm-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {title}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          {/* autoFocus: yanlışlıkla Enter'a basılırsa silme değil vazgeçme çalışsın */}
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className="rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 transition hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-red-600/25 transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
