"use client";

import { useCOSOStore } from "@/app/store/cosoStore";

export default function AnswerButtons({ questionId }: { questionId: string }) {
  const { answers, setAnswer } = useCOSOStore();

  const current = answers[questionId];

  const btn = (value: "oui" | "partiel" | "non", label: string) => (
    <button
      onClick={() => setAnswer(questionId, value)}
      className={`px-4 py-2 rounded-lg border text-sm font-semibold transition
        ${
          current === value
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-slate-600 hover:bg-slate-50"
        }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex gap-3">
      {btn("oui", "Oui")}
      {btn("partiel", "Partiellement")}
      {btn("non", "Non")}
    </div>
  );
}
