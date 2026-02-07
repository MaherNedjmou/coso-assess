"use client";

import { useCOSOStore } from "@/app/store/cosoStore";
import { C3_DATA } from "@/app/data/c3";
import { useParams } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";

function scoreClasses(v: number) {
  if (v > 80)
    return {
      text: "text-green-600",
      bg: "bg-green-100",
      border: "border-green-200",
      barBg: "bg-green-500",
      barFrom: "from-green-500",
      barTo: "to-green-400",
      badgeBg: "bg-green-600",
    };
  if (v >= 50)
    return {
      text: "text-amber-600",
      bg: "bg-amber-100",
      border: "border-amber-200",
      barBg: "bg-amber-500",
      barFrom: "from-amber-500",
      barTo: "to-amber-400",
      badgeBg: "bg-amber-600",
    };
  return {
    text: "text-red-600",
    bg: "bg-red-100",
    border: "border-red-200",
    barBg: "bg-red-500",
    barFrom: "from-red-500",
    barTo: "to-red-400",
    badgeBg: "bg-red-600",
  };
}

function scoreHex(v: number) {
  if (v > 80) return "#16a34a";
  if (v >= 50) return "#d97706";
  return "#dc2626";
}

function scoreLabel(v: number): { text: string; icon: string } {
  if (v > 80) return { text: "Bon niveau", icon: "✓" };
  if (v >= 50)
    return {
      text: "Niveau Moyen",
      icon: "◐",
    };
  return {
    text: "Niveau Faible",
    icon: "!",
  };
}

function kpiLabel(v: number): { text: string; icon: string } {
  if (v > 80) return { text: "Bon niveau de performance", icon: "✓" };
  if (v >= 50)
    return {
      text: "Niveau intermédiaire, des améliorations sont nécessaires",
      icon: "◐",
    };
  return {
    text: "Risque élevé, actions urgentes recommandées",
    icon: "!",
  };
}

/* ─────────────────── HOOKS ─────────────────── */
function useCounter(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setVal(Math.round(eased * target));
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return val;
}

function useReveal(threshold = 0.18) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible] as const;
}

/* ─────────────────── RADIAL GAUGE ─────────────────── */
function RadialGauge({ score }: { score: number }) {
  const animated = useCounter(score, 1400);
  const radius = 62;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (animated / 100) * circ;
  const color = scoreHex(score);
  const cls = scoreClasses(score);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg
          width={160}
          height={160}
          viewBox="0 0 160 160"
          className="-rotate-90"
        >
          <circle
            cx={80}
            cy={80}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={12}
          />
          <circle
            cx={80}
            cy={80}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{
              transition: "stroke-dashoffset 0.1s linear, stroke 0.3s",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`text-4xl font-extrabold leading-none tracking-tighter ${cls.text}`}
          >
            {animated}
          </span>
          <span className="text-sm font-semibold text-slate-400 mt-0.5">%</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── PRINCIPLE ROW ─────────────────── */
function PrincipleRow({
  title,
  score,
  index,
}: {
  title: string;
  score: number;
  index: number;
}) {
  const [ref, visible] = useReveal(0.1);
  const animated = useCounter(visible ? score : 0, 900 + index * 80);
  const cls = scoreClasses(score);

  return (
    <div
      ref={ref}
      className="transition-all duration-500 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transitionDelay: `${index * 70}ms`,
      }}
    >
      {/* Label row */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 text-slate-500 text-xs font-bold">
            P{index + 1}
          </span>
          <span className="text-[13.5px] font-semibold text-slate-700">
            {title}
          </span>
        </div>
        <span className={`text-sm font-bold ${cls.text}`}>{animated}%</span>
      </div>

      {/* Bar track */}
      <div className="h-1.5 rounded-full bg-indigo-50 overflow-hidden">
        <div
          className={`h-full rounded-full bg-linear-to-r ${cls.barFrom} ${cls.barTo} transition-all duration-700 ease-out`}
          style={{
            width: visible ? `${score}%` : "0%",
            transitionDelay: `${index * 70}ms`,
          }}
        />
      </div>
    </div>
  );
}

/* ─────────────────── KPI CARD ─────────────────── */
// function KpiCard({
//   label,
//   value,
//   index,
// }: {
//   label: string;
//   value: number;
//   index: number;
// }) {
//   const [ref, visible] = useReveal(0.12);
//   const animated = useCounter(visible ? value : 0, 800 + index * 60);
//   const cls = scoreClasses(value);

//   return (
//     <div
//       ref={ref}
//       className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all duration-300 ease-out"
//       style={{
//         opacity: visible ? 1 : 0,
//         transform: visible ? "translateY(0)" : "translateY(16px)",
//         transitionDelay: `${index * 55}ms`,
//       }}
//     >
//       {/* Value + label */}
//       <div className="flex items-start justify-between mb-2.5">
//         <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-[72%] m-0">
//           {label}
//         </p>
//         <span
//           className={`text-lg font-extrabold ${cls.text} ${cls.bg} px-2 py-0.5 rounded-lg leading-snug shrink-0 ml-2`}
//         >
//           {animated}
//           <span className="text-sm font-semibold opacity-70">%</span>
//         </span>
//       </div>

