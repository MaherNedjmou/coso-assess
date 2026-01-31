"use client";

import { useState } from "react";
import ModalComp from "@/app/components/coso/ModalComp";

const components = [
  {
    id: 1,
    title: "C1",
    shortTitle: "Environnement de contrôle",
    description:
      "L'environnement de contrôle définit la manière dont les collaborateurs conçoivent la notion de contrôle interne. Il fixe le niveau de conscience de la direction générale, ses engagements, sa philosophie et son approche du risque.",
    color: "#1e3a5f", // dark navy
    lightColor: "#e0eaf4",
    textColor: "#1e3a5f",
    available: false
  },
  {
    id: 2,
    title: "C2",
    shortTitle: "Évaluation des risques",
    description:
      "L'évaluation des risques consiste à identifier et analyser les risques significatifs pouvant empêcher la réalisation des objectifs de l'organisation. Elle permet de déterminer comment ces risques doivent être gérés.",
    color: "#2563eb", // blue
    lightColor: "#dbeafe",
    textColor: "#1e40af",
    available: false
  },
  {
    id: 3,
    title: "C3",
    shortTitle: "Activités de contrôle",
    description:
      "Les activités de contrôle sont les actions nécessaires pour s'assurer que les directives de la direction générale sont bien exécutées. Elles comprennent les politiques et procédures qui garantissent la mise en œuvre des contrôles.",
    color: "#3b82f6", // lighter blue
    lightColor: "#bfdbfe",
    textColor: "#1d4ed8",
    available: true
  },
  {
    id: 4,
    title: "C4",
    shortTitle: "Information & Communication",
    description:
      "Le système d'information et de communication permet de s'assurer que les informations nécessaires sont identifiées, saisies et transmises sous une forme et dans un délai qui permettent aux collaborateurs de remplir leur mission.",
    color: "#16a34a", // green
    lightColor: "#dcfce7",
    textColor: "#166534",
    available: false
  },
  {
    id: 5,
    title: "C5",
    shortTitle: "Pilotage",
    description:
      "Le pilotage correspond à la surveillance de la qualité du dispositif de contrôle interne au fil du temps. Il comprend les activités de suivi régulier et les évaluations ponctuelles permettant de vérifier que le système reste efficace.",
    color: "#15803d", // darker green
    lightColor: "#bbf7d0",
    textColor: "#14532d",
    available: false
  },
];

