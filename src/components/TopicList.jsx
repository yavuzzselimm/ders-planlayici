import TopicItem from './TopicItem'

// Bir dersin konularını listeler. Her konu için olay fonksiyonlarına konunun id'sini bağlıyoruz;
// böylece TopicItem hangi konu olduğunu bilmek zorunda kalmıyor.
export default function TopicList({ topics, color, onToggle, onUpdate, onDelete }) {
  if (topics.length === 0) {
    return (
      <p className="rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700 px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
        Bu derse henüz konu eklenmedi. Yukarıdaki formdan ilk konuyu ekle.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicItem
            topic={topic}
            color={color}
            onToggle={() => onToggle(topic.id)}
            onUpdate={(values) => onUpdate(topic.id, values)}
            onDelete={() => onDelete(topic.id)}
          />
        </li>
      ))}
    </ul>
  )
}
