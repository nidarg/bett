function TermsPage() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-7">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Termeni și condiții</h1>

      <p>
        Prin utilizarea serviciului BetSmartBetLive, ești de acord cu următorii termeni:
      </p>

      <h2 className="text-xl font-semibold text-slate-900">1. Serviciul oferit</h2>
      <p>
        Oferim analize sportive și ponturi live prin intermediul unui canal privat de Telegram.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">2. Acces</h2>
      <p>
        Accesul este oferit după activarea trialului sau a abonamentului.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">3. Responsabilitate</h2>
      <p>
        Serviciul are caracter informativ. Nu garantăm câștiguri.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">4. Abonamente</h2>
      <p>
        Abonamentele sunt gestionate prin Stripe și pot fi anulate conform politicilor platformei.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">5. Utilizare interzisă</h2>
      <p>
        Este interzisă redistribuirea conținutului sau utilizarea în scopuri comerciale fără acord.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">6. Modificări</h2>
      <p>
        Ne rezervăm dreptul de a modifica acești termeni în orice moment.
      </p>
    </div>
  )
}

export default TermsPage
