"use client";

import { useParams } from "next/navigation";
import { C3_DATA } from "@/app/data/c3";
import { useCOSOStore } from "@/app/store/cosoStore";
import Link from "next/link";

export default function COSOComponentPage() {
  const { component } = useParams();
  

  const totalQuestions = C3_DATA.principles.reduce(
    (acc, p) => acc + p.questions.length,
    0
  );

  const answers = useCOSOStore((state) => state.answers);

  const answeredCount = Object.keys(answers).length;
  const isFinished = answeredCount === totalQuestions;


  // For now we ONLY support C3
  if (component !== "3") {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Cette composante n’est pas encore disponible.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
      <h1 className="text-3xl font-bold text-slate-900">
        C3 — Activités de contrôle
      </h1>

      {C3_DATA.principles.map((principle) => (
        <PrincipleBlock key={principle.id} principle={principle} />
      ))}

      <div className="flex justify-center">
        {isFinished ? (
          <Link href={`/coso/${component}/results`}>
            <button className="px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition hover:cursor-pointer">
              Terminer l'évaluation
            </button>
          </Link>
        ) : (
          <button
            disabled
            className="px-6 py-3 rounded-xl bg-slate-300 text-slate-500 font-semibold cursor-not-allowed"
          >
            Terminer l'évaluation ({answeredCount}/{totalQuestions})
          </button>
        )}
      </div>

    </div>
  );
}

function PrincipleBlock({ principle }: any) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">
        {principle.title}
      </h2>

      {principle.questions.map((q: any) => (
        <QuestionBlock key={q.id} question={q} />
      ))}
    </div>
  );
}

function QuestionBlock({ question }: any) {
  const { answers, setAnswer } = useCOSOStore();

  const selected = answers[question.id];

  const Button = ({
    value,
    label,
  }: {
    value: "oui" | "partiel" | "non";
    label: string;
  }) => (
    <button
      onClick={() => setAnswer(question.id, value)}
      className={`px-4 py-2 rounded-lg border font-medium transition
        ${
          selected === value
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-slate-600 hover:bg-slate-50"
        }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm space-y-3">
      <p className="text-slate-700">{question.text}</p>
      <div className="flex gap-3">
        <Button value="oui" label="Oui" />
        <Button value="partiel" label="Partiellement" />
        <Button value="non" label="Non" />
      </div>
    </div>
  );
}

