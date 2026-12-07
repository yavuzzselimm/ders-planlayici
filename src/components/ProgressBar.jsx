// Yatay ilerleme çubuğu. Genişlik ve renk dinamik olduğu için inline style kullanılıyor.
// role="progressbar" ekran okuyuculara yüzdeyi okutur.
// trackClassName: çubuğun boş kısmının rengi (renkli zeminde ör. 'bg-white/30').
export default function ProgressBar({
  percent,
  color = '#4f46e5',
  label = 'İlerleme',
  trackClassName = 'bg-slate-200/80 dark:bg-slate-700/80',
}) {
  const safePercent = Math.min(100, Math.max(0, percent))

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safePercent}
      className={`h-2.5 w-full overflow-hidden rounded-full ${trackClassName}`}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{ width: `${safePercent}%`, backgroundColor: color }}
      />
    </div>
  )
}
