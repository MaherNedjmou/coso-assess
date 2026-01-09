export default function Hero() {
  return (
    <section className="w-full bg-linear-to-b from-slate-50 to-blue-50 py-20 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-14">

        {/* LEFT — TEXT */}
        <div className="flex-1 space-y-6">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            Plateforme d’évaluation COSO
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-slate-900">
            Optimisez la performance<br />
            de votre organisation grâce<br />
            au <span className="text-blue-600">contrôle interne</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl">
            <span className="font-semibold text-blue-600">COSO Assess</span> est une
            plateforme conçue pour évaluer, analyser et améliorer votre dispositif
            de contrôle interne selon le référentiel COSO.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition">
              Commencer l’évaluation
            </button>

            <button className="px-8 py-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 transition">
              Voir la démonstration
            </button>
          </div>
        </div>

        {/* RIGHT — VISUAL */}
        <div className="flex-1 relative">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="aspect-video rounded-xl bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <span className="text-slate-400 text-sm">
                Tableau de bord
              </span>
            </div>
          </div>

          {/* Soft background accents */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-100 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-green-100 rounded-full blur-3xl"></div>
        </div>

      </div>
    </section>
  );
}
