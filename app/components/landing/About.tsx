'use client'

import { CheckCircle, Layers, Building2 } from "lucide-react";
import Image from "next/image";
import coso_cube_img from "@/public/cube.png";

export default function About() {
  const dimensions = [
    {
      icon: CheckCircle,
      title: "Les 3 objectifs",
      items: ["Opérations", "Reporting", "Conformité"],
      color: "blue"
    },
    {
      icon: Layers,
      title: "Les 5 composantes",
      items: [
        "Environnement de contrôle",
        "Évaluation des risques",
        "Activités de contrôle",
        "Information et communication",
        "Supervision"
      ],
      color: "green"
    },
    {
      icon: Building2,
      title: "Niveaux organisationnels",
      items: ["Entité", "Division", "Unité opérationnelle", "Fonction"],
      color: "purple"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: "bg-teal-100 text-teal-600",
      green: "bg-emerald-100 text-emerald-600",
      purple: "bg-blue-100 text-blue-600"
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="about" className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

        {/* Header */}
        <div className="max-w-2xl text-center mb-14">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            À propos du référentiel COSO
          </span>

          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-4 mb-5">
            Le cadre de référence du contrôle interne
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed">
            <span className="font-semibold">COSO</span> est le cadre international de référence
            en matière de contrôle interne. Il est représenté sous forme de
            <span className="font-semibold"> cube</span>, mettant en évidence
            l'interdépendance entre les <span className="font-semibold">objectifs</span>,
            les <span className="font-semibold">composantes</span> et les
            <span className="font-semibold"> niveaux organisationnels</span>.
          </p>
        </div>

        {/* Main Content - Side by Side Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: COSO Cube */}
{/* Left: COSO Cube */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Haze effect container */}
              <div className="absolute inset-0 overflow-hidden -z-10">
                {/* Generate multiple rotating circles */}
                {Array.from({ length: 40 }).map((_, i) => {
                  const size = (i + 1) * 6;
                  const blur = (i + 1) / 3 + 8;
                  const delay = (i + 1) / 10;
                  const opacity = 1 - (i + 1) / 50;
                  const right = (i + 1) * -8;
                  const bottom = (i + 1) * 8;
                  
                  return (
                    <div
                      key={i}
                      className="absolute rounded-full border-2 border-white/10"
                      style={{
                        width: `${size}px`,
                        height: `${size}px`,
                        right: `${right}px`,
                        bottom: `${bottom}px`,
                        filter: `blur(${blur}px)`,
                        animation: `spin 3s ${delay}s linear infinite`,
                        background: `rgba(${90 + i * 3}, ${33 + i}, 205, ${opacity})`,
                        boxShadow: `3px 0px rgba(255,255,255,${opacity * 0.3}), 6px -5px rgba(10,0,0,${opacity * 0.2})`
                      }}
                    />
                  );
                })}
              </div>
              
              <Image
                src={coso_cube_img}
                alt="COSO Cube"
                className="w-96 h-auto relative z-10"
              />
            </div>
            
            {/* Add keyframe animation */}
            <style jsx>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>

          {/* Right: Feature List */}
          <div className="space-y-8">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon;
              return (
                <div key={index} className="flex gap-5 group">
                  {/* Icon Badge */}
                  <div className="relative shrink-0">
                    <div className={`w-14 h-14 rounded-2xl ${getColorClasses(dimension.color)} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    {/* Connecting line (except for last item) */}
                    {index < dimensions.length - 1 && (
                      <div className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-linear-to-b from-slate-300 to-transparent" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {dimension.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {dimension.items.join(", ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-14 max-w-xl text-center">
          <p className="text-slate-600 text-sm italic">
            La plateforme <span className="font-semibold text-blue-600">COSO Assess</span> couvre
            actuellement la <span className="font-semibold">3<sup>e</sup> composante du COSO</span> :
            les <span className="font-semibold">activités de contrôle</span>.
          </p>
        </div>

      </div>
    </section>
  );
}