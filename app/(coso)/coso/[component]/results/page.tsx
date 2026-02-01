"use client";

import { useCOSOStore } from "@/app/store/cosoStore";
import { C3_DATA } from "@/app/data/c3";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ResultsPage() {
  const { component } = useParams(); // e.g. "3"

  const {
    getPercentageByPrinciple,
    getGlobalScore,
    getKPIs,
  } = useCOSOStore();

  const kpi = getKPIs();
  const globalScore = getGlobalScore();

  function interpret(score: number) {
    if (score > 80) return "🟢 Bon niveau de contrôle interne";
    if (score >= 50)
      return "🟠 Niveau intermédiaire – des améliorations sont nécessaires";
    return "🔴 Système faible – actions urgentes recommandées";
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
      <h1 className="text-3xl font-bold text-slate-900">
        Résultats de l’évaluation COSO — Composante C{component}
      </h1>

      {/* Scores per principle */}
      <div className="bg-white rounded-xl border shadow-sm p-6 space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">
          Scores par principe
        </h2>

        {C3_DATA.principles.map((p) => (
          <div
            key={p.id}
            className="flex justify-between items-center text-slate-700"
          >
            <span>{p.title}</span>
            <span className="font-semibold">
              {getPercentageByPrinciple(p.questions.map((q) => q.id))} %
            </span>
          </div>
        ))}
      </div>

      {/* KPIs */}
      <div className="bg-white rounded-xl border p-6 space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">KPIs</h2>

        <KpiRow
          label="Taux de couverture des activités de contrôle"
          value={kpi.coverage}
        />
        <KpiRow
          label="% de procédures écrites disponibles et diffusées"
          value={kpi.procedures}
        />
        <KpiRow
          label="% de contrôles exécutés conformément aux procédures"
          value={kpi.execution}
        />
        <KpiRow
          label="% de séparation des tâches respectée"
          value={kpi.segregation}
        />
        <KpiRow
          label="% de contrôles IT appliqués"
          value={kpi.itControls}
        />
        <KpiRow
          label="% de sauvegardes réussies et testées"
          value={kpi.backups}
        />
        <KpiRow
          label="% d’actions correctives mises en œuvre"
          value={kpi.correctiveActions}
        />
      </div>

      {/* Global score + interpretation */}
      <div className="bg-slate-50 rounded-xl border p-6 space-y-3">
        <div className="flex justify-between text-lg font-bold">
          <span>Score global C{component}</span>
          <span>{globalScore} %</span>
        </div>
        <p className="text-slate-600">{interpret(globalScore)}</p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Link href={`/coso/${component}`}>
          <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
            Retour
          </button>
        </Link>

        <Link href={`/coso/${component}/recommendations`}>
          <button className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition">
            Voir les recommandations
          </button>
        </Link>
      </div>
    </div>
  );
}

/* ---------- Small reusable KPI row ---------- */
function KpiRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-slate-700">
      <span>{label}</span>
      <span className="font-semibold">{value} %</span>
    </div>
  );
}
