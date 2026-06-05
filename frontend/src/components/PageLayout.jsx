import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"

function PageLayout({ maxWidth = "max-w-6xl" }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className={`${maxWidth} mx-auto px-6 py-10 md:py-14`}>
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </div>
  )
}

export default PageLayout
