// Listede gösterilecek bir şey yokken kullanıcıyı yönlendiren kutu.
// action verilirse ({ label, onClick }) altta bir buton gösterilir.
export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div aria-hidden="true" className="text-4xl">
        📚
      </div>
      <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
