import { useEffect, useMemo, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { apiGet } from "../lib/api.js"
import { StatusCard } from "../components/StatusCard.jsx"

export function BookDetailsPage() {
  const { title: encodedTitle } = useParams()
  const title = useMemo(() => decodeURIComponent(encodedTitle || ""), [encodedTitle])
  const location = useLocation()

  const [book, setBook] = useState(location.state?.book || null)
  const [loading, setLoading] = useState(!book)
  const [error, setError] = useState("")

  useEffect(() => {
    if (book) return
    let alive = true
    async function load() {
      try {
        setLoading(true)
        setError("")
        const json = await apiGet("/api/popular")
        const items = Array.isArray(json?.items) ? json.items : []
        const found = items.find((b) => b["Book-Title"] === title) || null
        if (!alive) return
        setBook(found)
        if (!found) setError("Book not found in popular list.")
      } catch (e) {
        if (!alive) return
        setError(e?.message || "Failed to load book")
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [book, title])

  if (loading) return <StatusCard title="Loading">Loading book details…</StatusCard>

  if (!book) {
    return (
      <div className="space-y-4">
        <StatusCard title="Not found">{error || "Book not found."}</StatusCard>
        <Link className="text-sm text-indigo-300 hover:text-indigo-200" to="/">
          ← Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link className="text-sm text-indigo-300 hover:text-indigo-200" to="/">
          ← Back
        </Link>
        <Link className="text-sm text-indigo-300 hover:text-indigo-200" to="/recommend">
          Try recommendations →
        </Link>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="h-48 w-32 flex-none overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
            {book["Image-URL-M"] ? (
              <img
                src={book["Image-URL-M"]}
                alt={book["Book-Title"]}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-xl font-bold">{book["Book-Title"]}</h1>
            <p className="mt-1 text-sm text-slate-300">{book["Book-Author"]}</p>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="rounded bg-white/5 px-2 py-1 ring-1 ring-white/10">
                ★ {Number(book.avg_rating).toFixed(2)}
              </span>
              <span className="rounded bg-white/5 px-2 py-1 ring-1 ring-white/10">
                {book.num_ratings} ratings
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
              This details view uses the popular list data. Next we can enrich it (ISBN, year,
              publisher) by adding a dedicated API endpoint in Express/Python.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

