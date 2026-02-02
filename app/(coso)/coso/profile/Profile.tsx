"use client";

import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-9 pb-16">
        {/* Page title block */}
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-2.5">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tighter">
                Profile
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Gérez vos informations personnelles
              </p>
            </div>
          </div>
        </div>

        {/* Profile content */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">
            Informations du profil
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nom
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Organisation
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                placeholder="Nom de votre organisation"
              />
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="px-6 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 active:scale-95 transition-all duration-150">
              Sauvegarder
            </button>
            <button className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150">
              Annuler
            </button>
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="mt-10 pt-6 border-t border-slate-200">
          <Link
            href="/coso/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150"
          >
            ← Retour au Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}