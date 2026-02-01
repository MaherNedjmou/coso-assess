"use client";

import { useCOSOStore } from "@/app/store/cosoStore";
import { C3_DATA } from "@/app/data/c3";
import { C3_RECOMMENDATIONS } from "@/app/data/c3-recommendations";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function RecommendationsPage() {
  const { component } = useParams();
  const { getAnswerByQuestionId, getGlobalScore } = useCOSOStore();

  const globalScore = getGlobalScore();

  const finalRecommendation = () => {
    if (globalScore < 50)
      return "🔴 Système faible — Révision complète du contrôle interne.";
    if (globalScore <= 80)
      return "🟠 Système intermédiaire — Renforcer les procédures et la sécurité.";
    return "🟢 Bon système — Maintenir et améliorer continuellement.";
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
      <h1 className="text-3xl font-bold text-slate-900">
        Recommandations COSO — Composante C{component}
      </h1>

      {C3_DATA.principles.map((principle) => (
        <div key={principle.id} className="bg-white rounded-xl border p-6 space-y-4">
          <h2 className="text-xl font-semibold text-slate-800">
            {principle.title}
          </h2>

          {principle.questions.map((q) => {
            const answer = getAnswerByQuestionId(q.id);
            if (!answer) return null;

            const recommendation =
              C3_RECOMMENDATIONS[q.id as keyof typeof C3_RECOMMENDATIONS]?.[answer as keyof typeof C3_RECOMMENDATIONS[keyof typeof C3_RECOMMENDATIONS]];

            return (
              <div
                key={q.id}
                className="border-l-4 pl-4 py-2"
                style={{
                  borderColor:
                    answer === "oui"
                      ? "#16a34a"
                      : answer === "partiel"
                      ? "#f59e0b"
                      : "#dc2626",
                }}
              >
                <p className="font-medium text-slate-700">{q.text}</p>
                <p className="text-sm text-slate-600 mt-1">
                  {recommendation}
                </p>
              </div>
            );
          })}
        </div>
      ))}

      {/* Final recommendation */}
      <div className="bg-slate-50 border rounded-xl p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Recommandation finale
        </h2>
        <p className="text-slate-700">{finalRecommendation()}</p>
      </div>

      {/* back & next */}
      <div className="flex justify-between">
        <Link href={`/coso/${component}/results`}>
          <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition hover:cursor-pointer">
            Retour
          </button>
        </Link>
        <button className="px-6 py-3 rounded-xl bg-gray-300 text-gray-700 font-semibold cursor-not-allowed">
          Télécharger le rapport
        </button>
      </div>
    </div>
  );
}
