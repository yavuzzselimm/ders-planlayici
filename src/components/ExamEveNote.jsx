// Sınav öncesi gün mesajı: o gün sadece sınavı gelen ders(ler) çalışılır.
// eves: [{ course, daysToExam }]. Mesaj, kartın kendi gününe göre yazılır: sınav o günün
// ertesindeyse "Yarın ... sınavın var", sınav bugünse (daysToExam 0) "Bugün ... sınavın var".

// ["Fizik", "Kimya", "Tarih"] -> "Fizik, Kimya ve Tarih"
function joinNames(items) {
  const names = items.map(({ course }) => course.name)
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} ve ${names.at(-1)}`
}

function Message({ icon, title, children }) {
  return (
    <div className="flex gap-3">
      <span aria-hidden="true" className="text-2xl leading-none">
        {icon}
      </span>
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-0.5 text-indigo-800 dark:text-indigo-200">{children}</p>
      </div>
    </div>
  )
}

export default function ExamEveNote({ eves }) {
  if (eves.length === 0) return null
  const examToday = eves.filter((eve) => eve.daysToExam === 0)
  const examTomorrow = eves.filter((eve) => eve.daysToExam > 0)
  // "sınavın" / "sınavların": birden fazla ders varsa çoğul
  const examWord = (items) => (items.length > 1 ? 'sınavların' : 'sınavın')

  return (
    <div className="space-y-3 rounded-2xl bg-linear-to-r from-indigo-50 to-fuchsia-50 dark:from-indigo-500/15 dark:to-fuchsia-500/15 px-4 py-3 text-sm text-indigo-950 dark:text-indigo-100 ring-1 ring-indigo-100 dark:ring-indigo-500/20">
      {examToday.length > 0 && (
        <Message icon="🎯" title={`Bugün ${joinNames(examToday)} ${examWord(examToday)} var!`}>
          Yeni konuya başlama; sınava kadar önemli noktalara son bir göz at. Sakin ol, hazırsın.
          Başarılar! 🍀
        </Message>
      )}
      {examTomorrow.length > 0 && (
        <Message
          icon="📌"
          title={`Yarın ${joinNames(examTomorrow)} ${examWord(examTomorrow)} var!`}
        >
          Bugün sadece bu {examTomorrow.length > 1 ? 'derslere' : 'derse'} odaklan: önce eksik
          konularını bitir, sonra genel tekrar yap. Akşam erken yat, dinlenmiş bir kafayla gir.
          Başarılar! 💪
        </Message>
      )}
    </div>
  )
}
