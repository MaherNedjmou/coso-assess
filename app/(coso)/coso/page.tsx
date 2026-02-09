"use client";

import ModalComp from "@/app/components/coso/ModalComp";
import { useState, useEffect } from "react";
import { Lock, LockIcon } from "lucide-react";

/* ─────────────────────────── DATA ─────────────────────────── */
const components = [
  {
    id: 1,
    title: "C1",
    shortTitle: "Environnement de contrôle",
    description:
      "L'environnement de contrôle définit la manière dont les collaborateurs conçoivent la notion de contrôle interne. Il fixe le niveau de conscience de la direction générale, ses engagements, sa philosophie et son approche du risque.",
    color: "#15803d",
    lightColor: "#dcfce7",
    textColor: "#166534",
    accent: "#4ade80",
    available: false,
  },
  {
    id: 2,
    title: "C2",
    shortTitle: "Évaluation des risques",
    description:
      "L'évaluation des risques consiste à identifier et analyser les risques significatifs pouvant empêcher la réalisation des objectifs de l'organisation. Elle permet de déterminer comment ces risques doivent être gérés.",
    color: "#15803d",
    lightColor: "##dcfce7",
    textColor: "#166534",
    accent: "#4ade80",
    available: false,
  },
  {
    id: 3,
    title: "C3",
    shortTitle: "Activités de contrôle",
    description:
      "Les activités de contrôle sont les actions nécessaires pour s'assurer que les directives de la direction générale sont bien exécutées. Elles comprennent les politiques et procédures qui garantissent la mise en œuvre des contrôles.",
    color: "#15803d",
    lightColor: "#dcfce7",
    textColor: "#166534",
    accent: "#4ade80",
    available: true,
  },
  {
    id: 4,
    title: "C4",
    shortTitle: "Information & Communication",
    description:
      "Le système d'information et de communication permet de s'assurer que les informations nécessaires sont identifiées, saisies et transmises sous une forme et dans un délai qui permettent aux collaborateurs de remplir leur mission.",
    color: "#15803d",
    lightColor: "#dcfce7",
    textColor: "#166534",
    accent: "#4ade80",
    available: false,
  },
  {
    id: 5,
    title: "C5",
    shortTitle: "Supervision",
    description:
      "Le système de supervision correspond à la surveillance de la qualité du dispositif de contrôle interne au fil du temps. Il comprend les activités de suivi régulier et les évaluations ponctuelles permettant de vérifier que le système reste efficace.",
    color: "#15803d",
    lightColor: "#dcfce7",
    textColor: "#166534",
    accent: "#4ade80",
    available: false,
  },
];

