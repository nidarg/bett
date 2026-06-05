import { useEffect, useState } from "react"
import { useSearchParams, Link } from "react-router-dom"

const MAX_RETRIES = 5
const RETRY_DELAY_MS = 2000

function SuccessPage() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get("session_id")

  const [loading, setLoading] = useState(true)
  const [activationToken, setActivationToken] = useState("")
  const [subscriber, setSubscriber] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [attempt, setAttempt] = useState(1)

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    let timeoutId

    const getActivationData = async (retryCount = 1) => {
      try {
        if (!sessionId) {
          setErrorMessage("Lipsește session_id din URL.")
          setLoading(false)
          return
        }

        console.log(`Activation fetch attempt ${retryCount}/${MAX_RETRIES}`)

        const response = await fetch(
          `${API_URL}/api/checkout-session?session_id=${sessionId}`
        )

        const result = await response.json()

        if (response.ok && result.success && result.activationToken) {
          setActivationToken(result.activationToken)
          setSubscriber(result.subscriber)
          setLoading(false)
          return
        }

        if (retryCount < MAX_RETRIES) {
          setAttempt(retryCount + 1)

          timeoutId = setTimeout(() => {
            getActivationData(retryCount + 1)
          }, RETRY_DELAY_MS)

          return
        }

        setErrorMessage(
          result.message ||
            "Nu am putut obține datele de activare. Te rugăm să reîncerci."
        )
        setLoading(false)
      } catch {
        if (retryCount < MAX_RETRIES) {
          setAttempt(retryCount + 1)

          timeoutId = setTimeout(() => {
            getActivationData(retryCount + 1)
          }, RETRY_DELAY_MS)

          return
        }

        setErrorMessage("Nu s-a putut conecta la server.")
        setLoading(false)
      }
    }

    getActivationData()

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [sessionId, API_URL])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <div className="bg-white rounded-2xl p-10 border border-slate-200 shadow-sm text-center">
          {loading && (
            <>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-200">
                <span className="text-3xl">⏳</span>
              </div>

              <h1 className="text-4xl font-bold mb-4 tracking-tight">
                Procesăm activarea...
              </h1>

              <p className="text-slate-600 mb-3">
                Confirmăm abonamentul și pregătim accesul către Telegram.
              </p>

              <p className="text-sm text-slate-500">
                Încercarea {attempt} din {MAX_RETRIES}
              </p>
            </>
          )}

          {!loading && errorMessage && (
            <>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-rose-50 flex items-center justify-center border border-rose-200">
                <span className="text-3xl">!</span>
              </div>

              <h1 className="text-4xl font-bold mb-4 tracking-tight">
                Activare incompletă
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

          {!loading && activationToken && (
            <>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-200">
                <span className="text-3xl">✓</span>
              </div>

              <h1 className="text-4xl font-bold mb-4 tracking-tight">
                Trial activat
              </h1>

              <p className="text-slate-600 text-lg mb-4">
                Plata a fost procesată cu succes și trialul tău gratuit a început.
              </p>

              {subscriber?.email && (
                <p className="text-indigo-700 font-semibold mb-6">
                  {subscriber.email}
                </p>
              )}

              <p className="text-slate-600 mb-8">
                Următorul pas este conectarea contului Telegram pentru accesul la canalul privat.
              </p>

              <Link
                to={`/activate?token=${activationToken}`}
                className="inline-block bg-indigo-600 hover:bg-indigo-700 transition-colors px-6 py-3 rounded-xl font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                Continuă activarea
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SuccessPage
