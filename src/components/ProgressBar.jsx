// Yatay ilerleme çubuğu. Genişlik ve renk dinamik olduğu için inline style kullanılıyor.
// role="progressbar" ekran okuyuculara yüzdeyi okutur.
export default function ProgressBar({ percent, color = '#3b82f6', label = 'İlerleme' }) {
  const safePercent = Math.min(100, Math.max(0, percent))

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safePercent}
      className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
    >
      <div
        className="h-full rounded-full transition-[width] duration-300"
        style={{ width: `${safePercent}%`, backgroundColor: color }}
      />
    </div>
  )
}
