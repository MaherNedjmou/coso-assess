"use client";

import { Building2, User, Mail, Phone, Upload } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo_mini from "@/public/logo_mini.png";
import logo_name from "@/public/logo_name.png";

export default function Page() {
  const [formData, setFormData] = useState({
    enterpriseName: "",
    sector: "",
    responsibleName: "",
    responsiblePosition: "",
    email: "",
    phone: "",
    paymentChoice: "",
    paymentProof: null
  });
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPaymentProof(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    console.log("Demand submitted:", formData, paymentProof);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen w-full bg-linear-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Demande envoyée !</h2>
          <p className="text-slate-600">
            Votre demande d'inscription a été envoyée avec succès. Notre équipe va examiner votre demande et vous contactera sous 48-72 heures.
          </p>
          <Link href="/" className="inline-block w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen w-full
        bg-linear-to-br from-blue-50 via-white to-green-50
        flex items-start md:items-center justify-center
        pt-24 sm:pt-28 md:pt-0
        p-4 md:p-6
        relative overflow-hidden
      "
    >

      <div className="w-full max-w-5xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 relative z-10">
        
        {/* LEFT SIDE - Branding */}
        <div className="relative bg-linear-to-bl from-blue-300 via-blue-400 to-green-400 p-6 md:p-10 lg:p-12 flex flex-col justify-center overflow-hidden">

          <div className="relative z-10 space-y-6 md:space-y-8 lg:space-y-10">

            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-lg">
              Rejoignez COSO Assess
            </h1>

            {/* Process Steps */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-lg">Processus d'inscription :</h3>
              <div className="space-y-3">
                {[
                  "Effectuez le paiement selon votre choix",
                  "Envoyez la preuve de paiement via le formulaire à droite",
                  "Recevez vos accès sous 48-72h"
                ].map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-xs font-semibold">{index + 1}</span>
                    </div>
                    <span className="text-sm md:text-base text-white/90">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs md:text-sm text-slate-600">
              <p className="font-medium text-slate-700 mb-1">Informations de paiement :</p>
              <p>Abonnement semestriel : <span className="font-mono">15000 DA</span></p>
              <p>Abonnement annuel : <span className="font-mono">25000 DA</span></p>
              <p>Numéro de compte : <span className="font-mono">xxxxxxxxxx</span></p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - Demand Form */}
        <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
          
          <div className="space-y-6 md:space-y-8">
            
            {/* Logo */}
            <div className="flex items-center gap-2 mb-2">
              <Image src={logo_mini} alt="COSO Assess Logo" width={40} height={40} />
              <Image src={logo_name} alt="COSO Assess" width={100} height={32} />
            </div>

            {/* Header */}
            <div className="space-y-1 md:space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Demande d'accès</h2>
            </div>

            {/* Form */}
            <div className="space-y-4">
              
              {/* Row 1: Enterprise Name + Sector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {/* Enterprise Name */}
                <div className="space-y-1.5">
                  <label htmlFor="enterpriseName" className="text-xs md:text-sm font-medium text-slate-700">
                    Nom de l'entreprise
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="enterpriseName"
                      name="enterpriseName"
                      type="text"
                      value={formData.enterpriseName}
                      onChange={handleInputChange}
                      placeholder="Entreprise"
                      className="w-full pl-9 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>

                {/* Sector */}
                <div className="space-y-1.5">
                  <label htmlFor="sector" className="text-xs md:text-sm font-medium text-slate-700">
                    Secteur
                  </label>
                  <select
                    id="sector"
                    name="sector"
                    value={formData.sector}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  >
                    <option value="">Sélectionnez</option>
                    <option value="finance">Finance</option>
                    <option value="industrie">Industrie</option>
                    <option value="services">Services</option>
                    <option value="commerce">Commerce</option>
                    <option value="technologie">Technologie</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Responsible Name (full width) */}
              <div className="space-y-1.5">
                <label htmlFor="responsibleName" className="text-xs md:text-sm font-medium text-slate-700">
                  Nom du responsable
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="responsibleName"
                    name="responsibleName"
                    type="text"
                    value={formData.responsibleName}
                    onChange={handleInputChange}
                    placeholder="Prénom et nom"
                    className="w-full pl-9 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              {/* Responsible position (full width) */}
              <div className="space-y-1.5">
                <label htmlFor="rsponsiblePosition" className="text-xs md:text-sm font-medium text-slate-700">
                  Poste du responsable
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="responsiblePosition"
                    name="responsiblePosition"
                    type="text"
                    value={formData.responsiblePosition}
                    onChange={handleInputChange}
                    placeholder="Poste"
                    className="w-full pl-9 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              {/* Row 3: Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs md:text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="email@example.com"
                      className="w-full pl-9 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs md:text-sm font-medium text-slate-700">
                    Téléphone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="0X XX XX XX XX"
                      className="w-full pl-9 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Payment Choice dropdown */}
              <div className="space-y-1.5">
                <label htmlFor="paymentChoice" className="text-xs md:text-sm font-medium text-slate-700">
                  Choix de paiement
                </label>
                <select
                  id="paymentChoice"
                  name="paymentChoice"
                  value={formData.paymentChoice}
                  onChange={handleInputChange}
                  className="w-full pl-3 pr-3 py-2.5 text-black text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  required
                >
                  <option value="">Sélectionnez une option</option>
                  <option value="semestriel">Abonnement semestriel (15000 DA)</option>
                  <option value="annuel">Abonnement annuel (25000 DA)</option>
                </select>
              </div>

              {/* Row 5: Payment Proof Upload (full width) */}
              <div className="space-y-1.5">
                <label htmlFor="paymentProof" className="text-xs md:text-sm font-medium text-slate-700">
                  Preuve de paiement {formData.paymentChoice === "semestriel" ? "(15000 DA)" : "(25000 DA)"}
                </label>
                <div className="relative">
                  <input
                    id="paymentProof"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    required
                  />
                  <label
                    htmlFor="paymentProof"
                    className="flex items-center justify-center gap-2 w-full px-3 py-2.5 text-black text-sm border-2 border-dashed border-slate-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600 text-sm">
                      {paymentProof ? paymentProof.name : "Télécharger la preuve"}
                    </span>
                  </label>
                </div>
                <p className="text-xs text-slate-500">Format: JPG, PNG, PDF (max 5MB)</p>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full py-2.5 text-sm md:text-base rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition shadow-sm"
              >
                Envoyer la demande
              </button>

              {/* Sign In Link */}
              <p className="text-center text-xs md:text-sm text-slate-600">
                Vous avez déjà un compte ?
                <Link href="/login" className="text-blue-600 font-medium hover:underline ml-1">
                  Se connecter
                </Link>
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}