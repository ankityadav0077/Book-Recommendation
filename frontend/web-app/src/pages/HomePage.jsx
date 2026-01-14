import { useEffect, useMemo, useState } from "react"
import { apiGet } from "../lib/api.js"
import { BookCard } from "../components/BookCard.jsx"
import { StatusCard } from "../components/StatusCard.jsx"

export function HomePage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")

  useEffect(() => {
    let alive = true
    async function load() {
      try {
        setLoading(true)
        setError("")
        const json = await apiGet("/api/popular")
        if (!alive) return
        setItems(Array.isArray(json?.items) ? json.items : [])
      } catch (e) {
        if (!alive) return
        setError(e?.message || "Failed to load popular books")
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((b) => {
      const t = String(b["Book-Title"] || "").toLowerCase()
      const a = String(b["Book-Author"] || "").toLowerCase()
      return t.includes(q) || a.includes(q)
    })
  }, [items, query])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Popular books</h1>
          <p className="mt-1 text-sm text-slate-400">
            Top books by average rating (with enough votes).
          </p>
        </div>
        <div className="sm:w-96">
          <label className="text-xs text-slate-400">Search</label>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title or author…"
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none ring-indigo-500/30 focus:ring-4"
          />
        </div>
      </div>

      {loading ? <StatusCard title="Loading">Fetching popular books…</StatusCard> : null}
      {error ? (
        <StatusCard title="Error">
          {error}. Make sure Python + Express are running (try{" "}
          <code className="rounded bg-white/5 px-1 py-0.5">start-all.cmd</code>).
        </StatusCard>
      ) : null}

      {!loading && !error ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <BookCard key={b["Book-Title"]} book={b} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

