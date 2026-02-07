"use client";

import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import logo_mini from "@/public/logo_mini.png";
import logo_name from "@/public/logo_name.png";

export default function Page() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const TEST_USER = {
    email: "test@gmail.com",
    password: "test123",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // TEST USER LOGIN
    if (email === TEST_USER.email && password === TEST_USER.password) {
      router.push("/coso");
      return;
    }

    // Invalid credentials
    setError("Adresse e-mail ou mot de passe incorrect.");
  };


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

        {/* LEFT SIDE - Login Form */}
        <div className="p-6 md:p-8 lg:p-12 flex flex-col justify-center">
          
          <div className="space-y-6 md:space-y-8">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-2">
              <Image src={logo_mini} alt="COSO Assess Logo" width={40} height={40} />
              <Image src={logo_name} alt="COSO Assess" width={100} height={32} />
            </div>



            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5 md:space-y-2">
                <label htmlFor="email" className="text-xs md:text-sm font-medium text-slate-700">
                  Adresse e-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2.5 md:py-3 text-sm text-black md:text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5 md:space-y-2">
                <label htmlFor="password" className="text-xs md:text-sm font-medium text-slate-700">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Entrez votre mot de passe"
                    className="w-full pl-10 md:pl-12 pr-10 md:pr-12 py-2.5 md:py-3 text-black text-sm md:text-base border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link href="#" className="text-blue-600 text-xs md:text-sm hover:underline">
                  Mot de passe oublié ?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition shadow-sm"
              >
                Se connecter
              </button>
            </form>

            {/* Footer */}
            <p className="text-center text-slate-600 text-xs md:text-sm">
              Pas encore de compte ?
              <Link href="/signup" className="text-blue-600 font-medium hover:underline ml-1">
                S'inscrire
              </Link>
            </p>
          </div>

        </div>
        
        {/* RIGHT SIDE - Branding */}
        <div className="relative bg-linear-to-br from-blue-300 via-blue-400 to-green-400 p-6 md:p-10 lg:p-12 flex flex-col justify-center overflow-hidden">

          <div className="relative z-10 space-y-6 md:space-y-8 lg:space-y-10">

            {/* Main Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-lg">
              Connexion à COSO Assess
            </h1>

            {/* Header */}
            <div className="space-y-1 md:space-y-2">
              <p className="text-sm md:text-base text-white">Veuillez vous connecter pour accéder à COSO Assess</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs md:text-sm text-slate-600">
              <p className="font-medium text-slate-700 mb-1">Compte de test :</p>
              <p>Email : <span className="font-mono">test@gmail.com</span></p>
              <p>Mot de passe : <span className="font-mono">test123</span></p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}