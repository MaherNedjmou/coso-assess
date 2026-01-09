import { Play, CheckCircle2 } from 'lucide-react';

export default function Demo() {
  const highlights = [
    "Interface intuitive et facile à prendre en main",
    "Évaluation guidée étape par étape",
    "Rapports automatiques et personnalisables",
    "Suivi en temps réel de vos progrès"
  ];

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-medium tracking-wide uppercase text-sm">
            Démonstration
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-4 mb-6">
            Découvrez Control Assess en action
          </h2>
          <p className="text-lg text-slate-600">
            Visionnez notre démonstration pour comprendre comment la plateforme 
            simplifie l'évaluation de votre contrôle interne.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Video Player */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-900 group cursor-pointer">
              {/* Video Placeholder/Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
                {/* Placeholder thumbnail - replace with actual video thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
                
                {/* Play Button */}
                <div className="relative z-10 w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  <Play className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" />
                </div>

                {/* Video duration badge */}
                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
                  3:45
                </div>
              </div>

              {/* If you want to add an actual video, replace the above div with: */}
              {/* 
              <video 
                controls
                poster="/path-to-thumbnail.jpg"
                className="w-full h-full"
              >
                <source src="/path-to-video.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la lecture vidéo.
              </video>
              */}
            </div>

          </div>

          {/* Highlights List */}
          <div className="order-1 lg:order-2 space-y-6">
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Ce que vous allez découvrir
            </h3>
            
            <ul className="space-y-4">
              {highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-lg text-slate-700">{highlight}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}