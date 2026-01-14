export function StatusCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      {title ? <div className="text-sm font-semibold">{title}</div> : null}
      <div className={title ? "mt-2 text-sm text-slate-300" : "text-sm text-slate-300"}>
        {children}
      </div>
    </div>
  )
}

