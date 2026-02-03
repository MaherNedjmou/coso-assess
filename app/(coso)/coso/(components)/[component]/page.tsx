"use client";

import { useParams, notFound } from "next/navigation";
import { C3_DATA } from "@/app/data/c3";
import { useCOSOStore } from "@/app/store/cosoStore";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type AnswerValue = "oui" | "partiel" | "non";

interface Question {
  id: string;
  text: string;
}

interface Principle {
  id: number;
  title: string;
  questions: Question[];
}

const ANSWER_CLASSES: Record<AnswerValue, {
  bg: string;
  text: string;
  border: string;
  shadow: string;
}> = {
  oui: {
    bg: "bg-green-600",
    text: "text-white",
    border: "border-green-600",
    shadow: "shadow-green-500/30",
  },
  partiel: {
    bg: "bg-amber-600",
    text: "text-white",
    border: "border-amber-600",
    shadow: "shadow-amber-500/30",
  },
  non: {
    bg: "bg-red-600",
    text: "text-white",
    border: "border-red-600",
    shadow: "shadow-red-500/30",
  },
};

const ANSWER_OPTIONS: { value: AnswerValue; label: string; icon: string }[] = [
  { value: "oui", label: "Oui", icon: "✓" },
  { value: "partiel", label: "Partiellement", icon: "◐" },
  { value: "non", label: "Non", icon: "✕" },
];

