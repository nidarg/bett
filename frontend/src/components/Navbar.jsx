import { Link, useLocation } from "react-router-dom"

function Navbar() {
  const location = useLocation()

  const navItems = [
    { label: "Opinie", to: "/opinie" },
    { label: "Strategie", to: "/strategie" },
    { label: "Istoric", to: "/history" },
    { label: "Contact", to: "/contact" }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 md:mb-14 pb-6 border-b border-slate-200/70">
      <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900">
        BetSmartBetLive
      </Link>

      <nav className="flex flex-wrap items-center justify-center gap-2 text-sm md:text-base">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`rounded-lg px-3 py-2 transition-colors ${
              isActive(item.to)
                ? "bg-slate-100 text-slate-900 font-semibold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
