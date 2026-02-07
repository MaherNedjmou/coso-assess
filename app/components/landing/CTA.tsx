import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="w-full bg-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-5">
            Passez de l’évaluation à l’amélioration
          </h2>

          <p className="text-lg text-slate-600 mb-10">
            Lancez votre première évaluation du contrôle interne selon le référentiel
            COSO et identifiez clairement vos axes d’amélioration.
          </p>

          {/* Benefits (calmer, more institutional) */}
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10 text-slate-600 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Démarrage rapide</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Aucune configuration complexe</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Approche alignée sur le cadre COSO</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition flex items-center gap-2 group">
              Commencer l’évaluation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
