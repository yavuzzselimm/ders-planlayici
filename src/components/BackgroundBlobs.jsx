// Arka plandaki bulanık renk lekeleri (sadece süs). fixed: sayfa kayarken yerinde durur.
export default function BackgroundBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:opacity-40"
    >
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-300/40 blur-3xl" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl" />
      <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
    </div>
  )
}
