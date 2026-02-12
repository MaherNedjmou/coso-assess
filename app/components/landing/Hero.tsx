'use client';

import Image from 'next/image';
import Link from 'next/link';
import hero_img from '@/public/hero_img.png';

export default function Hero() {

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="w-screen min-h-screen lg:h-screen bg-linear-to-b from-slate-50 to-blue-50 overflow-hidden flex items-start lg:items-center justify-center"
    >
      <div
        className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-start lg:items-center gap-16 lg:gap-14 pt-28 sm:pt-32 lg:pt-0"
      >
        {/* LEFT — TEXT */}
        <div className="flex-1 space-y-6">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            Plateforme d’évaluation COSO
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-slate-900">
            Votre <span className='text-blue-600'> Contrôle interne</span>, <br />
            enfin clair, mesurable et performant
          </h1>

          <p className="text-lg text-slate-600 max-w-xl">
            <span className="font-semibold text-blue-600">COSO Assess</span> est une
            plateforme conçue pour évaluer, analyser et améliorer votre dispositif
            de contrôle interne selon le référentiel COSO.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/signup"
              className="px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition text-center"
            >
              Commencer l’évaluation
            </Link>

            <button className="px-8 py-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-200 transition"
              onClick={() => scrollToSection('demo')}
            >
              Voir la démonstration
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative flex-1 w-full max-w-lg mt-10 lg:mt-0">
          <Image
            src={hero_img}
            alt="Hero image"
            className="w-full h-auto"
            priority
          />

          {/* Soft background accents */}
          <div className="absolute -top-12 -right-32 w-52 h-52 bg-blue-200 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-12 w-40 h-40 bg-green-200 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}
