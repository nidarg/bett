import { useEffect, useState } from "react"
import {
  useSearchParams,
  Link,
  useNavigate
} from "react-router-dom"

function ActivationPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token")
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [connectingTelegram, setConnectingTelegram] = useState(false)
  const [subscriber, setSubscriber] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    const validateToken = async () => {
      try {
        if (!token) {
          setErrorMessage("Token lipsă.")
          setLoading(false)
          return
        }

        const response = await fetch(
          `${API_URL}/api/activate?token=${token}`
        )

        const result = await response.json()

        if (!response.ok || !result.success) {
          setErrorMessage(
            result.message || "Token invalid sau expirat."
          )
          setLoading(false)
          return
        }

        setSubscriber(result.subscriber)
        setLoading(false)
      } catch {
        setErrorMessage("Nu s-a putut valida tokenul.")
        setLoading(false)
      }
    }

    validateToken()
  }, [token, API_URL])

  const handleTelegramConnect = () => {
    setConnectingTelegram(true)

    window.open(
      `https://t.me/live_betting_insights_bot?start=${token}`,
      "_blank"
    )

    setTimeout(() => {
      navigate("/")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <div className="bg-white rounded-2xl p-10 border border-slate-200 shadow-sm text-center">
          {loading && (
            <>
              <h1 className="text-3xl font-bold mb-4 tracking-tight">
                Verificăm activarea...
              </h1>
              <p className="text-slate-600">
                Te rugăm să aștepți câteva secunde.
              </p>
            </>
          )}

          {!loading && errorMessage && (
            <>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center border border-rose-200">
                <span className="text-3xl">!</span>
              </div>

              <h1 className="text-3xl font-bold mb-4 tracking-tight">
                Activare eșuată
              </h1>

              <p className="text-rose-700 mb-8">
                {errorMessage}
              </p>

              <Link
                to="/"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 transition-colors px-6 py-3 rounded-xl font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                Înapoi la pagina principală
              </Link>
            </>
          )}

          {!loading && subscriber && (
            <>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-200">
                <span className="text-3xl">✓</span>
              </div>

              <h1 className="text-3xl font-bold mb-4 tracking-tight">
                Activare validă
              </h1>

              <p className="text-slate-600 mb-4">
                Contul asociat cu emailul de mai jos a fost validat cu succes:
              </p>

              <p className="text-indigo-700 font-semibold mb-6">
                {subscriber.email}
              </p>

              <p className="text-slate-600 mb-6">
                După conectare vei primi linkul privat direct în Telegram.
              </p>

              <button
                onClick={handleTelegramConnect}
                disabled={connectingTelegram}
                className="bg-indigo-600 hover:bg-indigo-700 transition-colors px-6 py-3 rounded-xl font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 inline-block disabled:opacity-50"
              >
                {connectingTelegram
                  ? "Deschidem Telegram..."
                  : "Conectează Telegram"}
              </button>

              <Link
                to="/"
                className="block mt-4 text-sm text-slate-500 hover:text-slate-900 transition-colors"
              >
                Înapoi la pagina principală
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ActivationPage
