import CountdownBadge from './CountdownBadge'
import ProgressBar from './ProgressBar'
import { colorSurface } from '../utils/color'
import { getCourseProgress } from '../utils/dataModel'
import { formatDate } from '../utils/dateHelpers'
import { primaryButton } from '../utils/styles'

const smallButton =
  'rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

// Tek bir dersin kartı: üstte dersin rengiyle dolu başlık, altta ilerleme ve butonlar.
// Kartın herhangi bir yerine tıklamak dersi düzenleme moduna alır ("gerilmiş buton" yöntemi):
// kartı baştan sona kaplayan görünmez bir buton var; "Konular" ve "Sil" onun bir kat üstünde durur,
// böylece kendi işlerini yaparlar. Butona Tab ile gelinip Enter ile de basılabilir.
// hover:-translate-y-1: fareyle üzerine gelince kart 4px yukarı kalkar.
export default function CourseCard({ course, isEditing, onEdit, onDelete, onOpen }) {
  const { done, total, percent } = getCourseProgress(course)
  const initial = course.name.trim().charAt(0).toLocaleUpperCase('tr-TR') || '?'

  return (
    <article
      // relative: görünmez buton kartın sınırlarına yerleşsin. isolate: kartın içindeki z-10/z-20
      // katmanları sadece kartın içinde geçerli olsun (yoksa sabit üst başlığın üstüne çıkabilirlerdi).
      className={`relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-white dark:bg-slate-900 shadow-lg shadow-indigo-900/5 dark:shadow-black/20 ring-1 transition hover:-translate-y-1 hover:shadow-xl ${isEditing ? 'ring-4 ring-indigo-400' : 'ring-slate-900/5 dark:ring-white/10'}`}
    >
      {/* Kartı kaplayan görünmez düzenleme butonu. ring-inset: odak halkası kartın içine çizilir
          (dışa çizilse overflow-hidden yüzünden kesilirdi). */}
      <button
        type="button"
        onClick={onEdit}
        aria-label={`${course.name} dersini düzenle`}
        title="Düzenlemek için tıkla"
        className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:ring-inset"
      />

      {/* Renkli başlık. Yazı rengi colorSurface ile zemine göre seçilir (sarıda koyu yazı). */}
      <div className="relative overflow-hidden p-5" style={colorSurface(course.color)}>
        {/* Sağ üstte büyük, soluk baş harf: sadece süs */}
        <span
          aria-hidden="true"
          className="absolute -top-4 -right-1 text-8xl leading-none font-extrabold opacity-15 select-none"
        >
          {initial}
        </span>
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold break-words">{course.name}</h3>
            <p className="text-sm font-medium opacity-90">
              <time dateTime={course.examDate}>{formatDate(course.examDate)}</time>
            </p>
          </div>
          {/* Rozetin çerçevesi. inline-flex: rozet yazı satırının taban çizgisine oturmasın, tam ortalansın.
              Karanlıkta çerçeve boşluğu (p-0) kalkar ve zemin opak olur; iç rozetin yarı saydam rengi
              bunun üstüne biner, iki hap tek hap gibi görünür. */}
          <span className="inline-flex shrink-0 rounded-full bg-white/90 p-0.5 shadow-sm dark:bg-slate-900 dark:p-0">
            <CountdownBadge examDate={course.examDate} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex justify-between text-sm font-semibold text-slate-600 dark:text-slate-400">
          <span>{total === 0 ? 'Konu yok' : `${done}/${total} konu`}</span>
          <span style={{ color: course.color }}>%{percent}</span>
        </div>
        <ProgressBar percent={percent} color={course.color} label={`${course.name} ilerlemesi`} />

        {/* mt-auto: butonları kartın altına iter; yan yana kartlarda butonlar aynı hizada durur.
            relative z-20: bu butonlar görünmez düzenleme butonunun üstünde kalsın, tıklama onlara gitsin.
            pointer-events-none: satırın butonlar arasındaki boş kısmı tıklamayı alttaki düzenleme
            butonuna geçirsin (yoksa orası "ölü bölge" olurdu); butonların kendisi -auto ile tıklanır. */}
        <div className="pointer-events-none relative z-20 mt-auto flex flex-wrap gap-2 pt-5">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${course.name} konularını aç`}
            className={`pointer-events-auto ${primaryButton}`}
          >
            Konular →
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`${course.name} dersini sil`}
            className={`${smallButton} pointer-events-auto ml-auto text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 focus-visible:ring-red-500`}
          >
            Sil
          </button>
        </div>
      </div>
    </article>
  )
}