export default function COSOPage() {
  const [selected, setSelected] = useState<(typeof components)[0] | null>(null);

  const W = 500;
  const H = 450;
  const gap = 1; // gap between left and right halves

  // Triangle vertices
  const topX = W / 2;
  const topY = 40;
  const botLeftX = 40;
  const botRightX = W - 40;
  const botY = H - 20;

  // lerp helper
  const lerp = (ax: number, ay: number, bx: number, by: number, t: number) => [
    ax + (bx - ax) * t,
    ay + (by - ay) * t,
  ];

  // 3 horizontal cuts: top (0), row1 bottom (~0.38), row2 bottom (~0.7), bottom (1)
  const cuts = [0, 0.38, 0.7, 1.0];

  // edge points at each cut
  const edge = cuts.map((t) => {
    const [lx, ly] = lerp(topX, topY, botLeftX, botY, t);
    const [rx] = lerp(topX, topY, botRightX, botY, t);
    return { lx, ly, rx, y: ly };
  });

  // Row 0: C1 — full triangle tip
  const pathC1 = `M ${topX} ${topY} L ${edge[1].lx} ${edge[1].y} L ${edge[1].rx} ${edge[1].y} Z`;

  // Row 1: C2 (left) and C3 (right), split at center with gap
  const midX1 = W / 2;
  const pathC2 = `M ${edge[0].lx + (edge[1].lx - edge[0].lx)} ${edge[1].y}
                  L ${edge[2].lx} ${edge[2].y}
                  L ${midX1 - gap / 2} ${edge[2].y}
                  L ${midX1 - gap / 2} ${edge[1].y} Z`;
  // Simplified: trapezoid from row1 top-left to row2 bottom-left, up to center
  const r1TL = { x: edge[1].lx, y: edge[1].y };
  const r1TR = { x: edge[1].rx, y: edge[1].y };
  const r2BL = { x: edge[2].lx, y: edge[2].y };
  const r2BR = { x: edge[2].rx, y: edge[2].y };

  const c2Path = `M ${r1TL.x} ${r1TL.y} L ${r2BL.x} ${r2BL.y} L ${midX1 - gap / 2} ${r2BL.y} L ${midX1 - gap / 2} ${r1TL.y} Z`;
  const c3Path = `M ${midX1 + gap / 2} ${r1TR.y} L ${midX1 + gap / 2} ${r2BR.y} L ${r2BR.x} ${r2BR.y} L ${r1TR.x} ${r1TR.y} Z`;

  // Row 2: C4 (left) and C5 (right)
  const r3BL = { x: edge[3].lx, y: edge[3].y };
  const r3BR = { x: edge[3].rx, y: edge[3].y };

  const c4Path = `M ${r2BL.x} ${r2BL.y} L ${r3BL.x} ${r3BL.y} L ${midX1 - gap / 2} ${r3BL.y} L ${midX1 - gap / 2} ${r2BL.y} Z`;
  const c5Path = `M ${midX1 + gap / 2} ${r2BR.y} L ${midX1 + gap / 2} ${r3BR.y} L ${r3BR.x} ${r3BR.y} L ${r2BR.x} ${r2BR.y} Z`;

  // Labels: center of each shape
  const labelC1 = { x: W / 2, y: (topY + edge[1].y) / 2 };
  const labelC2 = { x: (r1TL.x + midX1 - gap / 2) / 2, y: (r1TL.y + r2BL.y) / 2 };
  const labelC3 = { x: (midX1 + gap / 2 + r1TR.x) / 2, y: (r1TR.y + r2BR.y) / 2 };
  const labelC4 = { x: (r2BL.x + midX1 - gap / 2) / 2, y: (r2BL.y + r3BL.y) / 2 };
  const labelC5 = { x: (midX1 + gap / 2 + r2BR.x) / 2, y: (r2BR.y + r3BR.y) / 2 };

  const shapes = [
    { comp: components[0], path: pathC1, label: labelC1 },
    { comp: components[1], path: c2Path, label: labelC2 },
    { comp: components[2], path: c3Path, label: labelC3 },
    { comp: components[3], path: c4Path, label: labelC4 },
    { comp: components[4], path: c5Path, label: labelC5 },
  ];

  return (
    <div className="min-h-screen w-full bg-linear-to-b from-blue-50 via-white to-green-50">

      <div className="max-w-5xl mx-auto px-4 py-10 md:py-14 flex flex-col items-center">

        {/* Welcome Message */}
        <div className="text-center max-w-2xl mb-10 md:mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Évaluez votre contrôle interne
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Explorez les <span className="font-semibold text-blue-600">5 composantes</span> du référentiel COSO ci-dessous.
            Cliquez sur chaque composante pour en découvrir les détails et lancer votre évaluation.
          </p>
        </div>

        {/* Triangle */}
        <div className="w-full flex justify-center">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full max-w-lg"
            style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.12))" }}
          >
            {shapes.map(({ comp, path, label }) => {
              const isSelected = selected?.id === comp.id;
              return (
                <g key={comp.id} style={{ cursor: "pointer" }} onClick={() => setSelected(comp)}>
                  <path
                    d={path}
                    fill={comp.color}
                    stroke="white"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    style={{
                      transition: "filter 0.2s",
                      filter: isSelected
                        ? `brightness(1.15) drop-shadow(0 4px 8px ${comp.color}66)`
                        : "brightness(1)",
                    }}
                  />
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
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <ModalComp selected={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}