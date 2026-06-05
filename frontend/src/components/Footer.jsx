import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="mt-14 border-t border-slate-200/70 pt-8 pb-4 text-sm text-slate-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} BetSmartBetLive. Toate drepturile rezervate.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-4 text-center">
          <Link to="/privacy-policy" className="hover:text-slate-900 transition-colors">
            Politica de confidențialitate
          </Link>

          <Link to="/terms-and-conditions" className="hover:text-slate-900 transition-colors">
            Termeni și condiții
          </Link>

          <Link to="/risk-disclaimer" className="hover:text-slate-900 transition-colors">
            Avertisment risc
          </Link>

          <Link to="/cookie-policy" className="hover:text-slate-900 transition-colors">
            Politica de cookie-uri
          </Link>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
