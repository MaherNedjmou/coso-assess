"use client";

import { useCOSOStore } from "@/app/store/cosoStore";
import { C3_DATA } from "@/app/data/c3";
import { C3_RECOMMENDATIONS } from "@/app/data/c3-recommendations";
import { useParams } from "next/navigation";
import Link from "next/link";
import {  Download, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export default function RecommendationsPage() {
  const { component } = useParams();
  const { getAnswerByQuestionId, getGlobalScore } = useCOSOStore();

  const globalScore = getGlobalScore();

  const finalRecommendation = () => {
    if (globalScore < 50) {
      return {
        icon: <XCircle className="w-6 h-6" />,
        color: "#dc2626",
        bgColor: "#fee2e2",
        text: "Système faible: Le dispositif de contrôle interne présente des lacunes majeures et expose l’organisation à des risques élevés. Une révision prioritaire est nécessaire.",
        priority: "HAUTE PRIORITÉ"
      };
    }
    if (globalScore <= 80) {
      return {
        icon: <AlertTriangle className="w-6 h-6" />,
        color: "#f59e0b",
        bgColor: "#fef3c7",
        text: "Système intermédiaire: Le contrôle interne est partiellement maîtrisé mais reste perfectible. Des actions de renforcement sont recommandées.",
        priority: "PRIORITÉ MOYENNE"
      };
    }
    return {
      icon: <CheckCircle className="w-6 h-6" />,
      color: "#16a34a",
      bgColor: "#dcfce7",
      text: "Système performant: Le dispositif est globalement efficace et bien structuré. L’objectif est de maintenir ce niveau et progresser continuellement.",
      priority: "MAINTENANCE"
    };
  };

  const recommendation = finalRecommendation();

  // Count recommendations by status
  const stats = {
    oui: 0,
    partiel: 0,
    non: 0
  };

  C3_DATA.principles.forEach((principle) => {
    principle.questions.forEach((q) => {
      const answer = getAnswerByQuestionId(q.id);
      if (answer === "oui") stats.oui++;
      else if (answer === "partiel") stats.partiel++;
      else if (answer === "non") stats.non++;
    });
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-9 pb-16">
        
        {/* Page title block */}
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-2.5">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tighter">
                Recommandations COSO — C{component}
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Analyse détaillée et plan d'action basé sur vos réponses
              </p>
            </div>
          </div>
        </div>

        {/* Global Score Card */}
        <div className="bg-white rounded-2xl border border-slate-300 p-6 shadow-sm mb-9">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-4">
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: recommendation.bgColor, color: recommendation.color }}
              >
                {recommendation.icon}
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-0.5">Score global</div>
                <div className="text-3xl font-bold text-slate-900">{globalScore}%</div>
              </div>
            </div>
            <div 
              className="px-3 py-1.5 rounded-lg font-semibold text-xs"
              style={{ backgroundColor: recommendation.bgColor, color: recommendation.color }}
            >
              {recommendation.priority}
            </div>
          </div>
          
          <div 
            className="p-3.5 rounded-xl border-l-4 flex items-start gap-2.5"
            style={{ 
              backgroundColor: recommendation.bgColor, 
              borderColor: recommendation.color 
            }}
          >
            <p className="text-sm font-medium leading-relaxed" style={{ color: recommendation.color }}>
              {recommendation.text}
            </p>
          </div>
        </div>

        {/* Statistics Overview */}
        <div className="grid grid-cols-3 gap-3 mb-9">
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <CheckCircle className="w-7 h-7 text-green-600 mb-2" />
            <div className="text-xs text-green-700 font-medium mb-0.5">Conformes</div>
            <div className="text-2xl font-bold text-green-800">{stats.oui}</div>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <AlertTriangle className="w-7 h-7 text-amber-600 mb-2" />
            <div className="text-xs text-amber-700 font-medium mb-0.5">Partiels</div>
            <div className="text-2xl font-bold text-amber-800">{stats.partiel}</div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <XCircle className="w-7 h-7 text-red-600 mb-2" />
            <div className="text-xs text-red-700 font-medium mb-0.5">Non conformes</div>
            <div className="text-2xl font-bold text-red-800">{stats.non}</div>
          </div>
        </div>

        {/* Recommendations by Principle */}
        {C3_DATA.principles.map((principle, index) => (
          <div key={principle.id} className="mb-9">
            {/* Section header */}
            <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-800 tracking-tight">
                {principle.title}
              </h2>
            </div>

            {/* Questions */}
            <div className="flex flex-col gap-3">
              {principle.questions.map((q) => {
                const answer = getAnswerByQuestionId(q.id);
                if (!answer) return null;

                const recommendationText =
                  C3_RECOMMENDATIONS[q.id as keyof typeof C3_RECOMMENDATIONS]?.[answer as keyof typeof C3_RECOMMENDATIONS[keyof typeof C3_RECOMMENDATIONS]];

                const statusConfig = {
                  oui: { 
                    color: "#16a34a", 
                    bgColor: "#dcfce7", 
                    icon: <CheckCircle className="w-5 h-5" />,
                    label: "Conforme"
                  },
                  partiel: { 
                    color: "#f59e0b", 
                    bgColor: "#fef3c7", 
                    icon: <AlertTriangle className="w-5 h-5" />,
                    label: "Partiellement conforme"
                  },
                  non: { 
                    color: "#dc2626", 
                    bgColor: "#fee2e2", 
                    icon: <XCircle className="w-5 h-5" />,
                    label: "Non conforme"
                  }
                };

                const status = statusConfig[answer as keyof typeof statusConfig];

                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Question header */}
                    <div className="flex items-start gap-3 mb-3">
                      <div style={{ color: status.color }}>
                        {status.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800 mb-2 leading-[1.65]">
                          {q.text}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      💡 {recommendationText}
                    </p>

                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Bottom action bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
          <Link
            href={`/coso/${component}/results`}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150"
          >
            ← Retour
          </Link>
          <button 
            onClick={() =>
              window.open(`/coso/${component}/pdf`, "_blank")
            }
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-green-600 to-emerald-600 text-white text-sm font-bold shadow-md shadow-green-500/30 hover:shadow-lg hover:shadow-green-500/40 active:scale-95 transition-all duration-150">
              <Download className="w-4 h-4" />
              Télécharger PDF
          </button>
        </div>
      </div>
    </div>
  );
}