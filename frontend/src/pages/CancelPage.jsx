function CancelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-center">
          <div className="mb-6">
            <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mx-auto border border-amber-200">
              <span className="text-3xl">!</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold mb-4 tracking-tight">
            Plata a fost anulată
          </h1>

          <p className="text-slate-600 text-lg mb-6">
            Nu s-a finalizat nicio activare a trialului.
          </p>

          <p className="text-slate-600 mb-8">
            Poți reveni oricând pentru a începe trialul gratuit și a primi acces
            la ponturile live de pe Telegram.
          </p>

          <a
            href="/"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 transition-colors px-6 py-3 rounded-xl font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            Înapoi la pagina principală
          </a>
        </div>
      </div>
    </div>
  )
}

export default CancelPage
