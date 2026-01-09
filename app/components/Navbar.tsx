'use client';

import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo_mini from '@/app/public/logo_mini.png';
import logo_name from '@/app/public/logo_name.png';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Accueil", href: "#accueil" },
    { label: "COSO", href: "#coso" },
    { label: "Fonctionnalités", href: "#fonctionnalites" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <nav className={`w-full border-b fixed top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white border-slate-200 shadow-sm' 
        : 'bg-transparent border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="shrink-0">
            <a href="/" className="flex items-center gap-2">
              <Image src={logo_mini} alt="Logo" width={50} height={32} />
              <Image src={logo_name} alt="Logo" width={120} height={32} />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-slate-700 hover:text-blue-600 font-medium transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-5 py-2.5 text-slate-700 font-medium hover:text-green-600 hover:cursor-pointer border border-slate-400 rounded-lg transition">
              Se connecter
            </button>
            <button className="px-6 py-2.5 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 hover:cursor-pointer transition shadow-sm">
              S'inscrire
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-slate-700" />
            ) : (
              <Menu className="w-6 h-6 text-slate-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-slate-700 hover:text-blue-600 font-medium transition py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="flex flex-col gap-3 pt-4 border-t border-slate-200">
                <button className="w-full px-6 py-3 text-slate-700 font-medium hover:bg-slate-50 rounded-lg transition border border-slate-300">
                  Se connecter
                </button>
                <button className="w-full px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition">
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}