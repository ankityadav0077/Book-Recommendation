import { useMemo, useState } from "react"
import { apiPost } from "../lib/api.js"
import { BookCard } from "../components/BookCard.jsx"
import { StatusCard } from "../components/StatusCard.jsx"

export function RecommendPage() {
  const [title, setTitle] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [items, setItems] = useState([])

  const canSubmit = useMemo(() => title.trim().length > 0 && !loading, [title, loading])

  async function onSubmit(e) {
    e.preventDefault()
    const t = title.trim()
    if (!t) return

    try {
      setLoading(true)
      setError("")
      setItems([])
      const json = await apiPost("/api/recommend", { title: t, k: 4 })
      const recs = Array.isArray(json?.items) ? json.items : []

      // Convert API shape ({title,author,image}) into BookCard shape
      setItems(
        recs.map((r) => ({
          "Book-Title": r.title,
          "Book-Author": r.author,
          "Image-URL-M": r.image,
          num_ratings: "",
          avg_rating: "",
        }))
      )
    } catch (e2) {
      setError(e2?.message || "Failed to get recommendations")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Get recommendations</h1>
        <p className="mt-1 text-sm text-slate-400">
          Enter a title exactly as it exists in the model (case-sensitive).
        </p>
      </div>

      <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <label className="text-xs text-slate-400">Book title</label>
        <div className="mt-1 flex flex-col gap-3 sm:flex-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder='e.g. "The Da Vinci Code"'
            className="w-full flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none ring-indigo-500/30 focus:ring-4"
          />
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Finding…" : "Recommend"}
          </button>
        </div>
      </form>

      {error ? <StatusCard title="Error">{error}</StatusCard> : null}

      {items.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => (
            <BookCard key={b["Book-Title"]} book={b} />
          ))}
        </div>
      ) : null}
    </div>
  )
}