//       {/* Mini bar */}
//       <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
//         <div
//           className={`h-full rounded-full ${cls.barBg} transition-all duration-700 ease-out`}
//           style={{
//             width: visible ? `${value}%` : "0%",
//             transitionDelay: `${index * 55}ms`,
//           }}
//         />
//       </div>
//     </div>
//   );
// }

function KpiCard({
  label,
  value,
  index,
}: {
  label: string;
  value: number;
  index: number;
}) {
  const [ref, visible] = useReveal(0.12);
  const animated = useCounter(visible ? value : 0, 800 + index * 60);
  const cls = scoreClasses(value);
  const interp = kpiLabel(value);

  return (
    <div
      ref={ref}
      className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all duration-300 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${index * 55}ms`,
      }}
    >
      {/* Value + label */}
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-[72%] m-0">
          {label}
        </p>
        <span
          className={`text-lg font-extrabold ${cls.text} ${cls.bg} px-2 py-0.5 rounded-lg leading-snug shrink-0 ml-2`}
        >
          {animated}
          <span className="text-sm font-semibold opacity-70">%</span>
        </span>
      </div>

      {/* Mini bar */}
      <div className="h-1 rounded-full bg-slate-100 overflow-hidden mb-2.5">
        <div
          className={`h-full rounded-full ${cls.barBg} transition-all duration-700 ease-out`}
          style={{
            width: visible ? `${value}%` : "0%",
            transitionDelay: `${index * 55}ms`,
          }}
        />
      </div>

      {/* KPI interpretation */}
      <div className="flex items-start gap-2 text-xs leading-relaxed">
        <span
          className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${cls.badgeBg} text-white font-bold shrink-0`}
        >
          {interp.icon}
        </span>
        <span className="text-slate-600 font-medium">
          {interp.text}
        </span>
      </div>
    </div>
  );
}


/* ─────────────────── KPI CONFIG ─────────────────── */
const KPI_LABELS = [
  {
    key: "coverage",
    label: "Taux de couverture des activités de contrôle",
  },
  {
    key: "procedures",
    label: "Taux de procédures écrites disponibles et diffusées",
  },
  {
    key: "execution",
    label: "Taux de contrôles exécutés conformément aux procédures",
  },
  { key: "segregation", label: "Taux de séparation des tâches respectée" },
  { key: "itControls", label: "Taux de contrôles IT appliqués" },
  { key: "backups", label: "Taux de sauvegardes réussies et testées" },
  {
    key: "correctiveActions",
    label: "Taux d'actions correctives mises en œuvre",
  },
] as const;

/* ─────────────────── MAIN PAGE ─────────────────── */
export default function ResultsPage() {
  const { component } = useParams();
  const {
    getPercentageByPrinciple,
    getGlobalScore,
    getKPIResult,
  } = useCOSOStore();

  const globalScore = getGlobalScore();
  const interp = scoreLabel(globalScore);
  const globalCls = scoreClasses(globalScore);

  return (
    <div className="min-h-screen bg-linear-to-b from-indigo-50 via-white to-white">
      {/* ── HERO ── */}
      <div className="relative overflow-hidden px-6 py-14">

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-5">
          {/* Title */}
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-black tracking-tighter leading-tight">
              Résultats et Interprétations
            </h1>
            <p className="text-sm text-black/50 mt-1.5">
              Activités de contrôle
            </p>
          </div>

          {/* Gauge */}
          <RadialGauge score={globalScore} />

          {/* Interpretation badge */}
          <div
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full ${globalCls.bg} border ${globalCls.border}`}
          >
            <span
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${globalCls.badgeBg} text-white text-sm font-bold shrink-0`}
            >
              {interp.icon}
            </span>
            <span className={`text-sm font-semibold ${globalCls.text}`}>
              {interp.text}
            </span>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="max-w-3xl mx-auto px-6 py-10 pb-20">
        {/* ── Scores par principe ── */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-slate-800">
              Scores par principe
            </h2>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              {C3_DATA.principles.length} principes
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {C3_DATA.principles.map((p, i) => (
              <PrincipleRow
                key={p.id}
                title={p.title}
                score={getPercentageByPrinciple(
                  p.questions.map((q: { id: string }) => q.id)
                )}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* ── KPIs ── */}
        <div className="mb-7">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-800">
              Indicateurs de performance
            </h2>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              {KPI_LABELS.length} KPIs
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {KPI_LABELS.map((kpiItem, i) => (
              <KpiCard
                label={kpiItem.label}
                value={getKPIResult(kpiItem.key)}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* ── Navigation ── */}
        <div className="flex items-center justify-between pt-7 border-t border-slate-200">
          <Link
            href={`/coso/${component}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150"
          >
            ← Retour à l'évaluation
          </Link>

          <Link
            href={`/coso/${component}/recommendations`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-green-600 to-emerald-600 text-white text-sm font-bold shadow-md shadow-green-500/25 hover:shadow-lg hover:shadow-green-500/30 active:scale-95 transition-all duration-150"
          >
            Recommandations <span className="text-base">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}