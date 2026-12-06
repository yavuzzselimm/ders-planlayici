// Listede gösterilecek bir şey yokken kullanıcıyı yönlendiren kutu.
export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div aria-hidden="true" className="text-4xl">
        📚
      </div>
      <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  )
}
