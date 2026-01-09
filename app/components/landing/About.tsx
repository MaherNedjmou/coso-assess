import { CheckCircle, Layers, Building2 } from "lucide-react";

export default function About() {
  return (
    <section className="w-full bg-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* Header */}
        <div className="max-w-2xl text-center mb-14">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            À propos du référentiel COSO
          </span>

          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-4 mb-5">
            Le cadre de référence du contrôle interne
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed">
            <span className="font-semibold">COSO</span> est le cadre international de référence
            en matière de contrôle interne. Il est représenté sous forme de
            <span className="font-semibold"> cube</span>, mettant en évidence
            l’interdépendance entre les <span className="font-semibold">objectifs</span>,
            les <span className="font-semibold">composantes</span> et les
            <span className="font-semibold"> niveaux organisationnels</span>.
          </p>
        </div>

        {/* COSO Cube */}
        <div className="relative mb-16">
          <div className="bg-white rounded-2xl shadow-md p-6 max-w-md mx-auto">
            <div className="aspect-video rounded-xl bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <span className="text-slate-400 text-sm">
                Cube COSO
              </span>
            </div>
          </div>

          {/* Soft accent */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-100 rounded-full blur-3xl" />
        </div>

        {/* Dimensions */}
        <div className="w-full flex justify-center gap-8 flex-col lg:flex-row">

          {/* Objectifs */}
          <div className="w-full max-w-xl bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Les 3 objectifs
                </h3>
                <ul className="space-y-1 text-slate-600 text-sm">
                  <li>Opérations</li>
                  <li>Reporting</li>
                  <li>Conformité</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Composantes */}
          <div className="w-full max-w-xl bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Les 5 composantes
                </h3>
                <ul className="space-y-1 text-slate-600 text-sm">
                  <li>Environnement de contrôle</li>
                  <li>Évaluation des risques</li>
                  <li>Activités de contrôle</li>
                  <li>Information et communication</li>
                  <li>Pilotage</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Niveaux organisationnels */}
          <div className="w-full max-w-xl bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Niveaux organisationnels
                </h3>
                <ul className="space-y-1 text-slate-600 text-sm">
                  <li>Entité</li>
                  <li>Division</li>
                  <li>Unité opérationnelle</li>
                  <li>Fonction</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom note */}
        <div className="mt-14 max-w-xl text-center">
          <p className="text-slate-600 text-sm italic">
            La plateforme <span className="font-semibold text-blue-600">COSO Assess</span> couvre
            actuellement la <span className="font-semibold">3<sup>e</sup> composante du COSO</span> :
            les <span className="font-semibold">activités de contrôle</span>.
          </p>
        </div>

      </div>
    </section>
  );
}
