import { NavLink, Outlet } from "react-router-dom"

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "rounded-md px-3 py-2 text-sm font-medium transition",
          isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white",
        ].join(" ")
      }
      end={to === "/"}
    >
      {children}
    </NavLink>
  )
}

export function AppLayout() {
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20">
              <span className="text-sm font-bold">BR</span>
            </div>
            <div>
              <div className="text-sm font-semibold leading-4">Book Recommender</div>
              <div className="text-xs text-slate-400">React + Express + Python</div>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/recommend">Recommend</NavItem>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto max-w-6xl px-4 text-xs text-slate-500">
          Tip: Start services with <code className="rounded bg-white/5 px-1 py-0.5">start-all.cmd</code>
        </div>
      </footer>
    </div>
  )
}

