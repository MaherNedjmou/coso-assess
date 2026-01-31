"use client";

import { X, ArrowRight, Lock } from "lucide-react";
import Link from "next/link";

interface SelectedComponent {
  id: number;
  shortTitle: string;
  description: string;
  color: string;
  lightColor: string;
  textColor: string;
  available?: boolean;
}

interface ModalCompProps {
  selected: SelectedComponent;
  onClose: () => void;
}

const ModalComp = ({ selected, onClose }: ModalCompProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2" style={{ backgroundColor: selected.color }} />
        <div className="p-6 md:p-8 space-y-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: selected.lightColor }}
              >
                <span className="text-lg font-bold" style={{ color: selected.textColor }}>
                  {selected.id}
                </span>
              </div>
              <div>
                <span
                  className="text-xs font-semibold uppercase tracking-wide"
                  style={{ color: selected.color }}
                >
                  Composante {selected.id}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                  {selected.shortTitle}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-100 transition text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-slate-600 leading-relaxed text-sm md:text-base">
            {selected.description}
          </p>
          <button
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold transition shadow-sm hover:opacity-90"
            style={
              selected.available !== false
                ? { backgroundColor: selected.color }
                : { backgroundColor: "#9ca3af", cursor: "not-allowed" }
            }
            disabled={selected.available === false}
          >
            {selected.available !== false ? (
              <Link href={`/coso/${selected.id}`} className="w-full flex items-center justify-center gap-2">
                Lancer l'évaluation <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                Composante non disponible <Lock className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalComp;