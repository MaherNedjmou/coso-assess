import { Mail, Phone, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-slate-200 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Quick links */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">
              Liens rapides
            </h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="#hero" className="hover:text-blue-600">Accueil</a></li>
              <li><a href="#about" className="hover:text-blue-600">COSO</a></li>
              <li><a href="#value" className="hover:text-blue-600">Fonctionnalités</a></li>
              <li><a href="#footer" className="hover:text-blue-600">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>contact@control-assess.dz</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+213 07 23 45 67 89</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-slate-900 font-semibold mb-4">
              Suivez-nous
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-9 h-9 border border-slate-400 rounded-md flex items-center justify-center hover:bg-blue-50 transition"
              >
                <Linkedin className="w-4 h-4 text-slate-600" />
              </a>
              <a
                href="#"
                className="w-9 h-9 border border-slate-400 rounded-md flex items-center justify-center hover:bg-blue-50 transition"
              >
                <Mail className="w-4 h-4 text-slate-600" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright + developed by */}
        <div className="mt-10 text-center text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} COSO Assess - Tous droits réservés.
          </p>
          <span>Développé par </span>
          <Link
            href="https://www.linkedin.com/in/mahernedjmou"
            target="_blank"
            className="hover:text-blue-500 transition-colors font-semibold underline decoration-blue-500/50 hover:decoration-blue-500"
          >
            Maher Nedjmou
          </Link>
        </div>

      </div>
    </footer>
  );
}
