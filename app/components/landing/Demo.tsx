import { Play, CheckCircle } from 'lucide-react';

export default function Demo() {
  const highlights = [
    "Questionnaires COSO structurés par principes (P10, P11, P12) Une approche méthodique basée sur les exigences du référentiel.",
    "Évaluation guidée et intuitive: Réponses simples (Oui / Partiellement / Non) pour une analyse claire et accessible.",
    "Calcul automatique des scores et indicateurs clés (KPIs): Mesure instantanée du niveau de maturité du contrôle interne.",
    "Recommandations ciblées & résultats exploitables: Des actions concrètes adaptées à votre organisation, basées sur vos réponses, avec une synthèse facilement imprimable"
  ];

  return (
    <section id="demo" className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            Démonstration
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-4 mb-6">
            COSO Assess, étape par étape
          </h2>
          <p className="text-lg text-slate-600">
            Découvrez comment COSO Assess transforme l’évaluation du contrôle interne en 
            un processus structuré, fluide et orienté performance, depuis la réponse aux 
            questionnaires jusqu’à l’analyse des résultats et aux recommandations stratégiques.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Video Player */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <video
                className="w-full"
                controls
                src="\coso_video.mp4"
              />
            </div>
          </div>

          {/* Highlights List */}
          <div className="order-1 lg:order-2 space-y-6">
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Ce que montre la démonstration
            </h3>
            
            <ul className="space-y-4">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-lg text-slate-700">{highlight}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}
