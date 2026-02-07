"use client";

import Link from "next/link";
import { Building2, User, Mail, Eye, EyeOff, Save, X, Lock } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    enterpriseName: "Testprise",
    sector: "finance",
    responsibleName: "Ahmed Benali",
    responsiblePosition: "CEO",
    email: "ahmed.benali@entreprise.com",
    phone: "0123 45 67 89",
    password: "test123"
  });

  const [tempData, setTempData] = useState(formData);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTempData({
      ...tempData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setFormData(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(formData);
    setShowPassword(false);
    setIsEditing(false);
  };


  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-9 pb-16">
        
        {/* Page header */}
        <div className="mb-9">
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Mon Profil
              </h1>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Gérez vos informations personnelles et professionnelles
              </p>
            </div>
            
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all duration-150 shadow-sm"
              >
                Modifier
              </button>
            )}
          </div>
        </div>

        {/* Profile content */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Enterprise Information Section */}
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Informations de l'entreprise
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Enterprise Name */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Nom de l'entreprise
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="enterpriseName"
                    value={tempData.enterpriseName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  />
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                    {formData.enterpriseName}
                  </p>
                )}
              </div>

              {/* Sector */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Secteur d'activité
                </label>
                {isEditing ? (
                  <select
                    name="sector"
                    value={tempData.sector}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  >
                    <option value="finance">Finance</option>
                    <option value="industrie">Industrie</option>
                    <option value="services">Services</option>
                    <option value="commerce">Commerce</option>
                    <option value="technologie">Technologie</option>
                    <option value="autre">Autre</option>
                  </select>
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg capitalize">
                    {formData.sector}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Responsible Person Section */}
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <User className="w-5 h-5 text-green-600" />
              Responsable
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Responsible Name */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Nom du responsable
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="responsibleName"
                    value={tempData.responsibleName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  />
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                    {formData.responsibleName}
                  </p>
                )}
              </div>

              {/* Responsible Position */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Poste du responsable
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="responsiblePosition"
                    value={tempData.responsiblePosition}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  />
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                    {formData.responsiblePosition}
                  </p>
                )}
              </div>
            </div>
          </div>


          {/* Contact Information Section */}
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <Mail className="w-5 h-5 text-purple-600" />
              Coordonnées
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Adresse email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={tempData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  />
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                    {formData.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">
                  Téléphone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={tempData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                  />
                ) : (
                  <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                    {formData.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <Lock className="w-5 h-5 text-red-600" />
              Sécurité
            </h2>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-600">
                Mot de passe
              </label>
              {isEditing ? (
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={tempData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 pr-11 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-slate-900"
                    placeholder="Nouveau mot de passe"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              ) : (
                <p className="text-slate-900 font-medium bg-slate-50 px-4 py-2.5 rounded-lg">
                  {formData.password}
                </p>
              )}
              {isEditing && (
                <p className="text-xs text-slate-500 mt-1">
                  Laissez vide pour conserver le mot de passe actuel
                </p>
              )}
            </div>
          </div>

          {/* Action buttons (shown when editing) */}
          {isEditing && (
            <div className="p-6 bg-slate-50 border-t border-slate-200 flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-95 transition-all duration-150 shadow-sm"
              >
                <Save className="w-4 h-4" />
                Sauvegarder
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 active:scale-95 transition-all duration-150"
              >
                <X className="w-4 h-4" />
                Annuler
              </button>
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <Link
            href="/coso"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 active:scale-95 transition-all duration-150"
          >
            ← Retour au Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}