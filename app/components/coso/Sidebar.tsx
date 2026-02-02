"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User2,
  LogOut,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import logo_mini from "@/public/logo_mini.png";
import logo_name from "@/public/logo_name.png";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/coso", label: "COSO Dashboard", icon: LayoutDashboard },
    { href: "/coso/profile", label: "Profile", icon: User2 },
  ];

  return (
    <aside className="w-64 bg-linear-to-b from-slate-50 to-white border-r border-slate-200 flex flex-col sticky top-0 h-screen overflow-hidden">
      {/* ── Header with logo ── */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center justify-center gap-2.5">
          <Image src={logo_mini} alt="Logo" width={40} />
          <Image src={logo_name} alt="Logo name" width={110} />
        </div>
      </div>

      {/* ── Main navigation ── */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="mb-4">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden
                    text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                
              >
                <Icon
                  size={18}
                  className="shrink-0 transition-transform duration-200 group-hover:scale-105"
                />
                <span className="flex-1">{item.label}</span>

                {/* Subtle chevron on hover */}
                <ChevronRight
                  size={14}
                  className="transition-all duration-200 opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0"
                />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ── Logout button ── */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <Link
            href="/"
            className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 hover:text-red-700 border border-transparent hover:border-red-200 transition-all duration-200 active:scale-95"
        >
          <LogOut size={18} className="shrink-0 group-hover:scale-105 transition-transform" />
          <span className="flex-1 text-left">Déconnexion</span>
        </Link>
      </div>
    </aside>
  );
}