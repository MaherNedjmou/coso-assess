import { ShieldCheck, BarChart3, BookOpen, Users, Zap, Lock } from 'lucide-react';

export default function ValueSection() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Évaluation COSO guidée",
      description: "Évaluez votre dispositif de contrôle interne à travers des questionnaires structurés basés sur les principes COSO (P10, P11, P12).",
      color: "blue"
    },
    {
      icon: BarChart3,
      title: "Scoring & KPIs automatiques",
      description: "Obtenez un score global, des indicateurs clés (KPIs) et une interprétation claire du niveau de maturité de votre contrôle interne.",
      color: "green"
    },
    {
      icon: BookOpen,
      title: "Rapports & traçabilité",
      description: "Générez automatiquement des rapports détaillés incluant résultats, scores, KPIs et recommandations conformes au référentiel COSO.",
      color: "purple"
    },
    {
      icon: Users,
      title: "Gestion des évaluateurs",
      description: "Impliquez plusieurs utilisateurs dans l’évaluation avec un suivi clair des réponses et des responsabilités par principe.",
      color: "orange"
    },
    {
      icon: Zap,
      title: "Recommandations ciblées",
      description: "Identifiez les faiblesses du contrôle interne et obtenez des recommandations concrètes selon les réponses et le score obtenu.",
      color: "red"
    },
    {
      icon: Lock,
      title: "Fiabilité & intégrité des données",
      description: "Les réponses, scores et documents d’évaluation sont stockés de manière sécurisée pour garantir la fiabilité des analyses.",
      color: "indigo"
    }
  ];


  const getColorClasses = (color : string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
      red: "bg-red-100 text-red-600",
      indigo: "bg-indigo-100 text-indigo-600"
    };
    return colors[color] || colors.blue ;
  };

  return (
    <section id="value" className="w-full bg-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            Fonctionnalités
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-4 mb-6">
            Une plateforme complète pour votre contrôle interne
          </h2>
          <p className="text-lg text-slate-600">
            COSO Assess vous accompagne dans l'évaluation, le suivi et l'amélioration continue 
            de votre dispositif de contrôle interne.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-xl p-8 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-lg ${getColorClasses(feature.color)} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}