/* ─────────────────── QUESTION CARD ─────────────────── */
function QuestionBlock({
  question,
  index,
}: {
  question: Question;
  index: number;
}) {
  const { answers, setAnswer } = useCOSOStore();
  const selected = answers[question.id] as AnswerValue | undefined;
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl p-5 transition-all duration-300 ease-out
        ${selected
          ? "border border-slate-300 shadow-sm"
          : "border border-slate-200 hover:shadow-md"
        }`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transitionDelay: `${index * 60}ms`,
      }}
    >
      {/* Question header row */}
      <div className="flex items-start gap-3 mb-3.5">
        {/* Number badge */}
        <span
          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 transition-colors duration-200
            ${selected ? "bg-sky-100 text-sky-600" : "bg-slate-100 text-slate-500"}`}
        >
          {index + 1}
        </span>

        <p className="text-sm leading-[1.65] text-slate-700 m-0 flex-1">
          {question.text}
        </p>

        {/* Checkmark when answered */}
        {selected && (
          <span
            className="rounded-full bg-green-600 text-white text-xs flex items-center justify-center shrink-0"
            style={{ width: 22, height: 22 }}
          >
            ✓
          </span>
        )}
      </div>

      {/* Answer buttons */}
      <div className="flex gap-2 flex-wrap">
        {ANSWER_OPTIONS.map(({ value, label, icon }) => {
          const isSel = selected === value;
          const sel = ANSWER_CLASSES[value];

          return (
            <button
              key={value}
              onClick={() => setAnswer(question.id, value)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 active:scale-95
                ${isSel
                  ? `${sel.bg} ${sel.text} ${sel.border} shadow-md ${sel.shadow}`
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
            >
              <span className={`text-xs ${isSel ? "opacity-100" : "opacity-40"}`}>
                {icon}
              </span>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────── KPIs SECTION ─────────────────── */
function KPIInput({
  title,
  formula,
  numeratorLabel,
  denominatorLabel,
  kpiKey,
}: {
  title: string;
  formula: string;
  numeratorLabel: string;
  denominatorLabel: string;
  kpiKey: "coverage" | "procedures" | "execution" | "segregation" | "itControls" | "backups" | "correctiveActions";
}) {
  const { kpis, setKPIValue } = useCOSOStore();
  const value = kpis[kpiKey as keyof typeof kpis];

  return (
    <div className="bg-white border rounded-xl p-4 space-y-3 border-slate-200 shadow-sm">
      <div>
        <p className="font-semibold text-slate-800">{title}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <p className="text-sm text-slate-500 mb-1">
            {numeratorLabel}
          </p>
          <input
            type="number"
            min={0}
            value={value.numerator}
            onChange={(e) =>
              setKPIValue(kpiKey, "numerator", Number(e.target.value))
            }
            className="w-full border rounded-lg px-2 py-1.5 text-sm border-slate-300"
          />
        </div>

        <div>
          <p className="text-sm text-slate-500 mb-1">
            {denominatorLabel}
          </p>
          <input
            type="number"
            min={0}
            value={value.denominator}
            onChange={(e) =>
              setKPIValue(kpiKey, "denominator", Number(e.target.value))
            }
            className="w-full border rounded-lg px-2 py-1.5 text-sm border-slate-300"
          />
        </div>
      </div>
    </div>
  );
}



/* ─────────────────── PRINCIPLE SECTION ─────────────────── */
function PrincipleBlock({
  principle,
  globalIndex,
}: {
  principle: Principle;
  globalIndex: number;
}) {
  const answers = useCOSOStore((s) => s.answers);
  const answered = principle.questions.filter((q) => answers[q.id]).length;
  const total = principle.questions.length;
  const allDone = answered === total;

  return (
    <div className="mb-9">
      {/* Section header */}
      <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-200">
        <div className="flex items-center gap-2.5">

          <h2 className="text-base font-bold text-slate-800 tracking-tight">
            {principle.title}
          </h2>
        </div>

        {/* Mini progress badge */}
        <span
          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap transition-colors duration-300
            ${allDone ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-500"}`}
        >
          {answered}/{total}
        </span>
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-3">
        {principle.questions.map((q, i) => (
          <QuestionBlock
            key={q.id}
            question={q}
            index={globalIndex * 10 + i}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────── MAIN PAGE ─────────────────── */
export default function COSOComponentPage() {
  const { component } = useParams();

  // If the component param is "profile", trigger 404 so Next.js falls back to the static profile route
  if (component === "profile") {
    notFound();
  }

  const totalQuestions = C3_DATA.principles.reduce(
    (acc: number, p: Principle) => acc + p.questions.length,
    0
  );

  const answers = useCOSOStore((state) => state.answers);
  const answeredCount = Object.keys(answers).length;
  const isFinished = answeredCount === totalQuestions;
  const progressPct = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  /* ── unsupported component fallback ── */
  if (component !== "3") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-linear-to-br from-indigo-50 via-white to-emerald-50">
        <div className="text-center max-w-sm">
          <div
            className="rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-5 text-3xl"
            style={{ width: 72, height: 72 }}
          >
            🔒
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">
            Composante non disponible
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed mb-6">
            Cette composante est encore en cours de développement. Revenez bientôt !
          </p>
          <Link
            href="/coso/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 active:scale-95 transition-all duration-150"
          >
            ← Retour au COSO
          </Link>
        </div>
      </div>
    );
  }

  /* ── main content ── */
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">

      {/* ── Body ── */}
      <div className="max-w-3xl mx-auto px-6 py-9 pb-16">

        {/* Page title block */}
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-2.5">

            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tighter">
                Activités de contrôle
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Évaluez chaque principe en répondant aux questions ci-dessous
              </p>
            </div>
          </div>

        </div>

        {/* Principle blocks */}
        {C3_DATA.principles.map((principle: Principle, i: number) => (
          <PrincipleBlock
            key={principle.id}
            principle={principle}
            globalIndex={i}
          />
        ))}

        <h2 className="text-xl font-bold mt-10 mb-10">
          Indicateurs clés de performance (KPIs)
          {/* IMPORTANT NOTE */}
          <p className="text-xs text-slate-400 font-medium">
            Le résultat sera calculé automatiquement dans le rapport final
          </p>
        </h2>

        <div className="space-y-4">
          <KPIInput
            title="Taux de couverture des activités de contrôle"
            formula="(Activités de contrôle définies et appliquées ÷ Activités essentielles prévues) × 100"
            numeratorLabel="Activités de contrôle définies et appliquées"
            denominatorLabel="Activités essentielles prévues"
            kpiKey="coverage"
          />

          <KPIInput
            title="Procédures écrites disponibles et diffusées"
            formula="(Procédures documentées et accessibles ÷ Procédures totales) × 100"
            numeratorLabel="Procédures documentées et accessibles"
            denominatorLabel="Procédures totales"
            kpiKey="procedures"
          />

          <KPIInput
            title="Contrôles exécutés conformément aux procédures"
            formula="(Contrôles réalisés correctement ÷ Contrôles prévus) × 100"
            numeratorLabel="Contrôles réalisés correctement"
            denominatorLabel="Contrôles prévus"
            kpiKey="execution"
          />

          <KPIInput
            title="Séparation des tâches respectée"
            formula="(Fonctions correctement séparées ÷ Fonctions critiques) × 100"
            numeratorLabel="Fonctions correctement séparées"
            denominatorLabel="Fonctions critiques"
            kpiKey="segregation"
          />

          <KPIInput
            title="Contrôles IT appliqués"
            formula="(Contrôles IT appliqués ÷ Contrôles IT prévus) × 100"
            numeratorLabel="Contrôles IT appliqués"
            denominatorLabel="Contrôles IT prévus"
            kpiKey="itControls"
          />

          <KPIInput
            title="Sauvegardes réussies et testées"
            formula="(Sauvegardes exécutées et testées ÷ Sauvegardes prévues) × 100"
            numeratorLabel="Sauvegardes exécutées et testées"
            denominatorLabel="Sauvegardes prévues"
            kpiKey="backups"
          />

          <KPIInput
            title="Actions correctives mises en œuvre"
            formula="(Actions correctives appliquées ÷ Actions identifiées) × 100"
            numeratorLabel="Actions correctives appliquées"
            denominatorLabel="Actions identifiées"
            kpiKey="correctiveActions"
          />
        </div>


        {/* Bottom action bar */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
          <Link
            href="/coso/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150"
          >
            ← Retour
          </Link>

          {isFinished ? (
            <Link
              href={`/coso/${component}/results`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-green-600 to-emerald-600 text-white text-sm font-bold shadow-md shadow-green-500/30 hover:shadow-lg hover:shadow-green-500/40 active:scale-95 transition-all duration-150"
            >
              <span className="text-base">✓</span>
              Terminer l'évaluation
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-200 text-slate-400 text-sm font-semibold cursor-not-allowed">
              Terminer l'évaluation
              <span className="text-xs font-semibold bg-slate-300 text-slate-500 px-2 py-0.5 rounded-full">
                {answeredCount}/{totalQuestions}
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}