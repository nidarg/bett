import { useEffect, useState } from "react"
import ProfitChart from "../components/ProfitChart"

function HistoryPage() {
  const [period, setPeriod] = useState("daily")
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState(null)
  const [error, setError] = useState("")

  const API_URL = import.meta.env.VITE_API_URL

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true)
        setError("")

        const response = await fetch(`${API_URL}/api/history?period=${period}`)
        const rawText = await response.text()

        let result

        try {
          result = JSON.parse(rawText)
        } catch {
          throw new Error("Backend-ul nu a returnat JSON valid.")
        }

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Eroare la încărcarea istoricului.")
        }

        setData(result.data)
      } catch (err) {
        console.error("History fetch error:", err)
        setError(err.message || "Nu s-a putut încărca istoricul.")
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [period, API_URL])

  const getProfitColor = (value) => {
    if (value > 0) return "text-emerald-700"
    if (value < 0) return "text-rose-700"
    return "text-slate-600"
  }

  const getResultBadgeClasses = (result) => {
    if (result === "castigat") {
      return "bg-emerald-50 text-emerald-700 border border-emerald-200"
    }

    if (result === "pierdut") {
      return "bg-rose-50 text-rose-700 border border-rose-200"
    }

    if (result === "in_asteptare") {
      return "bg-amber-50 text-amber-800 border border-amber-200"
    }

    return "bg-slate-100 text-slate-700 border border-slate-200"
  }

  const formatCurrency = (value) => {
    const number = Number(value || 0)
    const sign = number > 0 ? "+" : ""
    return `${sign}${number.toFixed(0)} RON`
  }

  const formatPercentage = (value) => {
    const number = Number(value || 0)
    const sign = number > 0 ? "+" : ""
    return `${sign}${number.toFixed(2)}%`
  }

  const formatOdds = (value) => {
    return Number(value || 0).toFixed(2)
  }

  const formatDateLabel = (isoDate) => {
    if (!isoDate) return "-"

    return new Date(isoDate).toLocaleDateString("ro-RO", {
      timeZone: "Europe/Bucharest",
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    })
  }

  const periodLabels = {
    daily: "Zilnic",
    weekly: "Săptămânal",
    monthly: "Lunar"
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          Istoric Pariuri
        </h1>

        <p className="text-slate-600 max-w-2xl mx-auto">
          Vezi performanța pariurilor pe intervale zilnice, săptămânale și lunare,
          împreună cu profitul și randamentul calculat automat.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {["daily", "weekly", "monthly"].map((tab) => (
          <button
            key={tab}
            onClick={() => setPeriod(tab)}
            className={`px-5 py-2.5 rounded-xl font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
              period === tab
                ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
                : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 shadow-sm"
            }`}
          >
            {periodLabels[tab]}
          </button>
        ))}
      </div>

      {loading && (
        <div className="bg-white rounded-2xl p-10 border border-slate-200 shadow-sm text-center">
          <p className="text-slate-600 text-lg">Se încarcă istoricul...</p>
        </div>
      )}

      {!loading && error && (
        <div className="bg-rose-50 rounded-2xl p-10 border border-rose-200 shadow-sm text-center">
          <p className="text-rose-700 text-lg">{error}</p>
        </div>
      )}

      {!loading && data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
              <p className="text-slate-500 text-sm mb-2">Profit / Pierdere</p>
              <p className={`text-3xl font-bold ${getProfitColor(data.summary.totalProfitLoss)}`}>
                {formatCurrency(data.summary.totalProfitLoss)}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
              <p className="text-slate-500 text-sm mb-2">ROI</p>
              <p className={`text-3xl font-bold ${getProfitColor(data.summary.roiPercentage)}`}>
                {formatPercentage(data.summary.roiPercentage)}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
              <p className="text-slate-500 text-sm mb-2">Număr pariuri</p>
              <p className="text-3xl font-bold text-slate-900">
                {data.summary.totalBets}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Istoric {periodLabels[period].toLowerCase()}
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Interval: {formatDateLabel(data.dateRange?.start)} - {formatDateLabel(data.dateRange?.end)}
                </p>
              </div>

              <div className="text-sm text-slate-600">
                Miză totală:{" "}
                <span className="font-semibold text-slate-900">
                  {formatCurrency(data.summary.totalStake).replace("+", "")}
                </span>
              </div>
            </div>
          </div>

          {period === "monthly" ? (
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
              <h3 className="text-2xl font-semibold mb-4 tracking-tight text-slate-900">
                Rezumat lunar
              </h3>

              <p className="text-slate-600 max-w-2xl mx-auto">
                Pentru istoricul lunar afișăm doar profitul sau pierderea totală,
                împreună cu randamentul procentual calculat automat pentru luna în curs.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-slate-50 text-left text-sm text-slate-600">
                    <th className="p-4 font-semibold">Meci</th>
                    <th className="p-4 font-semibold">Pariu</th>
                    <th className="p-4 font-semibold">Cotă</th>
                    <th className="p-4 font-semibold">Miză</th>
                    <th className="p-4 font-semibold">Data închiderii</th>
                    <th className="p-4 font-semibold">Rezultat</th>
                    <th className="p-4 font-semibold">Profit / Pierdere</th>
                  </tr>
                </thead>

                <tbody>
                  {data.bets?.length ? (
                    data.bets.map((bet) => (
                      <tr
                        key={bet.id}
                        className="border-t border-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        <td className="p-4 align-top">
                          <p className="font-medium text-slate-900">{bet.match}</p>
                        </td>

                        <td className="p-4 align-top">
                          <p className="text-slate-700">{bet.betType}</p>
                          {bet.betDetails && (
                            <p className="text-xs text-slate-500 mt-1">
                              {bet.betDetails}
                            </p>
                          )}
                        </td>

                        <td className="p-4 align-top text-slate-700">
                          {formatOdds(bet.odds)}
                        </td>

                        <td className="p-4 align-top text-slate-700">
                          {formatCurrency(bet.stake).replace("+", "")}
                        </td>

                        <td className="p-4 align-top text-slate-700">
                          {formatDateLabel(bet.settledAt)}
                        </td>

                        <td className="p-4 align-top">
                          <span
                            className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${getResultBadgeClasses(
                              bet.result
                            )}`}
                          >
                            {bet.result.replace("_", " ")}
                          </span>
                        </td>

                        <td className={`p-4 align-top font-semibold ${getProfitColor(bet.profitLoss)}`}>
                          {formatCurrency(bet.profitLoss)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="p-8 text-center text-slate-500">
                        Nu există pariuri în această perioadă.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          {period !== "monthly" && data.bets?.length > 0 && (
            <div className="mt-8">
              <ProfitChart bets={data.bets} />
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default HistoryPage