export default function COSOPage() {
  const [selected, setSelected] = useState<(typeof components)[0] | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* ── SVG geometry ── */
  const W = 520;
  const H = 460;
  const gap = 3;

  const topX = W / 2;
  const topY = 48;
  const botLeftX = 30;
  const botRightX = W - 30;
  const botY = H - 16;

  const lerp = (ax: number, ay: number, bx: number, by: number, t: number): [number, number] => [
    ax + (bx - ax) * t,
    ay + (by - ay) * t,
  ];

  const cuts = [0, 0.36, 0.68, 1.0];
  const edge = cuts.map((t) => {
    const [lx, ly] = lerp(topX, topY, botLeftX, botY, t);
    const [rx] = lerp(topX, topY, botRightX, botY, t);
    return { lx, ly, rx, y: ly };
  });

  const mid = W / 2;

  // Row 0 – C1 tip
  const pathC1 = `M ${topX} ${topY} L ${edge[1].lx} ${edge[1].y} L ${edge[1].rx} ${edge[1].y} Z`;

  // Row 1 – C2 left | C3 right
  const r1TL = { x: edge[1].lx, y: edge[1].y };
  const r1TR = { x: edge[1].rx, y: edge[1].y };
  const r2BL = { x: edge[2].lx, y: edge[2].y };
  const r2BR = { x: edge[2].rx, y: edge[2].y };
  const c2Path = `M ${r1TL.x} ${r1TL.y} L ${r2BL.x} ${r2BL.y} L ${mid - gap / 2} ${r2BL.y} L ${mid - gap / 2} ${r1TL.y} Z`;
  const c3Path = `M ${mid + gap / 2} ${r1TR.y} L ${mid + gap / 2} ${r2BR.y} L ${r2BR.x} ${r2BR.y} L ${r1TR.x} ${r1TR.y} Z`;

  // Row 2 – C4 left | C5 right
  const r3BL = { x: edge[3].lx, y: edge[3].y };
  const r3BR = { x: edge[3].rx, y: edge[3].y };
  const c4Path = `M ${r2BL.x} ${r2BL.y} L ${r3BL.x} ${r3BL.y} L ${mid - gap / 2} ${r3BL.y} L ${mid - gap / 2} ${r2BL.y} Z`;
  const c5Path = `M ${mid + gap / 2} ${r2BR.y} L ${mid + gap / 2} ${r3BR.y} L ${r3BR.x} ${r3BR.y} L ${r2BR.x} ${r2BR.y} Z`;

  /* label centers */
  const labelC1 = { x: W / 2, y: (topY + edge[1].y) / 2 - 2 };
  const labelC2 = { x: (r1TL.x + mid - gap / 2) / 2, y: (r1TL.y + r2BL.y) / 2 - 4 };
  const labelC3 = { x: (mid + gap / 2 + r1TR.x) / 2, y: (r1TR.y + r2BR.y) / 2 - 4 };
  const labelC4 = { x: (r2BL.x + mid - gap / 2) / 2, y: (r2BL.y + r3BL.y) / 2 - 4 };
  const labelC5 = { x: (mid + gap / 2 + r2BR.x) / 2, y: (r2BR.y + r3BR.y) / 2 - 4 };

  const shapes = [
    { comp: components[0], path: pathC1, label: labelC1, delay: 0 },
    { comp: components[1], path: c2Path, label: labelC2, delay: 80 },
    { comp: components[2], path: c3Path, label: labelC3, delay: 160 },
    { comp: components[3], path: c4Path, label: labelC4, delay: 240 },
    { comp: components[4], path: c5Path, label: labelC5, delay: 320 },
  ];

  return (
    <>
      <div className="min-h-screen w-full bg-linear-to-br from-blue-50 via-white to-green-50 relative overflow-hidden">

        <div className="max-w-3xl mx-auto px-4 pt-14 pb-16 flex flex-col items-center">
          
          {/* Header */}
          <div 
            className={`text-center max-w-xl mb-10 transition-all duration-500 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
            }`}
          >
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Bienvenue sur <span className="text-blue-600">COSO Assess</span>
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Explorez les{" "}
              <strong className="text-blue-800">5 composantes</strong> du
              référentiel ci-dessous. Cliquez sur chaque segment pour découvrir
              les détails et lancer votre évaluation.
            </p>
          </div>

          {/* Triangle SVG */}
          <div 
            className={`w-full max-w-lg transition-opacity duration-600 delay-150 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto"
              style={{
                filter: "drop-shadow(0 12px 32px rgba(15,23,42,0.14))",
              }}
            >
              <defs>
                {components.map((c) => (
                  <linearGradient
                    key={`grad-${c.id}`}
                    id={`grad-${c.id}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor={c.available ? c.accent : "#cbd5e1"} />
                    <stop offset="100%" stopColor={c.available ? c.color : "#94a3b8"} />
                  </linearGradient>
                ))}
              </defs>

              {shapes.map(({ comp, path, label, delay }) => {
                const isHov = hovered === comp.id;
                const isSel = selected?.id === comp.id;
                
                return (
                  <g
                    key={comp.id}
                    className= "cursor-pointer"
                    onClick={() => setSelected(comp)}
                    onMouseEnter={() => setHovered(comp.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      opacity: mounted ? 1 : 0,
                      transition: `opacity 0.45s cubic-bezier(.22,.61,0,1) ${delay}ms`,
                      transformOrigin: `${label.x}px ${label.y}px`,
                    }}
                  >
                    <path
                      d={path}
                      fill={`url(#grad-${comp.id})`}
                      stroke="white"
                      strokeWidth="3"
                      strokeLinejoin="round"
                      style={{
                        transition: "filter 0.25s ease",
                        filter: comp.available
                          ? isSel
                            ? `brightness(1.12) drop-shadow(0 6px 18px ${comp.color}55)`
                            : isHov
                            ? `brightness(1.15) drop-shadow(0 4px 12px ${comp.color}44)`
                            : "brightness(1)"
                          : "grayscale(100%)",
                      }}
                    />

                    {/* Title */}
                    <text
                      x={label.x}
                      y={label.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="white"
                      fontSize="30"
                      fontWeight="700"
                      style={{ pointerEvents: "none", userSelect: "none" }}
                    >
                      {comp.title}
                    </text>
                    
                    {/* Lock icon for unavailable components */}
                    {!comp.available && (
                      <g transform={`translate(${label.x}, ${label.y + 25})`}>
                        <circle
                          cx="0"
                          cy="0"
                          r="12"
                          fill="white"
                          stroke="#94a3b8"
                          strokeWidth="1"
                        />
                        {/* Lock body */}
                        <rect
                          x="-5"
                          y="-2"
                          width="10"
                          height="8"
                          rx="1"
                          fill="#94a3b8"
                        />
                        {/* Lock shackle */}
                        <path
                          d="M -3 -2 L -3 -5 A 3 3 0 0 1 3 -5 L 3 -2"
                          stroke="#94a3b8"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </g>
                    )}
                    
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Hint */}
          <div className="flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-slate-900/5 border border-slate-900/10">
            <span className="text-sm">💡</span>
            <span className="text-xs text-slate-600 font-medium">
              Cliquez sur un segment pour voir les détails —{" "}
              <span className="text-green-600 font-semibold">C3</span> est disponible à l'évaluation
            </span>
          </div>

        </div>
      </div>

      {/* Modal */}
      {selected && <ModalComp selected={selected} onClose={() => setSelected(null)} />}
    </>
  );
}