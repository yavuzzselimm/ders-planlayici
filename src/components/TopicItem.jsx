import { useState } from 'react'
import TopicForm from './TopicForm'
import { formatHours, getDifficulty } from '../utils/dataModel'

const buttonBase =
  'rounded-md px-2.5 py-1 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

// Tek bir konu satırı. "Düzenle"ye basılınca aynı satırda TopicForm açılır.
// Düzenleme durumu sadece bu satırı ilgilendirdiği için state burada (yukarı taşımaya gerek yok).
export default function TopicItem({ topic, color, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const difficulty = getDifficulty(topic.difficulty)
  const checkboxId = `topic-${topic.id}`

  if (isEditing) {
    return (
      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 ring-1 ring-slate-200 dark:ring-slate-700">
        <TopicForm
          initialTopic={topic}
          onSubmit={(values) => {
            onUpdate(values)
            setIsEditing(false)
          }}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    )
  }

  return (
    // flex-wrap + basis-48: dar ekranda konu adı en az 12rem yer kaplar; sığmazsa rozet ve
    // butonlar alt satıra geçer (yoksa ad harf harf kırılıyordu).
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50">
      <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
        {/* accentColor: onay kutusunu dersin rengine boyar */}
        <input
          id={checkboxId}
          type="checkbox"
          checked={topic.done}
          onChange={onToggle}
          className="h-5 w-5 shrink-0 cursor-pointer"
          style={{ accentColor: color }}
        />
        <label
          htmlFor={checkboxId}
          className={`min-w-0 flex-1 cursor-pointer break-words ${topic.done ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}
        >
          {topic.title}
        </label>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${difficulty.badgeClass}`}>
          {difficulty.label}
        </span>
        <span className="text-sm whitespace-nowrap text-slate-500 dark:text-slate-400">
          {formatHours(topic.estimatedHours)}
        </span>

        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label={`${topic.title} konusunu düzenle`}
            className={`${buttonBase} text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:ring-indigo-500`}
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`${topic.title} konusunu sil`}
            className={`${buttonBase} text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 focus-visible:ring-red-500`}
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  )
}
