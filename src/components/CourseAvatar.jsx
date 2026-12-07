import { colorSurface } from '../utils/color'

// Dersin baş harfi, dersin rengiyle dolu bir kare içinde. Kartlara ve listelere renk katar.
// Yazı rengi zemine göre otomatik seçilir (sarıda koyu, diğerlerinde beyaz).
const SIZES = {
  sm: 'h-11 w-11 rounded-xl text-lg',
  lg: 'h-16 w-16 rounded-2xl text-3xl',
}

export default function CourseAvatar({ course, size = 'sm' }) {
  // toLocaleUpperCase('tr-TR'): "i" harfi "İ" olsun (İngilizce kurala göre "I" olurdu)
  const initial = course.name.trim().charAt(0).toLocaleUpperCase('tr-TR') || '?'

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center font-extrabold shadow-sm ${SIZES[size]}`}
      style={colorSurface(course.color)}
    >
      {initial}
    </span>
  )
}
