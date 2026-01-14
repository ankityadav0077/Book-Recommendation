import { Link } from "react-router-dom"

export function NotFoundPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="text-sm font-semibold">404</div>
        <div className="mt-2 text-sm text-slate-300">This page doesn’t exist.</div>
      </div>
      <Link className="text-sm text-indigo-300 hover:text-indigo-200" to="/">
        ← Back to Home
      </Link>
    </div>
  )
}

