function PrivacyPolicyPage() {
  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6 text-slate-700 leading-7">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Politica de confidențialitate</h1>

      <p>
        Această politică explică modul în care colectăm, folosim și protejăm datele tale personale
        atunci când utilizezi serviciul BetSmartBetLive.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">1. Date colectate</h2>
      <p>
        Colectăm următoarele date:
        <br />- Adresa de email
        <br />- Date legate de abonament (procesate prin Stripe)
        <br />- Date tehnice minime (loguri, securitate)
      </p>

      <h2 className="text-xl font-semibold text-slate-900">2. Scopul colectării</h2>
      <p>
        Datele sunt colectate pentru:
        <br />- activarea trialului gratuit
        <br />- gestionarea abonamentului
        <br />- oferirea accesului la canalul privat Telegram
        <br />- suport și securitate
      </p>

      <h2 className="text-xl font-semibold text-slate-900">3. Baza legală</h2>
      <p>
        Prelucrarea datelor se face în baza consimțământului tău și pentru executarea serviciului oferit.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">4. Partajarea datelor</h2>
      <p>
        Datele pot fi partajate cu:
        <br />- Stripe (procesare plăți)
        <br />- Supabase (bază de date)
        <br />- furnizorul de hosting
      </p>

      <h2 className="text-xl font-semibold text-slate-900">5. Perioada de stocare</h2>
      <p>
        Datele sunt păstrate atât timp cât este necesar pentru furnizarea serviciului sau conform obligațiilor legale.
      </p>

      <h2 className="text-xl font-semibold text-slate-900">6. Drepturile tale</h2>
      <p>
        Ai dreptul la:
        <br />- acces la date
        <br />- rectificare
        <br />- ștergere
        <br />- restricționare
        <br />- portabilitate
      </p>

      <h2 className="text-xl font-semibold text-slate-900">7. Contact</h2>
      <p>
        Pentru orice solicitare legată de date:
        <br />
        <strong className="text-slate-900">bet_smart_bet_live@gmail.com</strong>
      </p>
    </div>
  )
}

export default PrivacyPolicyPage
