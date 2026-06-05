import { useForm } from "react-hook-form"
import { useState } from "react"

function StatsAside() {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
          <p className="text-xl font-bold text-slate-900">1200+</p>
          <p className="text-slate-500 text-xs">Ponturi analizate</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
          <p className="text-xl font-bold text-slate-900">300+</p>
          <p className="text-slate-500 text-xs">Membri activi</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
          <p className="text-xl font-bold text-slate-900">Live</p>
          <p className="text-slate-500 text-xs">
            Analize în timpul meciurilor
          </p>
        </div>
      </div>
    </aside>
  )
}

function HomePage() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const API_URL = import.meta.env.VITE_API_URL

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      setErrorMessage("")

      const response = await fetch(`${API_URL}/api/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      })

      const result = await response.json()

      if (!response.ok || !result.url) {
        setErrorMessage(result.message || "A apărut o eroare. Încearcă din nou.")
        setLoading(false)
        return
      }

      window.location.assign(result.url)
    } catch {
      setErrorMessage("Nu s-a putut conecta la server.")
      setLoading(false)
    }
  }

  return (
    <div className="text-slate-900">
      {/* HERO */}
      <section className="text-center mb-14 md:mb-18">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
          BetSmartBetLive
        </h1>

        <p className="text-lg md:text-xl mb-4 max-w-3xl mx-auto text-slate-600">
          Analize sportive și ponturi live direct pe Telegram!
        </p>

        <p className="mb-3 max-w-4xl mx-auto text-lg text-slate-600">
          Citeste Opinia noastra despre pariurile sportive, Strategia(Viziunea) si verifica Istoricul!
        </p>

        <p className="mb-8 max-w-4xl mx-auto text-lg text-slate-600">
          Vezi în timp real pariurile pe care le plasăm si decide dacă vrei să le urmezi!
        </p>

        <p className="font-semibold text-lg text-slate-900">
          Succes!!!
        </p>
      </section>

      {/* MAIN LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT */}
        <div className="flex-1 w-full">
          {/* Cum functioneaza */}
          <div className="bg-white rounded-2xl p-8 mb-12 md:mb-14 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Cum funcționează
            </h2>

            <p className="mb-2 text-slate-700">
              1. Introdu adresa ta de email.
            </p>

            <p className="mb-2 text-slate-700">
              2. Activează trialul gratuit de 7 zile.
            </p>

            <p className="mb-2 text-slate-700">
              3. Primești acces la canalul privat de Telegram.
            </p>

            <p className="text-slate-700">
              4. În timpul meciurilor vei vedea ponturile și analizele live.
            </p>
          </div>

          {/* FAQ */}
          <div className="bg-white rounded-2xl p-8 mb-12 md:mb-14 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6 tracking-tight">
              Întrebări frecvente
            </h2>

            <div className="mb-4">
              <p className="font-semibold text-slate-900">Cum primesc ponturile?</p>
              <p className="text-sm text-slate-600">
                După activarea trialului vei primi acces la canalul privat de Telegram.
              </p>
            </div>

            <div className="mb-4">
              <p className="font-semibold text-slate-900">Trebuie să pariez?</p>
              <p className="text-sm text-slate-600">
                Nu. Serviciul oferă doar analiză și informații. Decizia de a paria îți aparține.
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-900">Pot anula abonamentul?</p>
              <p className="text-sm text-slate-600">
                Da, abonamentul poate fi anulat oricând din platforma de plată.
              </p>
            </div>
          </div>

          {/* Responsible */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-12 md:mb-14">
            <h3 className="font-semibold mb-2 text-amber-800">
              Responsible Gambling
            </h3>

            <p className="text-sm text-amber-900/80">
              Pariurile sportive implică risc financiar și pot crea dependență.
              Acest serviciu oferă doar analiză și informații sportive.
              Nu garantăm profituri. Serviciul este destinat persoanelor peste 18 ani.
              Pariază responsabil.
            </p>
          </div>

          {/* FORM */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 tracking-tight">
              Începe trialul gratuit
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="w-full bg-white border border-slate-300 rounded-xl p-3 mb-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/20"
                {...register("email", {
                  required: "Emailul este obligatoriu",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email invalid"
                  }
                })}
              />

              {errors.email && (
                <p className="text-rose-600 text-sm mb-2">
                  {errors.email.message}
                </p>
              )}

              {errorMessage && (
                <p className="text-rose-600 text-sm mb-3">
                  {errorMessage}
                </p>
              )}

              <label className="flex items-start gap-3 mb-4 text-sm text-slate-600">
    <input
      type="checkbox"
      className="mt-1 h-4 w-4 rounded border-slate-300 bg-white text-indigo-600 focus:ring-2 focus:ring-indigo-500/20"
      {...register("gdprConsent", {
        required: "Trebuie să accepți Termenii și Politica de confidențialitate."
      })}
    />

    <span>
      Am citit și sunt de acord cu{" "}
      <a
        href="/terms-and-conditions"
        className="underline underline-offset-2 decoration-slate-300 hover:text-indigo-700"
        target="_blank"
        rel="noreferrer"
      >
        Termenii și condițiile
      </a>{" "}
      și cu{" "}
      <a
        href="/privacy-policy"
        className="underline underline-offset-2 decoration-slate-300 hover:text-indigo-700"
        target="_blank"
        rel="noreferrer"
      >
        Politica de confidențialitate
      </a>.
    </span>
  </label>

  {errors.gdprConsent && (
    <p className="text-rose-600 text-sm mb-3">
      {errors.gdprConsent.message}
    </p>
  )}


              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 transition-colors p-3 rounded-xl font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Se încarcă..." : "Start Free Trial"}
              </button>
   
            </form>
          </div>

          {/* MOBILE STATS */}
          <div className="mt-8 block lg:hidden">
            <StatsAside />
          </div>
        </div>

        {/* DESKTOP STATS */}
        <div className="hidden lg:block">
          <StatsAside />
        </div>
      </div>
    </div>
  )
}

export default HomePage
