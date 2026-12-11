// Halka şeklinde ilerleme göstergesi (SVG).
// Nasıl çalışır: Çemberin çevresi kadar uzun bir "kesikli çizgi" (strokeDasharray) çiziyoruz.
// strokeDashoffset ile çizginin ne kadarının boş kalacağını söylüyoruz; %60 ise çevrenin %40'ı boş.
// trackClassName / textClassName: koyu (gradyan) zeminde beyaz halka kullanabilmek için.
// children verilirse ortada yüzde yerine o gösterilir (ör. pomodoro saati).
export default function ProgressRing({
  percent,
  size = 104,
  strokeWidth = 10,
  color = '#4f46e5',
  trackClassName = 'stroke-slate-100',
  textClassName = 'text-2xl text-slate-900 dark:text-slate-100',
  children,
}) {
  const safePercent = Math.min(100, Math.max(0, percent))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - safePercent / 100)

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      {/* -rotate-90: çizim saat 3 yönünden değil, saat 12'den başlasın */}
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className={trackClassName}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <span className={`absolute inset-0 grid place-items-center font-extrabold ${textClassName}`}>
        {children ?? `%${safePercent}`}
      </span>
    </div>
  )
}
