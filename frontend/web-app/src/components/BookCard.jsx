import { Link } from "react-router-dom"

export function BookCard({ book }) {
  const title = book["Book-Title"]
  const author = book["Book-Author"]
  const image = book["Image-URL-M"]
  const votes = book.num_ratings
  const rating = book.avg_rating

  return (
    <Link
      to={`/book/${encodeURIComponent(title)}`}
      state={{ book }}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/[0.07]"
    >
      <div className="flex gap-4 p-4">
        <div className="h-24 w-16 flex-none overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-white">{title}</div>
          <div className="truncate text-xs text-slate-300">{author}</div>
          <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
            <span className="rounded bg-white/5 px-2 py-1 ring-1 ring-white/10">
              ★ {Number(rating).toFixed(2)}
            </span>
            <span>{votes} ratings</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

