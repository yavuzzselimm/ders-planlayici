import { primaryButton } from '../utils/styles'

// Listede gösterilecek bir şey yokken kullanıcıyı yönlendiren kutu.
// action verilirse ({ label, onClick }) altta bir buton gösterilir.
export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-indigo-200 bg-white/80 px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-3xl shadow-lg shadow-violet-500/30"
      >
        📚
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      {action && (
        <button type="button" onClick={action.onClick} className={`mt-6 ${primaryButton}`}>
          {action.label}
        </button>
      )}
    </div>
  )
}
